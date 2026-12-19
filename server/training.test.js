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
test.after(async()=>{
 await new Promise(resolve=>setTimeout(resolve,260));
 fs.rmSync(dir,{recursive:true,force:true});
});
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
 let status="left",last,chain=[];
 global.fetch=async(url,options)=>{
   if(url.startsWith("https://toncenter.com/"))return {json:async()=>({ok:true,result:chain})};
   if(!url.startsWith("https://api.telegram.org/"))return realFetch(url,options);
   const b=JSON.parse(options.body);
   last=b;
   if(url.endsWith("/createInvoiceLink"))return {json:async()=>({ok:true,result:"https://t.me/$invoice-test"})};
   return {json:async()=>({ok:true,result:url.endsWith("/getMe")?{id:808}:{status:b.user_id===808?"administrator":status}})};
 };
 await new Promise(r=>server.listen(0,"127.0.0.1",r));
 t.after(async()=>{
   global.fetch=realFetch;server.close();

 });
 async function call(endpoint,id,params={}){
   const r=await fetch("http://127.0.0.1:"+server.address().port+"/bapi/"+endpoint,{method:"POST",body:JSON.stringify({initData:sign(id),...params})});
   return {status:r.status,...await r.json()};
 }
 const message=(id,text)=>onMessage({chat:{id,type:"private"},from:{id,first_name:"Test"},text});
 db.settings.welcome_ton=3;db.settings.ref_ton=2;
 await message(11,"/start");
 assert.ok(last.reply_markup.inline_keyboard[0][0].web_app.url.endsWith("/rub/"));
 assert.doesNotMatch(last.text,/тренир|режим|o‘qidim/i);
 assert.equal((await call("deposit",11)).error,"consent");
 assert.equal((await call("claim",11)).error,"consent");
 for(const initData of [sign(11,1),sign(11,0),sign(11)+"0"])assert.equal((await call("claim",11,{initData})).status,401);
 const launch=await call("access",11,{accept:true,photos:true});
 assert.equal(launch.status,200);
 assert.match(launch.avatar,/^\/bapi\/avatar\/[0-9a-f]{36}$/);
 assert.equal((await call("presence",11,{})).avatar,launch.avatar);
 const picture=await fetch("http://127.0.0.1:"+server.address().port+launch.avatar);
 assert.equal(picture.headers.get("Content-Type"),"image/svg+xml");
 assert.match(await picture.text(),/>T<\/text>/);
 assert.equal((await call("claim",11)).credits[0].ton,3);
 await onAdminButton(91,"a:channeladd");await message(91,"@samplechannel");
 assert.deepEqual(db.settings.channels,["samplechannel"]);
 await message(12,"/start 11");
 assert.equal(db.users[11].pending.length,0);
 assert.equal((await call("access",12,{accept:true})).error,"subscription");
 assert.equal((await call("claim",12)).status,403);
 assert.equal((await call("deposit",12)).status,403);
 status="member";
 assert.equal((await call("claim",12)).credits.length,1);
 assert.equal((await call("claim",12)).credits.length,0);
 assert.equal((await call("claim",11)).credits[0].ton,2);
 assert.equal((await call("referrals",11)).count,1);
 await onAdminButton(91,"a:simulate");await message(91,"12 1");
 assert.equal((await call("claim",12)).credits[0].ton,1000);
 assert.deepEqual((await call("claim",12)).credits,[]);
 await onAdminButton(91,"a:simulate");await message(91,"12 100 STARS");
 assert.equal((await call("claim",12)).credits[0].ton,1000);
 // ---- admin: balanslar ro'yxati va nolga tushirish ----
 assert.equal((await call("claim",12)).credits.length,0);
 db.users[12].pending.push({ton:20,label:"test"});
 await call("claim",12);
 await onAdminButton(91,"a:bal");
 const shown=Math.round(db.users[12].trainingWallet.cents/100/db.settings.ton_rate*1000)/1000;
 assert.match(last.text,/💰 <b>Balanslar<\/b> · 2 o‘yinchi/);
 assert.ok(last.text.includes(`<code>12</code> · <b>${shown}</b> TON`),last.text);
 await onAdminButton(13,"a:zeroall:yes");          // admin emas — hech narsa o'zgarmaydi
 await onAdminButton(91,"a:zero");
 await message(91,"yo'q-odam");
 assert.match(last.text,/ID<\/code> yoki/);
 db.users[12].pending.push({ton:5,label:"bekor bo'ladi"});
 await message(91,"12");
 assert.ok(last.text.includes(`${shown} → <b>0 TON</b>`),last.text);
 assert.equal(db.users[12].trainingWallet.cents,0);
 assert.deepEqual(db.users[12].pending,[]);
 assert.deepEqual((await call("claim",12)).credits,[]);
 assert.equal((await call("training-wallet",12)).wallet.cents,0);
 // hammasini nolga
 db.users[11].pending.push({ton:7,label:"test"});
 await call("claim",11);
 assert.ok(db.users[11].trainingWallet.cents>0);
 await onAdminButton(91,"a:zeroall");
 assert.match(last.text,/Hamma o‘yinchilar balansi/);
 await onAdminButton(91,"a:zeroall:yes");
 assert.match(last.text,/nolga tushirildi/);
 for(const id of [11,12])assert.equal(db.users[id].trainingWallet.cents,0);
 // eski versiyadan qolgan tasdiqlangan so'rov bir marta beriladi
 db.users[12].practiceRequest={currency:"STARS",units:500,credit:75,status:"approved",key:"legacy"};
 assert.equal((await call("claim",12)).credits[0].ton,75);
 assert.deepEqual((await call("claim",12)).credits,[]);
 // ---- haqiqiy depozit: kurs, hamyon, Stars invoice va TON tushumi ----
 const deposit=require("./deposit");
 const {creditDeposit}=require("./server");
 const dep=(params={})=>call("deposit",12,params);
 const wallet=(tag=7)=>Buffer.concat([Buffer.from([0x51,0]),Buffer.alloc(32,tag),Buffer.alloc(2)]).toString("base64url");
 const info=await dep();
 assert.equal(info.comment,"dep_12");
 assert.equal(info.rates.TON.credit,1000);
 assert.equal(info.rates.STARS.credit,1000);
 assert.equal(info.rates.STARS.units,100);
 assert.equal(info.stars,true);
 assert.equal(info.ton,false);
 assert.equal(info.address,"");
 for(const value of [1000,"1 TON",null,{},wallet().slice(0,47)])assert.equal((await dep({action:"bind",address:value})).status,400);
 assert.equal((await dep({action:"bind",address:wallet(9)})).status,200);
 assert.equal(db.wallets[deposit.tonRaw(wallet(9))],"12");
 // admin TON hamyonni qo'yadi
 await onAdminButton(91,"a:depaddr");
 await message(91,"hamyon-emas");
 assert.match(last.text,/Manzil xato/);
 await message(91,wallet());
 assert.equal(db.settings.dep_addr,wallet());
 assert.equal((await dep()).ton,true);
 // Stars invoice: chegaradan tashqari summa qabul qilinmaydi
 for(const stars of [5,0,-10,1.5,"100",100001])assert.equal((await dep({action:"stars",stars})).status,400);
 const invoice=await dep({action:"stars",stars:100});
 assert.equal(invoice.link,"https://t.me/$invoice-test");
 assert.equal(last.currency,"XTR");
 assert.match(last.payload,/^dep:12:[0-9a-f]{12}$/);
 assert.deepEqual(last.prices,[{label:"100 Stars",amount:100}]);
 // to'lovdan oldingi tekshiruv: payload boshqa odamniki bo'lsa rad etiladi
 let answer;
 const fakeTg=async(method,body)=>{answer=body;return{ok:true}};
 await deposit.preCheckout({id:"q",currency:"XTR",invoice_payload:"dep:12:abc",from:{id:12}},fakeTg);
 assert.equal(answer.ok,true);
 for(const bad of [{currency:"RUB",invoice_payload:"dep:12:abc",from:{id:12}},{currency:"XTR",invoice_payload:"dep:13:abc",from:{id:12}}]){
   await deposit.preCheckout({id:"q",...bad},fakeTg);
   assert.equal(answer.ok,false);
 }
 // 100 Stars -> 1000 TON, bitta charge_id faqat bir marta
 const payment=amount=>onMessage({chat:{id:12,type:"private"},from:{id:12,first_name:"Test"},
   successful_payment:{currency:"XTR",total_amount:amount,telegram_payment_charge_id:"charge-"+amount}});
 await payment(100);
 await payment(100);
 assert.equal((await call("claim",12)).credits[0].ton,1000);
 assert.deepEqual((await call("claim",12)).credits,[]);
 await payment(50);
 assert.equal((await call("claim",12)).credits[0].ton,500);
 await onAdminButton(91,"a:deposits");
 assert.match(last.text,/50 Stars → \+500 TON · Stars/);
 // TON tushumi: birinchi o'qish eski tranzaksiyalarni hisoblamaydi
 const tx=(hash,ton,extra={})=>({transaction_id:{hash},in_msg:{value:String(Math.round(ton*1e9)),message:"dep_12",...extra}});
 chain=[tx("old",3)];
 await deposit.poll(db,creditDeposit);
 assert.deepEqual((await call("claim",12)).credits,[]);
 chain=[tx("new",2),...chain];
 await deposit.poll(db,creditDeposit);
 await deposit.poll(db,creditDeposit);
 assert.equal((await call("claim",12)).credits[0].ton,2000);
 assert.deepEqual((await call("claim",12)).credits,[]);
 // izohsiz o'tkazma — faqat bog'langan hamyondan
 chain=[tx("bound",1,{message:"",source:wallet(9)}),tx("stranger",1,{message:"",source:wallet(3)}),tx("small",0.05),...chain];
 await deposit.poll(db,creditDeposit);
 assert.equal((await call("claim",12)).credits[0].ton,1000);
 assert.deepEqual((await call("claim",12)).credits,[]);
 // bitta hamyonni ikkinchi akkaunt bog'lasa, izohsiz o'tkazma avtomatik hisoblanmaydi
 assert.equal((await call("deposit",11,{action:"bind",address:wallet(9)})).status,200);
 assert.equal(db.wallets[deposit.tonRaw(wallet(9))],"?");
 chain=[tx("disputed",1,{message:"",source:wallet(9)}),...chain];
 await deposit.poll(db,creditDeposit);
 assert.deepEqual((await call("claim",12)).credits,[]);
 assert.deepEqual((await call("claim",11)).credits,[]);
 // kurs admin paneldan o'zgaradi
 await onAdminButton(91,"a:set:ton_credit");await message(91,"1500");
 assert.equal((await dep()).rates.TON.credit,1500);
 chain=[tx("after-rate",1),...chain];
 await deposit.poll(db,creditDeposit);
 assert.equal((await call("claim",12)).credits[0].ton,1500);
 await onAdminButton(91,"a:set:ton_credit");await message(91,"1000");
 await onAdminButton(91,"a:set:ton_credit");await message(91,"0");
 assert.match(last.text,/Raqam yozing/);
 // hamyonni o'chirish TON depozitni to'xtatadi
 await onAdminButton(91,"a:depaddr");await message(91,"-");
 assert.equal((await dep()).ton,false);
 assert.equal(await deposit.poll(db,creditDeposit),false);
 await onAdminButton(91,"a:depaddr");await message(91,wallet());
 await onAdminButton(91,"a:removechannel:samplechannel");
 assert.equal(db.settings.channels.length,0);
 await onAdminButton(91,"a:toggle");
 assert.equal((await call("referrals",11)).link,null);
});
test("only recent activity appears, names masked, no signed user IDs",()=>{
 const a={id:812341,first_name:"First"},b={id:812342,first_name:"Second"};
 assert.equal(presence(a,{game:"rocket"},1).players.length,0);
 assert.equal(presence(a,{game:"rocket",action:true},2).players.length,0);
 require("./training").roomActivity(a,"rocket",11,true,true,15000,2);
 const r=presence(b,{game:"rocket"},3);
 assert.equal(r.players.length,1);assert.equal(r.counts.rocket,1);
 assert.doesNotMatch(JSON.stringify(r),/First|812341/);
 assert.equal(presence(b,{game:"rocket"},23000).players.length,0);
});
test("arena two users, repeat requests, payout once and no lone player timeout",()=>{
 const a={id:9901234,first_name:"First"},b={id:9901235,first_name:"Second"};
 const paid=[];
 require("./arena").onPayout((...row)=>paid.push(row));
 const pool=arena(a,{},100).pool.id;
 const join={pool,action:"bet",stake:20,op:"one"};
 assert.equal(arena(a,join,200).pool.pot,20);
 assert.equal(arena(a,join,300).pool.pot,20);
 const added=arena(a,{...join,op:"second",stake:10},350);
 assert.equal(added.pool.players.length,1);
 assert.equal(added.pool.stakes.length,2);
 assert.equal(added.me.amount,30);
 assert.equal(added.pool.phase,"waiting");
 assert.equal(added.pool.ends,0);
 assert.equal(arena(a,join,370).pool.pot,30);
 assert.ok(arena(a,{...join,stake:25},380).error);
 assert.equal(arena(b,{...join,stake:40},400).pool.phase,"countdown");
 const extra=arena(a,{...join,op:"third",stake:10},700);
 assert.equal(extra.pool.ends,30400);
 assert.equal(extra.pool.pot,80);
 assert.equal(extra.pool.players[0].share,0.5);
 assert.equal(extra.pool.players.length,2);
 assert.equal(extra.pool.stakes.length,4);
 assert.equal(extra.me.confirmed,10);
 assert.equal(arena(a,{op:"second"},800).me.confirmed,10);
 const spin=arena(a,{},31000).pool;
 assert.equal(spin.phase,"spinning");
 assert.equal(spin.winner_slot,null);
 assert.equal(spin.duration,spin.shot.aim_s+spin.shot.cruise_s+spin.shot.decel_s);
 assert.deepEqual(arena(b,{},32500).pool.shot,spin.shot);
 assert.ok(arena(a,{...join,op:"late"},33000).error);
 assert.equal(arena(a,{},36000).credited,undefined);
 assert.equal(spin.duration,12.5);
 assert.equal(arena(a,{},42000).pool.phase,"spinning");
 const x=arena(a,{},43000),y=arena(b,{},43000);
 const shot=spin.shot;
 const unfolded=shot.start_x-22+Math.cos(shot.angle)*shot.distance;
 const landing=22+956-Math.abs(((unfolded%1912)+1912)%1912-956);
 const zone=spin.players[x.pool.winner_slot].polygon;
 assert.ok(landing>zone[0][0]&&landing<zone[1][0]);
 assert.equal(x.pool.phase,"settled");assert.notEqual(x.me.won,y.me.won);
 assert.doesNotMatch(JSON.stringify(x),/9901234|9901235|First|Second/);
 assert.equal((x.credited||y.credited).amount,80);
 assert.ok(arena(a,{...join,op:"late"},43500).error);
 const winner=x.credited?a:b;
 assert.equal(arena(winner,{ack:pool},44000).credited,undefined);
 const next=arena(a,{},50000).pool.id;
 arena(a,{...join,pool:next},51000);
 arena(a,{...join,pool:next,op:"next"},52000);
 // yutuq serverda yoziladi va tarix paydo bo'ladi
 assert.equal(paid.length,1);
 assert.deepEqual(paid[0],[String(winner.id),80,pool,"win"]);
 const seen=arena(winner,{},44500);
 assert.equal(seen.history.length,1);
 const [round]=seen.history;
 assert.equal(round.id,pool);
 assert.equal(round.pot,80);
 assert.equal(round.payout,80);
 assert.equal(round.players,2);
 assert.equal(round.cancelled,false);
 assert.equal(round.winner,"Вы");
 assert.equal(round.roster.find(r=>r.won).name,"Вы");
 assert.equal(round.roster.filter(r=>r.name==="Вы").length,1);
 assert.equal(round.roster.reduce((sum,r)=>sum+r.amount,0),80);
 assert.ok(Math.abs(round.roster.reduce((sum,r)=>sum+r.share,0)-1)<1e-9);
 const other=winner===a?b:a;
 assert.equal(arena(other,{},44600).history[0].winner_tint,round.winner_tint);
 assert.notEqual(arena(other,{},44700).history[0].winner,"Вы");
 assert.doesNotMatch(JSON.stringify(seen.history),/9901234|9901235|First|Second|uid/);
 const late=arena(a,{},180000);
 assert.equal(late.pool.id,next);
 assert.equal(late.pool.phase,"waiting");
 assert.equal(late.pool.pot,40);
 assert.equal(late.credited,undefined);
 const start=arena(b,{...join,pool:next},181000);
 assert.equal(start.pool.duration,30);
 assert.equal(start.pool.ends,211000);
 assert.equal(arena(a,{},225000).pool.phase,"settled");
 assert.equal(paid.length,2);
 assert.equal(arena(a,{},226000).history.length,2);
});
test("an isolated arena room pays the winner on the server and keeps the round in history",()=>{
 const mod=require.resolve("./arena");
 delete require.cache[mod];
 const room=require(mod);
 room.resume(null,()=>{});
 const paid=[];
 room.onPayout((...row)=>paid.push(row));
 const solo={id:9903001,first_name:"Solo"},other={id:9903002,first_name:"Other"};
 // yolg'iz o'yinchi uchun muddat yo'q: raund kutib turadi, hech narsa yechilmaydi
 const pool=room.arena(solo,{},100).pool.id;
 room.arena(solo,{pool,action:"bet",stake:10,op:"s"},200);
 assert.equal(room.arena(solo,{},200000).pool.phase,"waiting");
 assert.deepEqual(paid,[]);
 assert.deepEqual(room.arena(solo,{},200100).history,[]);
 // ikkinchi o'yinchi kelgach hisob boshlanadi va g'olibga butun bank yoziladi
 room.arena(other,{pool,action:"bet",stake:30,op:"o"},200200);
 assert.equal(room.arena(solo,{},245000).pool.phase,"settled");
 assert.equal(paid.length,1);
 const [id,amount,round,kind]=paid[0];
 assert.equal(amount,40);
 assert.equal(round,pool);
 assert.equal(kind,"win");
 assert.ok([String(solo.id),String(other.id)].includes(id));
 const mine=room.arena(solo,{},245100).history;
 assert.equal(mine.length,1);
 assert.equal(mine[0].pot,40);
 assert.equal(mine[0].payout,40);
 assert.equal(mine[0].players,2);
 assert.equal(mine[0].cancelled,false);
 assert.equal(mine[0].roster.filter(r=>r.name==="Вы").length,1);
 assert.equal(mine[0].winner==="Вы",id===String(solo.id));
 assert.doesNotMatch(JSON.stringify(mine),/9903001|9903002|Solo|Other|uid/);
 delete require.cache[mod];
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
 assert.equal(up.inventory().length,1);
 assert.equal(up.inventory()[0].kind,0);
 assert.equal(up.inventory()[0].state,"inv");
 assert.equal(up.inventory()[0].key,"HypnoLollipop");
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

test("Arena client reconciles a lost second response without another debit or a timeout refund",async()=>{
 const vm=require("node:vm");
 const cached=new Map();
 const localStorage={getItem:key=>cached.get(key),setItem:(key,val)=>cached.set(key,val)};
 const user={id:301,first_name:"Sample"};
 const parent={Telegram:{WebApp:{initData:"test",initDataUnsafe:{user}}},postMessage(){}};
 let now=500000,lose=false;
 const window={parent};
 const context=vm.createContext({window,parent,localStorage,crypto,AbortSignal,location:{origin:"https://example.org"},
    fetch:async(_,opts)=>{
      const reply=arena(user,JSON.parse(opts.body),now);
      if(lose){lose=false;throw Error("lost response")}
      return {ok:true,json:async()=>reply};
    }});
 for(const file of ["wallet.js","transport.js"]){
   vm.runInContext(fs.readFileSync(path.join(__dirname,"../rub/games/arena/demo",file),"utf8"),context);
 }
 const wallet=window.RubupDemoWallet,run=window.trainingArena;
 wallet.set(100.5);
 const pool=(await run("state")).pool.id;
 await run("bet",20,pool);
 assert.equal(wallet.balance(),80.5);
 lose=true;
 await assert.rejects(run("bet",30,pool),/lost response/);
 const snapshot=await run("state");
 assert.equal(snapshot.me.amount,50);
 assert.equal(snapshot.pool.players.length,1);
 assert.equal(wallet.balance(),50.5);
 await run("state");
 assert.equal(wallet.balance(),50.5);
 await assert.rejects(run("bet",60,pool),/Недостаточно/);
 now+=61000;
 await run("state");await run("state");
 assert.equal(wallet.balance(),50.5);
 const more=await run("bet",20,pool);
 assert.equal(more.me.amount,70);
 assert.equal(more.pool.phase,"waiting");
 assert.equal(wallet.balance(),30.5);
});

async function clientModule(file){
 const bytes=fs.readFileSync(path.join(__dirname,"../rub/assets/js",file));
 return import("data:text/javascript;base64,"+bytes.toString("base64"));
}
test("Repair old and interrupted Upgrade wins once, leaving sold prizes alone",async t=>{
 const {repairInventory}=await clientModule("repair-inventory.js");
 const data=new Map(),bag="rubup-demo-inventory",history="training-upgrade-v1";
 const target={key:"HypnoLollipop/strabismus",kind:"item",model:"strabismus",coll_name:"Hypno Lollipop"};
 const previous=Object.getOwnPropertyDescriptor(global,"localStorage");
 Object.defineProperty(global,"localStorage",{configurable:true,value:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}});
 t.after(()=>{if(previous)Object.defineProperty(global,"localStorage",previous);else delete global.localStorage});
 data.set(bag,JSON.stringify({items:[{...target,id:"old",key:"HypnoLollipop",source:"upgrade"}]}));
 data.set(history,JSON.stringify([{got:"pending",target,win:true},{got:"sold",target,win:true,settled:true}]));
 repairInventory();repairInventory();
 const items=JSON.parse(data.get(bag)).items;
 assert.deepEqual(items.map(i=>i.id),["pending","old"]);
 assert.ok(items.every(item=>item.kind===0&&item.img.endsWith("/HypnoLollipop/strabismus.webp")));
 assert.ok(JSON.parse(data.get(history)).every(row=>row.settled));
});
test("Model prices require recent matching offers and positive integer Stars",async()=>{
 const {ready,daily,standardPrices}=require("./market");
 await ready;
 const now=Date.parse("2026-12-18T20:00:00Z");
 const prices=(days,thin=false)=>daily({fields:["date","floor_gram"],collections:{hypnolollipop:{models:{Strabismus:{days,thin}}}}},now);
 assert.deepEqual(prices([["2026-12-18",10],["2026-12-17",9]]).map(r=>r.value),[10]);
 assert.deepEqual(prices([["2026-12-18",10]],true),[]);
 assert.deepEqual(prices([["2026-12-10",7],["2026-12-19",3],["2026-12-18",-1]]),[]);
 assert.deepEqual(standardPrices([{id:"123456789012",star_count:15},{id:"123456789010",star_count:-1}]),{"123456789012":15});
});
test("Case cost follows prize prices without changing the ticket ranges",async()=>{
 const {priceCases}=await clientModule("cases/practice-prices.js");
 const entry={group:"gifts",price:200,id:"gift",items:[{key:"a",rub:100,from:1,to:3},{key:"b",rub:100,from:4,to:4}]};
 const market={NFT_RATE:{tonRub:100,date:"2026-12-18"},nftModel:()=>({priceTon:2})};
 const solver={TICKETS:4,canonicalTable:JSON.stringify.bind(JSON),tableIdOf:s=>s};
 await priceCases([entry],{a:{key:"a",coll:"gift",slug:"a"}},market,{},async()=>"digest",solver,()=>{});
 assert.equal(entry.price,350);
 assert.equal(entry.table.hash,"digest");
 assert.deepEqual(entry.items.map(r=>[r.from,r.to]),[[1,3],[4,4]]);
});

test("Accepted plays populate Live in order, polls do not reorder, cancellation removes a player",()=>{
 const {roomActivity}=require("./training");
 const a={id:950001,first_name:"One"},b={id:950002,first_name:"Two"},viewer={id:950003};
 const list=at=>presence(viewer,{game:"arena"},at).players.map(p=>p.name);
 roomActivity(a,"arena",1,true,true,720000,700000);
 roomActivity(b,"arena",1,true,true,720000,700001);
 assert.deepEqual(list(700002),["T•••","O•••"]);
 roomActivity(a,"arena",1,true,false,720000,700003);
 assert.deepEqual(list(700004),["T•••","O•••"]);
 roomActivity(a,"arena",1,true,true,720000,700005);
 assert.deepEqual(list(700006),["O•••","T•••"]);
 roomActivity(b,"arena",1,false,false,720000,700007);
 assert.deepEqual(list(700008),["O•••"]);
 assert.deepEqual(list(720001),[]);
});
test("Shared profile images use opaque handles, validated hosts and one cached Telegram download",async t=>{
 const {photo,allowPhoto,avatar}=require("./avatar");
 const user={id:1897123,first_name:"One",photo_url:"https://not-telegram.invalid/userpic/fake"};
 assert.equal(photo(user),"");
 allowPhoto(user);
 const key=photo(user).split("/").pop();
 assert.match(key,/^[a-f0-9]{36}$/);
 const requests=[],old=global.fetch;
 t.after(()=>global.fetch=old);
 global.fetch=async url=>{requests.push(url);return new Response(Buffer.from("ffd8ff00","hex"))};
 const telegram=async method=>method==="getUserProfilePhotos"?{result:{photos:[[{file_id:"abc"}]]}}:{result:{file_path:"photos/file_3.jpg"}};
 const images=await Promise.all([avatar(key,telegram,"test-token"),avatar(key,telegram,"test-token")]);
 assert.equal(images[0].type,"image/jpeg");
 assert.deepEqual(requests,["https://api.telegram.org/file/bottest-token/photos/file_3.jpg"]);
 const roster=presence(user,{game:"upgrade",action:true});
 assert.equal(roster.players[0].avatar,photo(user));
 assert.doesNotMatch(JSON.stringify(roster),/telegram|test-token|1897123/);
 assert.equal(await avatar("unknown",telegram,"test-token"),null);
});

test("Live keeps actual recent plays across navigation without inflating the online count",async()=>{
 await require("./market").ready;
 const a={id:578455666,first_name:"Traveller"},b={id:745525686,first_name:"Watcher"};
 const now=Date.now()+300000;
 const call=(user,body,t)=>presence(user,body,now+t);
 assert.deepEqual(call(a,{game:"mines"},1).feed,[]);
 const first=call(a,{game:"upgrade",action:true,gift:"HypnoLollipop/strabismus",payout:9000},2);
 assert.equal(first.feed[0].art,"assets/nft/models-sm/HypnoLollipop/strabismus.webp");
 assert.equal(first.feed[0].payout,undefined);
 const back=call(a,{game:""},3);
 assert.equal(back.players.length,0);
 assert.equal(back.feed.length,1);
 assert.equal(back.feed[0].me,true);
 assert.equal(back.feed[0].key,first.feed[0].key);
 call(a,{hidden:true},4);
 const other=call(b,{},5);
 assert.equal(other.online,1);
 assert.equal(other.feed[0].me,false);
 assert.doesNotMatch(JSON.stringify(other),/578455666|Traveller/);
 const again=call(a,{game:"cases",action:true,gift:"https://other.invalid/file.png"},7);
 assert.equal(again.feed.length,1);
 assert.equal(again.feed[0].art,undefined);
 assert.equal(again.feed[0].key,first.feed[0].key);
 assert.equal(call(b,{},120100).feed.length,0);
});
test("Room payouts replace their own play only and cancelled bets disappear from Live",()=>{
 const {roomActivity,result}=require("./training");
 const a={id:10501121,first_name:"Anna"},b={id:9023456,first_name:"Viewer"};
 const now=Date.now()+600000;
 roomActivity(a,"rocket",701,true,true,now+15000,now);
 result(a.id,"rocket",700,9000,now+1);
 assert.equal(presence(b,{},now+2).feed[0].payout,undefined);
 result(a.id,"rocket",701,0,now+3);
 assert.deepEqual(presence(b,{},now+4).feed,[]);
 roomActivity(a,"arena",702,true,true,now+45000,now+5);
 result(a.id,"arena",702,754,now+6);
 const view=presence(b,{},now+7);
 assert.equal(view.feed.length,1);assert.equal(view.feed[0].payout,754);
 assert.equal(view.feed[0].round,undefined);
});
test("Telegram CDN avatars refresh, private photos have safe initials, and old handles expire",async t=>{
 const {photo,allowPhoto,avatar}=require("./avatar");
 const user={id:797944,first_name:"Юлия <svg>",photo_url:"https://cdn2.cdn-telegram.org/file/image"};
 const old=global.fetch;
 t.after(()=>global.fetch=old);
 global.fetch=async url=>{assert.equal(url,user.photo_url);return new Response(Buffer.from("89504e470d0a1a0a","hex"))};
 allowPhoto(user);
 const original=photo(user).split("/").pop();
 assert.equal((await avatar(original,null,"")).type,"image/png");
 delete user.photo_url;allowPhoto(user);
 assert.equal(await avatar(original,null,""),null);
 const pic=await avatar(photo(user).split("/").pop(),null,"");
 assert.ok(pic.initial);
 assert.match(pic.data.toString(),/>Ю<\/text>/);
 assert.doesNotMatch(pic.data.toString(),/797944|Юлия/);
});
test("Gift images accept legacy sizes and prefer real local files for all eleven standard gifts",async()=>{
 const {ready,resolveArt,giftArt}=require("./market");await ready;
 const base="assets/nft/standard/sm/";
 const standard=fs.readdirSync(path.join(__dirname,"../rub",base)).filter(k=>k.endsWith(".webp"));
 assert.ok(standard.length>=11);
 for(const file of standard){
   assert.equal(await resolveArt("assets/nft/standard/md/load1001-384/"+file.replace(".webp",".avif")),base+file);
 }
 assert.equal(await resolveArt("assets/nft/models/load1001/StarNotepad/snowglobe.avif"),"assets/nft/models/StarNotepad/snowglobe.webp");
 assert.equal(await resolveArt("assets/nft/models-sm/HypnoLollipop/Strabismus.png"),"assets/nft/models-sm/HypnoLollipop/strabismus.webp");
 assert.ok(fs.existsSync(path.join(__dirname,"../rub",await resolveArt("games/upgrade/gifts/md/HypnoLollipop.webp"))));
 assert.equal(giftArt("../../server/server.js"),undefined);
 assert.equal(await resolveArt("games/upgrade/gifts/md/../../file.webp"),undefined);
});
test("Concurrent model downloads are queued, coalesced and bounded",async t=>{
 const {preview}=require("./market");
 const old=global.fetch;
 t.after(()=>global.fetch=old);
 let current=0,max=0,count=0;
 global.fetch=async()=>{
   count++;current++;max=Math.max(current,max);
   await new Promise(resolve=>setTimeout(resolve,12));current--;
   return new Response(Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),Buffer.alloc(32)]),{headers:{"Content-Type":"image/png"}});
 };
 const urls=Array.from({length:20},(_,i)=>"https://api.changes.tg/model/Example/"+i+".png?size=256");
 const results=await Promise.all([...urls,...urls].map(preview));
 assert.equal(count,20);assert.ok(max<=10);
 assert.ok(results.every(p=>p?.length===40));
});

