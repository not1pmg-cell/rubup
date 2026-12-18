"use strict";
const crypto=require("node:crypto");
const {photo}=require("./avatar");
const {giftArt}=require("./market");
const games=new Set(["upgrade","giftstorm","rocket","cases","case-battle","cow","reys","manor","mines","blackjack","plinko","merge","arena"]);
const sessions=new Map(),recent=new Map();
const ttl=22000,recentTTL=120000;
let order=0;

// The on-screen player count and the recent activity strip have different lifetimes.
// Private ids are used only as map keys. The UI receives short-lived opaque handles.
function member(user,game,now){
 const id=String(user.id),old=sessions.get(id);
 const name=Array.from(String(user.first_name||"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim());
 const row=old||{key:recent.get(id)?.key||crypto.randomBytes(12).toString("hex")};
 if(row.game!==game){row.action=0;row.until=0}
 Object.assign(row,{name:name.length?name[0]+(name.length>1?"•••":""):"•",game,seen:now,avatar:photo(user)});
 sessions.set(id,row);
 return row;
}
function activity(row,now,until){
 row.action=now;row.order=++order;row.until=until;
}
function remember(id,row,now,details={}){
 const event={key:row.key,name:row.name,avatar:row.avatar,game:row.game,at:now,...details};
 recent.delete(id);
 recent.set(id,event);
 if(recent.size>60)recent.delete(recent.keys().next().value);
}
function result(id,game,round,payout,now=Date.now()){
 id=String(id);
 const record=recent.get(id);
 if(!record||record.game!==game||record.round!==round)return;
 if(payout===0){recent.delete(id);return}
 if(Number.isFinite(payout)&&payout>0&&!record.payout)remember(id,record,now,{round,payout});
}
// Only accepted shared-room actions create an event. A poll is not a new play.
function roomActivity(user,game,round,joined,accepted,until,now=Date.now()){
 const id=String(user.id),old=sessions.get(id);
 if(!accepted&&old?.game!==game)return;
 const row=accepted?member(user,game,now):old;
 if(!joined){row.action=0;row.until=0;return}
 if(accepted||row.round!==round||!row.action)activity(row,now,until);
 row.round=round;row.until=until;
 if(accepted)remember(id,row,now,{round});
}
function presence(user,body,now=Date.now()){
 for(const [key,row] of sessions)if(now-row.seen>=ttl)sessions.delete(key);
 for(const [id,event] of recent)if(now-event.at>=recentTTL)recent.delete(id);
 const id=String(user.id);
 if(body.hidden){sessions.delete(id);return {online:0,counts:{},players:[],feed:[]}}
 const game=games.has(body.game)?body.game:"";
 const row=member(user,game,now);
 if(recent.has(id))recent.get(id).avatar=row.avatar;
 if(body.action===true&&game&&game!=="arena"&&game!=="rocket"){
   activity(row,now,now+ttl);
   // Local practice sessions can only suggest a catalog key, never a URL, price or payout.
   const art=(game==="cases"||game==="upgrade")?giftArt(body.gift):null;
   remember(id,row,now,art?{art}:undefined);
 }
 const counts=Object.create(null),players=[];
 for(const p of sessions.values()){
   if(!p.game||!p.action||now>=p.until)continue;
   const key=p.game==="case-battle"?"cases":p.game;
   counts[key]=(counts[key]||0)+1;
   players.push(p);
 }
 players.sort((a,b)=>b.order-a.order);
 const feed=Array.from(recent,([uid,{round,...item}])=>({...item,me:uid===id})).reverse();
 return {online:sessions.size,avatar:row.avatar,counts,feed,players:players.slice(0,60).map(p=>({
   key:p.key,name:p.name,avatar:p.avatar,game:p.game,me:p===row,at:p.action
 }))};
}
module.exports={presence,roomActivity,result};
