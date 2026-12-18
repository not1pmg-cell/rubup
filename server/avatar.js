"use strict";
const {randomBytes}=require("node:crypto");
// Only populate this cache from verified Telegram launch data after acknowledgement.
// Never put a Telegram id, CDN link, Bot API file path or token into a public response.
const sessions=new Map(),links=new Map();
const ttl=15*60*1000;
function drop(row){sessions.delete(row.id);links.delete(row.key)}
function allowPhoto(user,now=Date.now()){
 const id=String(user.id);
 let row=sessions.get(id);
 let url="";
 try{
   const u=new URL(user.photo_url);
   if(u.protocol==="https:"&&!u.port&&!u.username&&!u.password&&
      (/^(?:[a-z0-9-]+\.)*telesco\.pe$/.test(u.hostname)||/^(?:[a-z0-9-]+\.)*(?:telegram-cdn|cdn-telegram)\.org$/.test(u.hostname)||u.hostname==="t.me"&&u.pathname.startsWith("/i/userpic/")))url=u.href;
 }catch{}
 if(row&&row.until>now&&row.url===url){row.until=now+ttl;return}
 if(row)drop(row);
 if(sessions.size>=4096)drop(sessions.values().next().value);
 const letter=Array.from(String(user.first_name||"").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•";
 row={id,letter,key:randomBytes(18).toString("hex"),until:now+ttl,url};
 sessions.set(id,row);links.set(row.key,row);
}
const clean=setInterval(()=>{for(const row of sessions.values())if(row.until<Date.now())drop(row)},60000);
clean.unref();
function photo(user,touch=true){
 const row=sessions.get(String(user.id));
 if(!row||row.until<Date.now())return "";
 if(touch)row.until=Date.now()+ttl;
 return "/bapi/avatar/"+row.key;
}
async function image(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(5000),redirect:"error"});
 if(!response.ok||Number(response.headers.get("content-length"))>1024*1024)return null;
 const parts=[];let size=0;
 for await(const part of response.body){
   size+=part.length;if(size>1024*1024)return null;parts.push(part);
 }
 const data=Buffer.concat(parts);
 const header=data.subarray(0,12).toString("hex");
 const type=header.startsWith("ffd8ff")?"image/jpeg":header.startsWith("89504e470d0a1a0a")?"image/png":/^52494646.{8}57454250/.test(header)?"image/webp":null;
 return type?{data,type}:null;
}
async function load(row,tg,token){
 if(row.url){
   const result=await image(row.url).catch(()=>null);
   if(result)return result;
 }
 if(!token)return null;
 const photos=await tg("getUserProfilePhotos",{user_id:Number(row.id),limit:1});
 const id=photos.result?.photos?.[0]?.[0]?.file_id;
 if(!id)return null;
 const file=await tg("getFile",{file_id:id});
 const path=file.result?.file_path;
 if(typeof path!=="string"||!/^(?:profile_photos|photos)\/[\w-]+\.(jpe?g|png|webp)$/i.test(path))return null;
 return image("https://api.telegram.org/file/bot"+token+"/"+path);
}
// A missing/private photo should leave a legible, recognisable initial in every view.
function initials(row){
 const palette=["#5f54cf","#3566b0","#397674","#ac4274","#aa533d"];
 const color=palette[parseInt(row.key.slice(0,2),16)%palette.length];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112"><circle cx="56" cy="56" r="56" fill="${color}"/><text x="56" y="76" text-anchor="middle" fill="white" font-family="sans-serif" font-size="58" font-weight="700">${row.letter.toUpperCase()}</text></svg>`;
 return {data:Buffer.from(svg),type:"image/svg+xml",initial:true};
}
const cache=new Map();
let active=0;
async function avatar(key,tg,token){
 const row=links.get(key);
 if(!row||row.until<Date.now())return null;
 if(row.retry>Date.now())return initials(row);
 const old=cache.get(key);
 if(old&&old.until>Date.now())return old.value;
 if(row.job)return row.job;
 if(active>=24)return initials(row);
 active++;
 row.job=load(row,tg,token).catch(()=>null).then(value=>{
   if(!value){row.retry=Date.now()+20000;return initials(row)}
   else{
     if(cache.size>=128)cache.delete(cache.keys().next().value);
     cache.set(key,{value,until:Date.now()+300000});
   }
   return value;
 }).finally(()=>{active--;delete row.job});
 return row.job;
}
module.exports={allowPhoto,photo,avatar};