test("All catalog model paths resolve after the browser separates query strings",async()=>{
 const {resolveArt}=require("./market");
 const {NFT_ALL_COLLECTIONS}=await clientModule("data/nft-models.js");
 for(const collection of NFT_ALL_COLLECTIONS){
   for(const model of collection.models){
     for(const url of [model.img.sm,model.img.md]){
       const name=new URL(url,"https://example.org/").pathname.slice(1);
       assert.equal(await resolveArt(name),name);
     }
   }
 }
});

test("The training Arena restores a lone player and accepts over 100 additions without replay",()=>{
 const mod=require.resolve("./arena");
 const load=()=>{delete require.cache[mod];return require(mod)};
 const a={id:72001,first_name:"Test"},b={id:72002,first_name:"Other"};
 let saved;
 const save=state=>{saved=JSON.parse(JSON.stringify(state))};
 let room=load();
 room.resume(null,save);
 const pool=room.arena(a,{},100).pool.id;
 const add=(i,stake=1)=>({pool,action:"bet",stake,before:i,op:"add_"+i});
 for(let i=0;i<150;i++){
   const r=room.arena(a,add(i),200+i);
   assert.equal(r.me.amount,i+1);
   assert.equal(r.pool.ends,0);
 }
 assert.equal(room.arena(a,add(149),500).pool.pot,150);
 assert.ok(room.arena(a,add(0),501).error);
 assert.ok(room.arena(a,add(150,-1),502).error);
 assert.doesNotMatch(JSON.stringify(saved),/avatar|bapi/);
 room=load();room.resume(saved,save);
 const restored=room.arena(a,{},86400100);
 assert.equal(restored.pool.phase,"waiting");
 assert.equal(restored.me.amount,150);
 assert.equal(restored.pool.id,pool);
 assert.equal(restored.credited,undefined);
 assert.doesNotMatch(JSON.stringify(restored),/add_149|"id":"72001"|ops|winningSlot/);
 const other=room.arena(b,add(0,20),86400200);
 assert.equal(other.pool.ends,86430200);
 assert.equal(room.arena(a,add(150),86401000).pool.ends,other.pool.ends);
 const spin=room.arena(b,{},86430300);
 room=load();room.resume(saved,save);
 assert.deepEqual(room.arena(a,{},86432000).pool.shot,spin.pool.shot);
 const won=room.arena(a,{},86443000);
 assert.equal(won.pool.payout,171);
 assert.equal(won.pool.phase,"settled");
 const winner=won.me.won?a:b;
 room=load();room.resume(saved,save);
 assert.equal(room.arena(winner,{},172843000).credited.amount,171);
 assert.equal(room.arena(winner,{ack:pool},172843001).credited,undefined);
 room=load();room.resume(saved,save);
 assert.equal(room.arena(winner,{},172843002).credited,undefined);
});

