"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const fs=require("node:fs");
const path=require("node:path");
const dir=fs.mkdtempSync(path.join(require("node:os").tmpdir(),"rubup-test-"));
Object.assign(process.env,{BOT_TOKEN:"test-only",BOT_USERNAME:"test_bot",ADMIN_IDS:"91",DATA_FILE:path.join(dir,"data.json")});
const {server,db,onMessage,onAdminButton}=require("./server");
const {arena}=require("./arena");
const {presence}=require("./training");
function sign(id,at=Math.floor(Date.now()/1000)){
 const p=new URLSearchParams({user:JSON.stringify({id,first_name:"Test"}),auth_date:String(at)});
 const secret=crypto.createHmac("sha256","WebAppData").update("test-only").digest();
 const data=[...p.entries()].map(([k,v])=>k+"="+v).sort().join("\n");
 p.set("hash",crypto.createHmac("sha256",secret).update(data).digest("hex"));
 return p.toString();
}
test("signed access, membership, one-time referral, welcome and simulated credit",async t=>{
 const realFetch=global.fetch;
 let status="left",last;
 global.fetch=async(url,options)=>{
   if(!url.startsWith("https://api.telegram.org/"))return realFetch(url,options);
   const b=JSON.parse(options.body);
   last=b;
   return {json:async()=>({ok:true,result:url.endsWith("/getMe")?{id:808}:{status:b.user_id===808?"administrator":status}})};
 };
 await new Promise(r=>server.listen(0,"127.0.0.1",r));
 t.after(async()=>{
   global.fetch=realFetch;server.close();
   await new Promise(resolve=>setTimeout(resolve,250));
   fs.rmSync(dir,{recursive:true,force:true});
 });
 async function call(endpoint,id,params={}){
   const r=await fetch("http://127.0.0.1:"+server.address().port+"/bapi/"+endpoint,{method:"POST",body:JSON.stringify({initData:sign(id),...params})});
   return {status:r.status,...await r.json()};
 }
 const message=(id,text)=>onMessage({chat:{id,type:"private"},from:{id,first_name:"Test"},text});
 db.settings.welcome_ton=3;db.settings.ref_ton=2;
 await message(11,"/start");
 assert.equal(last.reply_markup.inline_keyboard[0][0].callback_data,"entry:accept");
 assert.equal((await call("claim",11)).error,"consent");
 for(const initData of [sign(11,1),sign(11,0),sign(11)+"0"])assert.equal((await call("claim",11,{initData})).status,401);
 assert.equal((await call("access",11,{accept:true})).status,200);
 assert.equal((await call("claim",11)).credits[0].ton,3);
 await onAdminButton(91,"a:channeladd");await message(91,"@samplechannel");
 assert.deepEqual(db.settings.channels,["samplechannel"]);
 await message(12,"/start 11");
 assert.equal(db.users[11].pending.length,0);
 assert.equal((await call("access",12,{accept:true})).error,"subscription");
 assert.equal((await call("claim",12)).status,403);
 status="member";
 assert.equal((await call("claim",12)).credits.length,1);
 assert.equal((await call("claim",12)).credits.length,0);
 assert.equal((await call("claim",11)).credits[0].ton,2);
 assert.equal((await call("referrals",11)).count,1);
 await onAdminButton(91,"a:simulate");await message(91,"12 1");
 assert.equal((await call("claim",12)).credits[0].ton,100);
 assert.deepEqual((await call("claim",12)).credits,[]);
 await onAdminButton(91,"a:removechannel:samplechannel");
 assert.equal(db.settings.channels.length,0);
 await onAdminButton(91,"a:toggle");
 assert.equal((await call("referrals",11)).link,null);
});
test("only recent activity appears, names masked, no signed user IDs",()=>{
 const a={id:812341,first_name:"First"},b={id:812342,first_name:"Second"};
 assert.equal(presence(a,{game:"rocket"},1).players.length,0);
 presence(a,{game:"rocket",action:true},2);
 const r=presence(b,{game:"rocket"},3);
 assert.equal(r.players.length,1);assert.equal(r.counts.rocket,1);
 assert.doesNotMatch(JSON.stringify(r),/First|812341/);
 assert.equal(presence(b,{game:"rocket"},23000).players.length,0);
});
test("arena two users, repeat requests, payout once and lone player refund",()=>{
 const a={id:9901234,first_name:"First"},b={id:9901235,first_name:"Second"};
 const pool=arena(a,{},100).pool.id;
 const join={pool,action:"bet",stake:20,op:"one"};
 assert.equal(arena(a,join,200).pool.pot,20);
 assert.equal(arena(a,join,300).pool.pot,20);
 assert.equal(arena(b,{...join,stake:40},400).pool.phase,"countdown");
 const x=arena(a,{},13000),y=arena(b,{},13000);
 assert.equal(x.pool.phase,"settled");assert.notEqual(x.me.won,y.me.won);
 assert.doesNotMatch(JSON.stringify(x),/9901234|9901235|First|Second/);
 assert.equal((x.payment||y.payment).amount,60);
 const winner=x.payment?a:b;
 assert.equal(arena(winner,{ack:pool},14000).payment,undefined);
 const next=arena(a,{},21000).pool.id;
 arena(a,{...join,pool:next},22000);
 assert.equal(arena(a,{},83000).payment.amount,20);
});
test("rocket shared clock, public participant list, cancellation and cash-out",()=>{
 const {rocket}=require("./rocket");
 const one={id:129123,first_name:"First"},two={id:356712,first_name:"Second"};
 const r=rocket(one,{},50000);
 const bet={round:r.id,action:"play",amount:10};
 assert.equal(rocket(one,bet,51000).others.length,0);
 const view=rocket(two,{},51050);
 assert.equal(view.id,r.id);assert.equal(view.others[0].amount,10);
 assert.doesNotMatch(JSON.stringify(view),/First|129123/);
 rocket(one,{...bet,action:"cancel"},52000);
 assert.equal(rocket(two,{},53000).others.length,0);
 rocket(one,bet,54000);
 rocket(one,{...bet,action:"stop"},r.launch+1100);
 assert.ok(rocket(two,{},r.launch+1200).others[0].payout>10);
 assert.equal(rocket(two,{},r.end+100).others.length,0);
});
test("Upgrade credits one gift once, sale and zero-balance checks",async()=>{
 const vm=require("node:vm"),storage=new Map(),window={};
 const context=vm.createContext({window,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    crypto:{randomUUID:()=>crypto.randomUUID(),getRandomValues:a=>a.fill(0)},parent:{postMessage(){}},location:{origin:"http://localhost"}});
 vm.runInContext(fs.readFileSync(path.join(__dirname,"../rub/games/upgrade/demo/demo-engine.js"),"utf8"),context);
 let balance=320;
 const gift={имя:"Strabismus",модель:{key:"HypnoLollipop",slug:"strabismus"},рублей:3200};
 const up=window.RUBUP_UP2.create({wallet:{get:()=>balance,set:n=>balance=n},byKey:()=>gift});
 const play={key:"round",target:"HypnoLollipop/strabismus",balance:320};
 const {round}=await up.spinAsync(play);
 assert.equal(round.chance,0.1);assert.equal(balance,0);
 assert.equal((await up.spinAsync(play)).round.id,round.id);
 assert.ok((await up.spinAsync({...play,key:"other"})).error);
 up.settle(round.id);up.settle(round.id);
 assert.equal(up.inventory().length,1);assert.equal(up.inventory()[0].model,"strabismus");
 assert.equal(up.sell(round.got).rub,3200);assert.ok(up.sell(round.got).error);assert.equal(balance,3200);
});
test("Mini App entry, launch parameters, game indexes and static file boundary",async t=>{
 await new Promise((resolve,reject)=>server.listen(0,"127.0.0.1",err=>err?reject(err):resolve()));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base="http://127.0.0.1:"+server.address().port;
 const query="?tgWebAppStartParam=testing";
 for(const route of ["/","/rub","/index.html"]){
   const redirect=await fetch(base+route+query,{redirect:"manual"});
   assert.equal(redirect.status,302);
   assert.equal(redirect.headers.get("location"),"/rub/"+query);
 }
 for(const route of ["/rub/","/rub/"+query,"/rub/index.html","/rub/games/upgrade/"]){
   const response=await fetch(base+route);
   assert.equal(response.status,200,route);
   assert.match(response.headers.get("content-type"),/^text\/html/);
   const file=route.includes("/games/")?"games/upgrade/index.html":"index.html";
   assert.equal(await response.text(),fs.readFileSync(path.join(__dirname,"../rub",file),"utf8"));
 }
 assert.equal((await fetch(base+"/rub/",{method:"HEAD"})).status,200);
 assert.equal((await fetch(base+"/rub/assets/js/training-access.js")).status,200);
 assert.equal((await fetch(base+"/rub/missing-page-for-test.html")).status,404);
 assert.equal((await fetch(base+"/rub/..%2Frub-other%2Ftest.txt")).status,403);
});
