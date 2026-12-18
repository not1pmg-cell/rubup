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
 if(row&&row.until>now){row.until=now+ttl;return}
 if(row)drop(row);
 if(sessions.size>=4096)drop(sessions.values().next().value);
 let url="";
 try{
   const u=new URL(user.photo_url);
   if(u.protocol==="https:"&&!u.port&&!u.username&&!u.password&&
      (/^(?:[a-z0-9-]+\.)*telesco\.pe$/.test(u.hostname)||/^(?:[a-z0-9-]+\.)*telegram-cdn\.org$/.test(u.hostname)||u.hostname==="t.me"&&u.pathname.startsWith("/i/userpic/")))url=u.href;
 }catch{}
 row={id,key:randomBytes(18).toString("hex"),until:now+ttl,url};
 sessions.set(id,row);links.set(row.key,row);
}
const clean=setInterval(()=>{for(const row of sessions.values())if(row.until<Date.now())drop(row)},60000);
clean.unref();
function photo(user){
 const row=sessions.get(String(user.id));
 if(!row||row.until<Date.now())return "";
 row.until=Date.now()+ttl;
 return "/bapi/avatar/"+row.key;
}
async function image(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(5000),redirect:"error"});
 if(!response.ok||Number(response.headers.get("content-length"))>384*1024)return null;
 const parts=[];let size=0;
 for await(const part of response.body){
   size+=part.length;if(size>384*1024)return null;parts.push(part);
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
 if(typeof path!=="string"||!/^photos\/[\w-]+\.(jpe?g|png|webp)$/i.test(path))return null;
 return image("https://api.telegram.org/file/bot"+token+"/"+path);
}
const cache=new Map();
let active=0;
async function avatar(key,tg,token){
 const row=links.get(key);
 if(!row||row.until<Date.now()||row.retry>Date.now())return null;
 const old=cache.get(key);
 if(old&&old.until>Date.now())return old.value;
 if(row.job)return row.job;
 if(active>=24)return null;
 active++;
 row.job=load(row,tg,token).catch(()=>null).then(value=>{
   if(!value)row.retry=Date.now()+60000;
   else{
     if(cache.size>=128)cache.delete(cache.keys().next().value);
     cache.set(key,{value,until:Date.now()+300000});
   }
   return value;
 }).finally(()=>{active--;delete row.job});
 return row.job;
}
module.exports={allowPhoto,photo,avatar};