test("Arena team cells cover the field, and the reflected shot lands inside its winning cell",()=>{
 const mod=require.resolve("./arena");
 const inside=(pts,x,y)=>pts.every(([a,b],i)=>{
   const [c,d]=pts[(i+1)%pts.length];
   return (c-a)*(y-b)-(d-b)*(x-a)>=-1e-6;
 });
 const area=pts=>Math.abs(pts.reduce((total,[a,b],i)=>{
   const [c,d]=pts[(i+1)%pts.length];
   return total+a*d-b*c;
 },0))/2;
 const fold=(n,size)=>22+size-Math.abs(((n-22)%(2*size)+2*size)%(2*size)-size);
 for(let n=2;n<=8;n++){
   delete require.cache[mod];
   const {arena}=require(mod);
   const viewer={id:888};
   for(let i=0;i<n;i++){
     const r=arena({id:800+i},{action:"bet",pool:100,stake:10+13*i,op:"x"},100);
     assert.ok(!r.error);
   }
   const {players,shot}=arena(viewer,{},31000).pool;
   const win=arena(viewer,{},44000).pool.winner_slot;
   assert.ok(Math.abs(players.reduce((s,p)=>s+area(p.polygon),0)-560000)<.01);
   for(const p of players){
     const [cx,cy,r]=p.circle;
     assert.ok(r>0&&inside(p.polygon,cx,cy));
     assert.equal(players.filter(q=>inside(q.polygon,cx,cy)).length,1);
   }
   const x=fold(shot.start_x+Math.cos(shot.angle)*shot.distance,956);
   const y=fold(shot.start_y+Math.sin(shot.angle)*shot.distance,516);
   assert.ok(inside(players[win].polygon,x,y));
 }
});

