"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const dir = fs.mkdtempSync(path.join(require("node:os").tmpdir(),"training-sync-"));
const file = path.join(dir,"test.json");
Object.assign(process.env,{BOT_TOKEN:"test-only",ADMIN_IDS:"92",DATA_FILE:file});
const {server,db,onAdminButton} = require("./server");
const js = name=>fs.readFileSync(path.join(__dirname,"..","rub","assets","js",name),"utf8");
const realFetch = global.fetch;
const memberships = new Map();
let url;
function sign(id,query) {
  const p = new URLSearchParams({user:JSON.stringify({id,first_name:"Test"}),query_id:query,
    auth_date:String(Math.floor(Date.now()/1000))});
  const secret = crypto.createHmac("sha256","WebAppData").update("test-only").digest();
  const check = [...p].map(([k,v])=>k+"="+v).sort().join("\n");
  p.set("hash",crypto.createHmac("sha256",secret).update(check).digest("hex"));
  return p.toString();
}
test.before(async()=>{
  global.fetch = async (input,options)=>{
    if (!input.startsWith("https://api.telegram.org/")) return realFetch(input,options);
    if (input.endsWith("/sendMessage")) return {json:async()=>({ok:true})};
    const {chat_id,user_id} = JSON.parse(options.body);
    assert.equal(chat_id,-1005639556324);
    const result = memberships.get(user_id);
    if (!result) throw Error("Telegram unavailable");
    return {json:async()=>({ok:true,result})};
  };
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  url = "http://127.0.0.1:"+server.address().port+"/bapi/";
});
test.after(async()=>{
  global.fetch=realFetch;
  await new Promise(resolve=>server.close(resolve));
  await new Promise(resolve=>setTimeout(resolve,230));
  fs.rmSync(dir,{recursive:true,force:true});
});
function api(id,query) {
  const initData=sign(id,query);
  return async (endpoint,data={})=>{
    const r = await realFetch(url+endpoint,{method:"POST",body:JSON.stringify({initData,...data})});
    return {...await r.json(),http:r.status};
  };
}

// Run the client with independent storage and a separate launch signature for
// each device. Use the same HTTP server and the same server persistence as production.
async function device(id,name,storage=new Map()) {
  const call=api(id,name);
  const localStorage={
    getItem:k=>storage.get(k)??null, setItem:(k,v)=>storage.set(k,v), removeItem:k=>storage.delete(k)
  };
  const wallet={
    KEY:"rubup-demo-wallet",
    get(){return JSON.parse(localStorage.getItem(this.KEY))?.rub || 0},
    set(rub){localStorage.setItem(this.KEY,JSON.stringify({rub}))}
  };
  const state={call,storage,wallet,notices:[]};
  const post=async (key,params)=>{
    const result=await call(key,params);
    if (state.lost===key) {state.lost=null;throw Error("lost reply")}
    if (state.after) {const fn=state.after;state.after=null;fn()}
    return result;
  };
  const source=js("training-sync.js").replaceAll("export function","function");
  const make=vm.runInNewContext(source+"\ntrainingSync",{localStorage,crypto,navigator:{}});
  const sync=make({wallet,post,rate:r=>assert.equal(r,db.settings.ton_rate),notice:s=>state.notices.push(s)});
  await call("access",{accept:true});
  return Object.assign(state,sync);
}

test("claim ignores unsigned totals, migrates server snapshot and isolates account changes",async()=>{
  const one=await device(401,"phone");
  db.users[401].balance_ton=7.5;
  one.wallet.set(99999);
  await one.claim();
  assert.equal(one.wallet.get(),2133.75);
  const two=await device(401,"desktop");
  await two.claim();
  assert.equal(two.wallet.get(),2133.75);
  const spoof=await two.call("claim",{balance:1e8,user_id:123});
  assert.equal(spoof.wallet.cents,213375);
  const other=await device(402,"phone",one.storage);
  await other.claim();
  assert.equal(other.wallet.get(),0);
  await assert.rejects(one.refresh(),/Account changed/);
  assert.equal((await two.call("training-wallet")).wallet.cents,213375);
  assert.equal((await two.call("training-wallet",{initData:""})).http,401);
  const op={owner:"402",id:crypto.randomUUID(),delta:200,version:0};
  assert.equal((await two.call("training-wallet",{op})).http,400);
  for(const delta of [0,0.123,"10",1e35]){
    assert.equal((await two.call("training-wallet",{op:{...op,owner:"401",delta}})).http,400);
  }
});

test("single subscription reward across concurrent tabs, lost confirmation and restarts",async()=>{
  const phone=await device(410,"phone"),pc=await device(410,"pc");
  await Promise.all([phone.claim(),pc.claim()]);
  const check=d=>d.call("channel-task",{action:"check",reward:1e6,user_id:999});
  assert.equal((await check(pc)).error,"check_failed");
  const info=await phone.call("channel-task",{action:"status"});
  assert.equal(info.url,"https://t.me/+ukOI_nQmJEI5NDJi");
  assert.equal(info.reward,100);
  assert.equal((await phone.call("channel-task",{action:"check",initData:""})).http,401);
  assert.equal((await api(411,"new")("channel-task",{action:"check"})).http,403);
  for(const status of ["left","kicked","restricted"]){
    memberships.set(410,{status,is_member:false});
    assert.equal((await check(phone)).error,"not_subscribed");
  }
  assert.equal(db.users[410].trainingWallet.cents,0);
  memberships.set(410,{status:"member"});
  const replies=await Promise.all([check(pc),check(phone),check(pc)]);
  assert.equal(replies.filter(r=>r.credited===100).length,1);
  assert.ok(replies.every(r=>r.claimed));
  await Promise.all([phone.refresh(),pc.refresh()]);
  for(const client of [phone,pc])assert.equal(client.wallet.get(),28450);
  assert.equal((await check(pc)).credited,undefined);
  const saved=JSON.parse(fs.readFileSync(file,"utf8")).users[410];
  assert.equal(saved.trainingWallet.cents,2845000);
  assert.ok(saved.channelRewardAt);
  const {channelTask}=require("./channel-task");
  const restored=await channelTask(saved,"check",null,()=>assert.fail("already awarded"));
  assert.equal(restored.claimed,true);
  const {snapshot}=require("./training-wallet");
  assert.equal(snapshot(saved,284.5).cents,2845000);
});

