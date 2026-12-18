"use strict";
// Shared practice room. No deposits, user balance access or transferable prizes.
const {randomInt,randomBytes}=require("node:crypto");
const geometry={width:1000,height:560,puck_r:22};
const palette=["#43deb0","#88aaff","#e964a4","#ffd166","#34bfea","#b984f9","#ffa758","#cbeb64"];
let room,version=0;
const pending=new Map();
function fresh(now){
 return {id:now,players:[],stakes:[],pot:0,ends:0,started:0,phase:"waiting",winner_slot:null,payout:0};
}
function rotate(now){
 if(!room)room=fresh(now);
 if(room.ends&&now>=room.ends&&room.phase!=="settled"){
   room.phase="settled";
   room.cancelled=room.players.length<2;
   if(!room.cancelled){
     let ticket=randomInt(room.pot);
     room.winner_slot=room.players.findIndex(x=>(ticket-=x.amount)<0);
     room.payout=room.pot;
   }
   room.players.forEach((x,i)=>{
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
 let me=room.players.find(p=>p.id===id);
 if(body.action==="bet"){
   const amount=body.stake;
   if(!Number.isSafeInteger(amount)||amount<1||amount>1e6)return {error:"Некорректная сумма"};
   if(body.pool!==room.id||room.phase==="settled")return {error:"Раунд завершён"};
   if(typeof body.op!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(body.op))return {error:"Нет номера ставки"};
   const previous=me?.ops.get(body.op);
   if(previous!=null&&previous!==amount)return {error:"Сумма ставки изменилась"};
   if(previous==null){
     if(!me){
       if(room.players.length>=palette.length||pending.has(id))return {error:"Дождитесь следующего раунда"};
       const initials=Array.from((user.first_name||"•").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•";
       me={id,ops:new Map(),gift:body.gift===true,user_id:randomBytes(6).readUIntBE(0,6),name:initials+"•••",initials,amount:0,tint:palette[room.players.length]};
       room.players.push(me);
       if(room.players.length===1)room.ends=now+60000;
       if(room.players.length===2){room.phase="countdown";room.ends=now+12000}
     }else if(me.gift||body.gift===true){
       return {error:"Подарок участвует отдельно. Добавлять можно ставки с баланса."};
     }
     if(me.amount+amount>1e6||me.ops.size>=100)return {error:"Достигнут лимит ставок в этом раунде"};
     me.ops.set(body.op,amount);
     me.amount+=amount;
     room.stakes.push({user_id:me.user_id,amount,tint:me.tint,name:me.name});
     room.pot+=amount;
   }
 }
 let x=0;
 const players=room.players.map(({id,ops,gift,...p})=>{
   const share=p.amount/room.pot,left=x;x+=1000*share;
   return {...p,share,circle:[(left+x)/2,280,Math.min(250,(x-left)/2)],polygon:[[left,0],[x,0],[x,560],[left,560]]};
 });
 const payment=pending.get(id);
 return {version:++version,arena:geometry,history:[],payment:payment&&{id:payment.id,amount:payment.amount},
   pool:{...room,stakes:[...room.stakes],players,remaining:Math.max(0,(room.ends-now)/1000),duration:room.phase==="countdown"?12:room.phase==="settled"?6.5:60,need_players:Math.max(0,2-players.length)},
   me:{confirmed:me?.ops.get(body.op)||0,user_id:me?.user_id||0,amount:me?.amount||0,won:!!me&&room.players[room.winner_slot]===me}};
}
module.exports={arena};