test("Arena uses photos on phones and wide screens, retries failed images and reuses a loaded avatar",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../rub/games/arena/game.js"),"utf8");
 const part=src.slice(src.indexOf("const he=new Map;"),src.indexOf('c(Gs,"fieldAvatar")'));
 for(const innerWidth of [390,1024,1316,1920]){
   const images=[],a={dirty:false};
   let retry;
   const avatar=require("node:vm").runInNewContext(part+";Gs",{
     Image:class{constructor(){images.push(this)}},innerWidth,window:{innerWidth},
     a,tn(){},Pn(){},ve:"",xe:p=>p.avatar,setTimeout:f=>{retry=f}
   });
   const player={avatar:"/bapi/avatar/mock"};
   assert.equal(avatar({}),null);
   assert.equal(avatar(player),null);
   assert.equal(avatar(player),null);
   assert.equal(images.length,1);
   images[0].onerror();retry();
   assert.equal(avatar(player),null);
   Object.assign(images[1],{naturalHeight:120,naturalWidth:120});
   a.dirty=false;
   images[1].onload();
   assert.equal(a.dirty,true);
   assert.equal(avatar(player),images[1]);
   assert.equal(images.length,2);
 }
});

test("Quoted Stars use matching 100 and 500 packages and never use the refill bonus",()=>{
 const {parseStars}=require("./market");
 const row=(n,value)=>`<label><input name="stars" value="${n}"><div class="wide-only icon-ton">${value}</div></label>`;
 const pkg=row(100,'1<span class="mini-frac">.9989</span>');
 assert.equal(parseStars(pkg+row(500,"9.9948")).tonPerStar,0.019989);
 assert.equal(parseStars(pkg+row(500,"NaN")),undefined);
 assert.equal(parseStars(pkg+row(500,"5")),undefined);
 assert.equal(parseStars(""),undefined);
});

