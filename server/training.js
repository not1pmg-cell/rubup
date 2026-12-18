"use strict";
const crypto = require("node:crypto");
const {photo}=require("./avatar");
const games = new Set(["upgrade","giftstorm","rocket","cases","case-battle","cow","reys","manor","mines","blackjack","plinko","merge","arena"]);
const sessions = new Map();
const ttl = 22000;
let order=0;
function member(user,game,now){
 const id=String(user.id),old=sessions.get(id);
 const name=Array.from(String(user.first_name||"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim());
 const row=old||{key:crypto.randomBytes(12).toString("hex")};
 if(row.game!==game){row.action=0;row.until=0}
 Object.assign(row,{name:name.length?name[0]+(name.length>1?"•••":""):"•",game,seen:now,avatar:photo(user)});
 sessions.set(id,row);
 return row;
}
function activity(row,now,until){
 row.action=now;row.order=++order;row.until=until;
}
// In shared rooms the server knows exactly which plays were accepted.
// Polls extend an active round but never promote a viewer or reorder a bet.
function roomActivity(user,game,round,joined,accepted,until,now=Date.now()){
 const old=sessions.get(String(user.id));
 if(!accepted&&old?.game!==game)return;
 const row=accepted?member(user,game,now):old;
 if(!joined){row.action=0;row.until=0;return}
 if(accepted||row.round!==round||!row.action)activity(row,now,until);
 row.round=round;row.until=until;
}
function presence(user,body,now=Date.now()){
 for(const [key,row] of sessions)if(now-row.seen>=ttl)sessions.delete(key);
 if(body.hidden){sessions.delete(String(user.id));return {online:0,counts:{},players:[]}}
 const game=games.has(body.game)?body.game:"";
 const row=member(user,game,now);
 if(body.action===true&&game&&game!=="arena"&&game!=="rocket")activity(row,now,now+ttl);
 const counts=Object.create(null),players=[];
 for(const p of sessions.values()){
   if(!p.game||!p.action||now>=p.until)continue;
   const key=p.game==="case-battle"?"cases":p.game;
   counts[key]=(counts[key]||0)+1;
   players.push(p);
 }
 players.sort((a,b)=>b.order-a.order);
 return {online:sessions.size,counts,players:players.slice(0,60).map(p=>({
   key:p.key,name:p.name,avatar:p.avatar,game:p.game,me:p===row,at:p.action
 }))};
}
module.exports={presence,roomActivity};
