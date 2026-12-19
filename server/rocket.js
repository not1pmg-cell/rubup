"use strict";
const {randomBytes,randomInt}=require("node:crypto");
// Shared visual clock and practice plays. No server credits or payment operations.
const {photo}=require("./avatar");
const {roomActivity,result}=require("./training");
let current;
function rocket(user,body,now=Date.now()){
 if(!current||now>=current.end){
   const crash=randomInt(180,780);
   const launch=now+8000,boom=launch+Math.log(crash/100)/.15*1000;
   current={id:now,launch,boom,end:boom+4500,crash,players:new Map()};
 }
 const {id,launch,boom,end,crash,players}=current;
 const actor=user.id;
 let accepted=false;
 if(body.round===id){
   if(body.action==="play"&&now<launch&&Number.isSafeInteger(body.amount)&&body.amount>0&&body.amount<=200000000){
     // An addition sends the new total. A retry or older response cannot double the stake.
     const existing=players.get(actor);
     if(existing){
       if(body.amount>existing.amount){
         existing.amount=body.amount;
         accepted=true;
       }
     }else if(players.size<100){
     const name=Array.from((user.first_name||"").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•";
     accepted=true;
     players.set(actor,{avatar:photo(user),user_id:randomBytes(8).toString("hex"),name:name+"•••",amount:body.amount,cashed:null,payout:0});
     }
   }
   if(body.action==="cancel"&&now<launch&&players.delete(actor))result(actor,"rocket",id,0,now);
   const own=players.get(actor);
   if(body.action==="stop"&&own&&!own.cashed&&now>=launch&&now<boom){
     own.cashed=Math.floor(100*Math.exp(.15*(now-launch)/1000));
     own.payout=Math.round(own.amount*own.cashed)/100;
     result(actor,"rocket",id,own.payout,now);
   }
 }
 roomActivity(user,"rocket",id,players.has(actor),accepted,end,now);
 const avatar=photo(user);
 if(players.has(actor))players.get(actor).avatar=avatar;
 return {id,launch,boom,end,crash,now,avatar,others:[...players].filter(([uid])=>uid!==actor).map(([,p])=>({...p}))};
}
module.exports={rocket};