test("Rocket observers see one cumulative entry despite stale additions or retries",()=>{
 const {rocket}=require("./rocket");
 const a={id:55001,first_name:"Alex"},b={id:55002};
 const t=Date.now()+1e6;
 const r=rocket(a,{},t);
 const play=(amount,at)=>rocket(a,{round:r.id,action:"play",amount},at);
 play(30,t+10);play(70,t+20);play(70,t+30);play(30,t+40);
 const rows=rocket(b,{},t+45).others;
 assert.equal(rows.length,1);
 assert.equal(rows[0].amount,70);
 play(100,r.launch+1);
 assert.equal(rocket(b,{},r.launch+3).others[0].amount,70);
});

test("Rocket charges only each addition and refunds a cancelled total just once",()=>{
 const storage=new Map();
 const localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
 const window={parent:{RUBUP_TRAINING:true,postMessage(){}}};
 const ctx={window,parent:window.parent,localStorage,location:{origin:"https://example.org"},setInterval(){return 0},clearInterval(){}};
 require("node:vm").runInNewContext(fs.readFileSync(path.join(__dirname,"../rub/games/rocket/demo/rk-demo-engine.js"),"utf8"),ctx);
 const {RocketEngine}=window.RkDemo;
 RocketEngine.prototype._ensureLoop=function(){};
 let balance=100;
 const wallet={balance:()=>balance,debit:(_,n)=>{balance-=n;return true},credit:(_,n)=>{balance+=n}};
 const engine=new RocketEngine({wallet});
 engine.placeBet({stake:20});engine.placeBet({stake:35});
 assert.equal(balance,45);
 assert.deepEqual([...engine.getBets()].map(b=>b.amount),[55]);
 assert.throws(()=>engine.placeBet({stake:46}),/Недостаточно/);
 engine.cancelBet();engine.cancelBet();
 assert.equal(balance,100);
});

test("Four currency views use the same underlying training amount",async()=>{
 const fmt=await clientModule("format.js");
 assert.deepEqual(fmt.CURRENCY_ORDER.map(k=>fmt.CURRENCIES[k].name),["Рубли","Доллары","GRAM","Stars"]);
 const rates=fmt.getRates();
 try{
   fmt.setRates({TON:320,STARS:6.4,USDT:96.2});
   assert.equal(fmt.convert(3200,"TON"),10);
   assert.equal(fmt.convert(3200,"STARS"),500);
   assert.equal(fmt.convert(3200,"USDT").toFixed(2),"33.26");
   assert.equal(fmt.convert(3200,"RUB"),3200);
 }finally{fmt.setRates(rates)}
});
