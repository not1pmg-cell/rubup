"use strict";
// Shared practice room. No deposits, user balance access or transferable prizes.
const {randomInt,randomBytes}=require("node:crypto");
const {photo}=require("./avatar");
const {roomActivity,result}=require("./training");
const {layout}=require("./arena-layout");
const countdownSeconds=30;
const geometry={width:1000,height:560,puck_r:22};
const palette=["#43deb0","#88aaff","#e964a4","#ffd166","#34bfea","#b984f9","#ffa758","#cbeb64"];
let room,version=0,cells,saveRoom=()=>{};
const history=[];              // o'ynalgan raundlar, yangisi birinchi
const HISTORY_MAX=20;
function persist(){
 // The private checkpoint lives only in the service data file, never in the pool response.
 const players=room.players.map(({avatar,ops,...p})=>({...p,ops:[...ops]}));
 saveRoom({room:{...room,players},pending:[...pending],winningSlot,history});
}
function resume(checkpoint,save){
 saveRoom=save;
 if(Array.isArray(checkpoint?.history))history.push(...structuredClone(checkpoint.history).slice(0,HISTORY_MAX));
 if(!checkpoint?.room)return;
 room=structuredClone(checkpoint.room);
 for(const p of room.players)p.ops=new Map(p.ops);
 winningSlot=checkpoint.winningSlot;
 for(const [id,row] of checkpoint.pending)pending.set(id,row);
 cells=null;
}
// O'ynalgan raund tarixga yoziladi. `uid` faqat serverda qoladi: javobda
// o'sha o'yinchining o'zi "Вы" bo'lib ko'rinadi, boshqalar qisqargan nom bilan.
function archive(at){
 if(!room.players.length)return;
 const pot=room.pot;
 const roster=room.players.map((p,slot)=>({
   uid:p.id,user_id:p.user_id,name:p.name,initials:p.initials,tint:p.tint,avatar:photo({id:p.id},false),
   amount:p.amount,share:pot?p.amount/pot:0,won:!room.cancelled&&slot===room.winner_slot
 }));
 const winner=roster.find(r=>r.won);
 history.unshift({id:room.id,at:Math.floor(at/1000),pot,payout:room.cancelled?0:room.payout,
   cancelled:!!room.cancelled,players:roster.length,
   winner:winner?.name||"",winner_uid:winner?.uid||"",winner_tint:winner?.tint||"",roster});
 history.length=Math.min(history.length,HISTORY_MAX);
}
// Javobda shaxsiy id'lar ko'rinmaydi.
function historyFor(id){
 return history.map(({winner_uid,roster,...round})=>({...round,
   winner:winner_uid===id?"Вы":round.winner,
   roster:roster.map(({uid,...player})=>({...player,name:uid===id?"Вы":player.name}))}));
}
const pending=new Map();
function fresh(now){
 return {id:now,players:[],stakes:[],pot:0,ends:0,started:0,phase:"waiting",winner_slot:null,payout:0};
}
// The canvas reflects a straight path against the walls. Unfold the playing field
// to give every viewer the same bounces and the same landing point.
const timing={aim_s:2.5,cruise_s:6,decel_s:4};
const spinSeconds=timing.aim_s+timing.cruise_s+timing.decel_s;
function launch(){
 let ticket=randomInt(room.pot);
 const slot=room.players.findIndex(p=>{
   if(ticket<p.amount)return true;
   ticket-=p.amount;return false;
 });
 const radius=geometry.puck_r,w=geometry.width-2*radius,h=geometry.height-2*radius;
 cells??=layout(room.players,geometry);
 const [x,y]=cells[slot].landing;
 const sx=geometry.width/2,sy=geometry.height/2;
 const dx=x-sx+2*w*(randomInt(2)?1:-1)*randomInt(3,5);
 const dy=y-sy+2*h*(randomInt(2)?1:-1)*randomInt(4,7);
 room.shot={start_x:sx,start_y:sy,angle:Math.atan2(dy,dx),distance:Math.hypot(dx,dy),
   ...timing};
 room.phase="spinning";room.started=room.ends;room.ends+=spinSeconds*1000;
 winningSlot=slot;persist();
}
let winningSlot=null,recordWin=()=>{};
// Yutuq va bekor qilingan raund qaytarimi server hamyoniga yoziladi.
// Sovg'a bilan qo'yilgan ulush pulda qaytmaydi — u inventarga qaytadi.
const payoutListeners=[];
function payout(id,amount,round,kind){
 for(const listener of payoutListeners){
   try{listener(String(id),amount,round,kind)}catch(e){console.error("[arena] payout:",e.message)}
 }
}
function rotate(now){
 if(!room)room=fresh(now);
 if(room.phase==="countdown"&&now>=room.ends)launch();
 if(room.ends&&now>=room.ends&&room.phase!=="settled"){
   room.phase="settled";
   room.cancelled=room.players.length<2;
   if(!room.cancelled){
     room.winner_slot=winningSlot;
     room.payout=room.pot;
     result(room.players[winningSlot].id,"arena",room.id,room.pot,room.ends);
     recordWin(room.players[winningSlot].id,room.id,room.ends);
   }
   winningSlot=null;
   room.players.forEach((x,i)=>{
     if(room.cancelled)result(x.id,"arena",room.id,0,now);
     const amount=room.cancelled?x.amount:i===room.winner_slot?room.pot:0;
     // A waiting player can be offline when the second participant arrives.
     // Keep their single unacknowledged training result across restarts.
     if(amount)pending.set(x.id,{id:room.id,amount});
     if(amount&&!x.gift)payout(x.id,amount,room.id,room.cancelled?"refund":"win");
   });
   archive(room.ends);
   room.ends=now+6500;persist();
 }
 if(room.phase==="settled"&&now>=room.ends){room=fresh(now);cells=null;persist()}
}
function arena(user,body,now=Date.now()){
 rotate(now);
 const id=String(user.id);
 if(body.ack&&pending.get(id)?.id===body.ack){pending.delete(id);persist()}
 let accepted=false;
 let me=room.players.find(p=>p.id===id);
 if(body.action==="bet"){
   const amount=body.stake;
   if(!Number.isSafeInteger(amount)||amount<1||amount>200000000)return {error:"Некорректная сумма"};
   if(body.pool!==room.id||!["waiting","countdown"].includes(room.phase))return {error:"Раунд завершён"};
   if(typeof body.op!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(body.op))return {error:"Нет номера ставки"};
   // New clients chain each addition to their last confirmed total. Reject stale
   // writes even when an old request has already left the bounded retry cache.
   const previous=me?.ops.get(body.op);
   if(previous==null&&body.before!=null&&body.before!==(me?.amount||0))return {error:"Ставка обновилась. Проверьте сумму"};
   if(previous!=null&&previous!==amount)return {error:"Сумма ставки изменилась"};
   if(previous==null){
     if(!me){
       // Yutuq serverda yozilgan: tasdiq kutib o'yinchini keyingi raunddan to'smaymiz.
       if(room.players.length>=palette.length)return {error:"Дождитесь следующего раунда"};
       const initials=Array.from((user.first_name||"•").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•";
       me={id,ops:new Map(),gift:body.gift===true,user_id:randomBytes(6).readUIntBE(0,6),name:initials+"•••",initials,amount:0,tint:palette[room.players.length]};
       room.players.push(me);
       // No deadline for a single entrant. Polls and repeat clicks do not start the clock.
       if(room.players.length===2){room.phase="countdown";room.ends=now+countdownSeconds*1000}
     }else if(me.gift||body.gift===true){
       return {error:"Подарок участвует отдельно. Добавлять можно ставки с баланса."};
     }
     if(me.amount+amount>200000000)return {error:"Слишком большая сумма"};
     if(me.ops.size>=100&&body.before==null)return {error:"Обновите приложение и повторите"};
     if(me.ops.size>=100)me.ops.delete(me.ops.keys().next().value);
     accepted=true;
     me.ops.set(body.op,amount);
     me.amount+=amount;
     room.stakes.push({user_id:me.user_id,amount,tint:me.tint,name:me.name});
     if(room.stakes.length>128)room.stakes.shift();
     room.pot+=amount;
     cells=null;
     persist();
   }
 }

 roomActivity(user,"arena",room.id,!!me,accepted,room.phase==="waiting"?now+22000:room.ends+(room.phase==="countdown"?spinSeconds*1000:0),now);
 cells??=layout(room.players,geometry);
 const players=room.players.map(({id,ops,gift,...p},slot)=>{
   const {circle,polygon}=cells[slot];
   return {...p,avatar:photo({id},false),share:p.amount/room.pot,circle,polygon};
 });
 const payment=pending.get(id);
 // `credited`: server balansga allaqachon yozgan. Eski mijoz bu maydonni bilmaydi,
 // shuning uchun u yutuqni ikkinchi marta qo'sha olmaydi.
 return {version:++version,arena:geometry,history:historyFor(id),credited:payment&&{id:payment.id,amount:payment.amount},
   pool:{...room,stakes:[...room.stakes],players,remaining:Math.max(0,(room.ends-now)/1000),duration:room.phase==="spinning"?spinSeconds:room.phase==="countdown"?countdownSeconds:room.phase==="settled"?6.5:0,need_players:Math.max(0,2-players.length)},
   me:{confirmed:me?.ops.get(body.op)||0,user_id:me?.user_id||0,amount:me?.amount||0,won:!!me&&room.players[room.winner_slot]===me}};
}
module.exports={arena,resume,onWinner(fn){recordWin=fn},onPayout(fn){payoutListeners.push(fn)}};
