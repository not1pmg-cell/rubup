"use strict";
// Shared practice room. No deposits, user balance access or transferable prizes.
const {randomInt,randomBytes}=require("node:crypto");
const {photo}=require("./avatar");
const {roomActivity,result}=require("./training");
const geometry={width:1000,height:560,puck_r:22};
const palette=["#43deb0","#88aaff","#e964a4","#ffd166","#34bfea","#b984f9","#ffa758","#cbeb64"];
let room,version=0;
const pending=new Map();
function fresh(now){
 return {id:now,players:[],stakes:[],pot:0,ends:0,started:0,phase:"waiting",winner_slot:null,payout:0};
}
// The canvas reflects a straight path against the walls. Unfold the playing field
// to give every viewer the same bounces and the same landing point.
const timing={aim_s:2.5,cruise_s:6,decel_s:4};
const spinSeconds=timing.aim_s+timing.cruise_s+timing.decel_s;
const boundary=share=>share<=0?0:share>=1?geometry.width:
  geometry.puck_r+(geometry.width-2*geometry.puck_r)*share;
function launch(){
 let ticket=randomInt(room.pot),left=0;
 const slot=room.players.findIndex(p=>{
   if(ticket<p.amount)return true;
   ticket-=p.amount;left+=p.amount;return false;
 });
 const radius=geometry.puck_r,w=geometry.width-2*radius,h=geometry.height-2*radius;
 const x1=Math.max(radius,boundary(left/room.pot));
 const x2=Math.min(geometry.width-radius,boundary((left+room.players[slot].amount)/room.pot));
 const x=x1+(x2-x1)*randomInt(25,76)/100;
 const y=geometry.height*randomInt(23,78)/100;
 const sx=geometry.width/2,sy=geometry.height/2;
 const dx=x-sx+2*w*(randomInt(2)?1:-1)*randomInt(3,5);
 const dy=y-sy+2*h*(randomInt(2)?1:-1)*randomInt(4,7);
 room.shot={start_x:sx,start_y:sy,angle:Math.atan2(dy,dx),distance:Math.hypot(dx,dy),
   ...timing};
 room.phase="spinning";room.started=room.ends;room.ends+=spinSeconds*1000;
 winningSlot=slot;
}
let winningSlot=null,recordWin=()=>{};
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
     if(amount)pending.set(x.id,{id:room.id,amount,until:now+3600000});
   });
   room.ends=now+6500;
 }
 if(room.phase==="settled"&&now>=room.ends)room=fresh(now);
 for(const [id,p] of pending)if(now>p.until)pending.delete(id);
}
function arena(user,body,now=Date.now()){
 rotate(now);
 const id=String(user.id);
 if(body.ack&&pending.get(id)?.id===body.ack)pending.delete(id);
 let accepted=false;
 let me=room.players.find(p=>p.id===id);
 if(body.action==="bet"){
   const amount=body.stake;
   if(!Number.isSafeInteger(amount)||amount<1||amount>1e6)return {error:"Некорректная сумма"};
   if(body.pool!==room.id||!["waiting","countdown"].includes(room.phase))return {error:"Раунд завершён"};
   if(typeof body.op!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(body.op))return {error:"Нет номера ставки"};
   const previous=me?.ops.get(body.op);
   if(previous!=null&&previous!==amount)return {error:"Сумма ставки изменилась"};
   if(previous==null){
     if(!me){
       if(room.players.length>=palette.length||pending.has(id))return {error:"Дождитесь следующего раунда"};
       const initials=Array.from((user.first_name||"•").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•";
       me={id,avatar:photo(user),ops:new Map(),gift:body.gift===true,user_id:randomBytes(6).readUIntBE(0,6),name:initials+"•••",initials,amount:0,tint:palette[room.players.length]};
       room.players.push(me);
       if(room.players.length===1)room.ends=now+60000;
       if(room.players.length===2){room.phase="countdown";room.ends=now+12000}
     }else if(me.gift||body.gift===true){
       return {error:"Подарок участвует отдельно. Добавлять можно ставки с баланса."};
     }
     if(me.amount+amount>1e6||me.ops.size>=100)return {error:"Достигнут лимит ставок в этом раунде"};
     accepted=true;
     me.ops.set(body.op,amount);
     me.amount+=amount;
     room.stakes.push({user_id:me.user_id,amount,tint:me.tint,name:me.name});
     room.pot+=amount;
   }
 }
 if(me)me.avatar=photo(user);
 roomActivity(user,"arena",room.id,!!me,accepted,room.ends+(room.phase==="countdown"?spinSeconds*1000:0),now);
 let x=0;
 const players=room.players.map(({id,ops,gift,...p})=>{
   const share=p.amount/room.pot,left=boundary(x/room.pot);x+=p.amount;const right=boundary(x/room.pot);
   return {...p,share,circle:[(left+right)/2,280,Math.min(250,(right-left)/2)],polygon:[[left,0],[right,0],[right,560],[left,560]]};
 });
 const payment=pending.get(id);
 return {version:++version,arena:geometry,history:[],payment:payment&&{id:payment.id,amount:payment.amount},
   pool:{...room,stakes:[...room.stakes],players,remaining:Math.max(0,(room.ends-now)/1000),duration:room.phase==="spinning"?spinSeconds:room.phase==="countdown"?12:room.phase==="settled"?6.5:60,need_players:Math.max(0,2-players.length)},
   me:{confirmed:me?.ops.get(body.op)||0,user_id:me?.user_id||0,amount:me?.amount||0,won:!!me&&room.players[room.winner_slot]===me}};
}
module.exports={arena,onWinner(fn){recordWin=fn}};