test("1 TON and 100 Stars each credit 1000 TON, even if the claim response is lost",async()=>{
  const phone=await device(420,"phone"),pc=await device(420,"pc");
  const {creditDeposit}=require("./server");
  const {creditFor,label}=require("./deposit");
  await phone.claim();await pc.claim();
  for (const [currency,units] of [["TON",1],["STARS",100]]){
    const credit=creditFor(db,currency,units);
    assert.equal(credit,1000);
    creditDeposit("420",credit,currency==="TON"?"TON":"Stars","receipt-"+currency,label(currency,units));
    assert.equal(await pc.refresh(),true);
    phone.lost="claim";
    await assert.rejects(phone.claim(),/lost reply/);
    assert.deepEqual(await phone.claim(),[]);
    await pc.refresh();
    const expected=currency==="TON"?284500:569000;
    for(const client of [phone,pc])assert.equal(client.wallet.get(),expected);
  }
});

test("an arena win is written by the server, so both devices show the same balance",async()=>{
  const phone=await device(470,"phone"),pc=await device(470,"pc");
  const {arena}=require("./arena");
  await phone.claim();await pc.claim();
  phone.wallet.set(500);
  await phone.refresh();
  await pc.refresh();
  assert.equal(pc.wallet.get(),500);
  const me={id:470,first_name:"Test"},rival={id:471,first_name:"Rival"};
  await api(471,"join")("access",{accept:true});
  const pool=arena(me,{},1000000).pool.id;
  arena(me,{pool,action:"bet",stake:100,op:"mine"},1000100);
  arena(rival,{pool,action:"bet",stake:100,op:"other"},1000200);
  const settled=arena(me,{},1045000);
  assert.equal(settled.pool.phase,"settled");
  assert.equal(settled.history[0].pot,200);
  // stavka telefonda yechiladi, yutuq esa serverda yoziladi
  phone.wallet.set(400);
  await phone.refresh();
  await pc.refresh();
  await phone.refresh();
  const expected=settled.me.won?600:400;
  assert.equal(phone.wallet.get(),expected);
  assert.equal(pc.wallet.get(),expected);
  assert.equal(JSON.parse(fs.readFileSync(file,"utf8")).users[470].trainingWallet.cents,expected*100);
});

test("two devices rebase only pending changes, never repeat a saved play after an interrupted response",async()=>{
  const phone=await device(430,"a"),pc=await device(430,"b");
  db.users[430].pending.push({ton:10,label:"test"});
  await phone.claim();await pc.claim();
  phone.wallet.set(2834.75);pc.wallet.set(2843);
  await Promise.all([phone.refresh(),pc.refresh()]);
  await phone.refresh();await pc.refresh();
  assert.equal(phone.wallet.get(),2832.75);
  assert.equal(pc.wallet.get(),2832.75);
  phone.lost="training-wallet";
  phone.wallet.set(2831.25);
  await assert.rejects(phone.refresh(),/lost reply/);
  const reopened=await device(430,"new",phone.storage);
  await reopened.claim();
  assert.equal(reopened.wallet.get(),2831.25);
  pc.after=()=>pc.wallet.set(pc.wallet.get()+4);
  await pc.refresh();
  await reopened.refresh();
  assert.equal(reopened.wallet.get(),2835.25);
  assert.equal(pc.wallet.get(),2835.25);
  pc.wallet.set(30);reopened.wallet.set(80);
  await pc.refresh();await reopened.refresh();
  assert.equal(reopened.notices.length,1);
  assert.equal(reopened.wallet.get(),30);
  assert.equal(JSON.parse(fs.readFileSync(file,"utf8")).users[430].trainingWallet.cents,3000);
});

test("both tabs check with Telegram after an await and never double-award",async()=>{
  const u={id:"422"};
  let grants=0;
  const {channelTask}=require("./channel-task");
  const verify=()=>channelTask(u,"check",async()=>({ok:true,result:{status:"restricted",is_member:true}}),amount=>grants+=amount);
  await Promise.all([verify(),verify()]);
  assert.equal(grants,100);
});

test("the deposit page reads live rates and a changed rate applies to the next payment",async()=>{
  const user=await device(460,"earlier-session");
  const {creditDeposit}=require("./server");
  const {creditFor}=require("./deposit");
  await user.claim();
  const info=await user.call("deposit");
  assert.equal(info.comment,"dep_460");
  assert.equal(info.rates.TON.credit,1000);
  assert.equal(info.rates.STARS.credit,1000);
  await onAdminButton(92,"a:set:ton_credit");
  await require("./server").onMessage({chat:{id:92,type:"private"},from:{id:92,first_name:"Admin"},text:"1500"});
  assert.equal(creditFor(db,"TON",1),1500);
  assert.equal((await user.call("deposit")).rates.TON.credit,1500);
  creditDeposit("460",creditFor(db,"TON",1),"TON","receipt-rate","1 TON");
  const credits=await user.claim();
  assert.equal(credits[0].ton,1500);
  assert.equal(user.wallet.get(),426750);
  assert.equal((await user.call("deposit")).deposits[0].amount,1500);
  db.settings.ton_credit=1000;
});
