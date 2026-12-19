"use strict";
const fs = require("node:fs");
const path = require("node:path");
const site = path.join(__dirname,"..","rub");
const snapshot = JSON.parse(fs.readFileSync(path.join(site,"assets/live/nft-prices.json"),"utf8"));
const slug = s => String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const lookup=new Map(),keys=new Map(),covers=new Map();
const ready=import("data:text/javascript;base64,"+fs.readFileSync(path.join(site,"assets/js/data/nft-models.js")).toString("base64"))
 .then(({NFT_ALL_COLLECTIONS:collections})=>{
   for(const c of collections){
     const id=slug(c.key);
     keys.set(id,c.key);keys.set(slug(c.name),c.key);
     for(const m of c.models){
       lookup.set(c.key+"/"+m.slug,[c.name,m.name]);
       keys.set(c.key+"/"+slug(m.slug),m.slug);
       const preview="assets/nft/models-sm/"+c.key+"/"+m.slug+".webp";
       if(!covers.has(c.key)&&fs.existsSync(path.join(site,preview)))covers.set(c.key,preview);
     }
     if(!covers.has(c.key)&&c.models.length)covers.set(c.key,"assets/nft/models-sm/"+c.key+"/"+c.models[0].slug+".webp");
   }
 }).catch(()=>console.warn("[nft] model index unavailable"));

// Only return catalog paths, never use arbitrary request strings as remote URLs.
function giftArt(key){
 if(typeof key!=="string"||key.length>100)return;
 if(/^Tg[A-Za-z]+$/.test(key)){
   const file="assets/nft/standard/sm/"+key+".webp";
   if(fs.existsSync(path.join(site,file)))return file;
 }
 const parts=key.split("/");
 const collection=keys.get(slug(parts[0]));
 if(!collection)return;
 if(parts.length===1)return covers.get(collection);
 const model=keys.get(collection+"/"+slug(parts[1]));
 if(parts.length===2&&model)return "assets/nft/models-sm/"+collection+"/"+model+".webp";
}
async function resolveArt(file){
 await ready;
 // Cover aliases from case carousels, game iframes and old inventory records.
 let m=/^(?:games\/[a-z0-9-]+\/)?gifts\/(?:png|md|hd|sm)\/([a-z0-9]+)\.(?:avif|webp|png)$/i.exec(file);
 if(m){
   const key=m[1];
   for(const root of ["games/upgrade/gifts/png","games/upgrade/gifts/md","games/merge/gifts/hd","gifts/png"]){
     const alt=root+"/"+key+".webp";
     if(fs.existsSync(path.join(site,alt)))return alt;
   }
   return giftArt(key);
 }
 m=/^assets\/nft\/standard\/(?:md|sm|hd)\/(?:load1001(?:-384)?\/)?(Tg[a-zA-Z]+)\.(?:webp|png|avif)$/.exec(file);
 if(m)return giftArt(m[1]);
 m=/^assets\/nft\/(models(?:-sm)?)\/(?:load1001(?:-384)?\/)?([\w-]+\/[\w-]+)\.(?:avif|png|webp)$/i.exec(file);
 if(!m)return;
 const src=giftArt(m[2]);
 if(src)return m[1]==="models"?src.replace("/models-sm/","/models/"):src;
}
async function missingImage(file){
 const match=/^assets\/nft\/(models(?:-sm)?)\/([a-z0-9]+\/[a-z0-9]+)\.webp$/i.exec(file);
 if(!match)return null;
 await ready;
 const model=lookup.get(match[2]);
 if(!model)return null;
 const other="assets/nft/"+(match[1]==="models"?"models-sm":"models")+"/"+match[2]+".webp";
 if(fs.existsSync(path.join(site,other)))return "/rub/"+other;
 return "https://api.changes.tg/model/"+model.map(encodeURIComponent).join("/")+".png?size="+(match[1]==="models"?512:256);
}

// Match both parts of the model identity. Never use a collection floor for an individual model.
const catalog=new Map();
function modelIndex(){
 if(!catalog.size)for(const [key,[collection,model]] of lookup){
   const [id,code]=key.split("/");
   const dict=catalog.get(slug(id))||new Map();
   catalog.set(slug(id),dict);catalog.set(slug(collection),dict);
   dict.set(slug(model),[collection,model]);dict.set(slug(code),[collection,model]);
 }
 return catalog;
}
const backup=require("./market-floors.json");
const DAY=86400000;
function daily(data,now=Date.now()){
 const earliest=new Date(now-2*DAY).toISOString().slice(0,10);
 const index=modelIndex(), rows=new Map(), labels=Array.isArray(data.fields)?data.fields:[];
 function add(collection,model,point){
   const names=index.get(slug(collection))?.get(slug(model));
   if(!names)return;
   const obj=Array.isArray(point)?Object.fromEntries(labels.map((k,i)=>[k,point[i]])):point;
   const date=obj.date||obj.day||(Array.isArray(point)&&point[0]);
   const at=Date.parse(date+"T00:00:00Z");
   const value=Number(obj.floor_gram??obj.floor_ton??obj.floor??(!labels.length&&Array.isArray(point)?point[1]:null));
   if(!Number.isFinite(at)||at>now||now-at>2*DAY||!(value>0&&value<1e7)||obj.thin||/timed|auction/i.test(obj.price_kind||""))return;
   const key=names.join("/");
   if(!rows.has(key)||at>rows.get(key).at)rows.set(key,{names,at,value});
 }
 function visit(node,collection="",model="",depth=0){
   if(!node||typeof node!=="object"||depth>8||node.thin===true)return;
   if(Array.isArray(node)){
     for(const v of node){
       if(Array.isArray(v)&&typeof v[0]==="string"&&/^\d{4}-\d\d-\d\d$/.test(v[0])&&!labels.includes("collection_slug")){
         if(v[0]>=earliest)add(collection,model,v);
       }else if(Array.isArray(v)&&labels.includes("collection_slug")){
         visit(Object.fromEntries(labels.map((k,i)=>[k,v[i]])),collection,model,depth+1);
       }else visit(v,collection,model,depth+1);
     }
     return;
   }
   collection=node.collection_slug||node.collection||node.gift||(index.has(slug(node.slug))?node.slug:collection);
   model=node.model||node.model_name||node.model_slug||model;
   if(!model&&index.get(slug(collection))?.has(slug(node.name)))model=node.name;
   if(node.date||node.day)add(collection,model,node);
   for(const [key,v] of Object.entries(node)){
     if(!v||typeof v!=="object"||key==="fields")continue;
     if(index.get(slug(collection))?.has(slug(key)))visit(v,collection,key,depth+1);
     else if(index.has(slug(key)))visit(v,key,"",depth+1);
     else visit(v,collection,model,depth+1);
   }
 }
 visit(data);
 return [...rows.values()];
}
const latest=new Map();
function merge(rows){
 for(const row of rows){
   const key=row.names.join("/");
   if(!latest.has(key)||latest.get(key).at<=row.at)latest.set(key,row);
 }
}
let next=0,checking,loaded=false;
let stars={},starsAt=0,starJob,nextStars=0;
function standardPrices(gifts){
 const result={};
 for(const gift of gifts||[]){
   if(/^\d{10,24}$/.test(gift.id)&&Number.isSafeInteger(gift.star_count)&&gift.star_count>0)result[gift.id]=gift.star_count;
 }
 return result;
}
// Standard gifts are quoted in Stars. Use a public package quote only for display.
// A training refill multiplier is not a market price. Never send account data here.
function parseStars(html){
 const text=String(html).slice(0,512000);
 const prices=new Map();
 for(const label of text.split(/<\/label\s*>/i)){
   const units=Number(label.match(/<input\b[^>]*\bname="stars"[^>]*\bvalue="(\d+)"/i)?.[1]);
   if(units!==100&&units!==500)continue;
   const fragment=label.match(/<div\b[^>]*\bicon-ton\b[^>]*>([^]*?)<\/div>/i)?.[1];
   const value=Number(fragment?.replace(/<[^>]*>/g,"").trim());
   if(Number.isFinite(value)&&value>0&&value<units)prices.set(units,value/units);
 }
 const first=prices.get(100),check=prices.get(500);
 if(!first||!check||Math.abs(first/check-1)>.01)return;
 return {tonPerStar:Math.round(first*1e9)/1e9};
}
let packageQuote=backup.stars,quoteJob,nextQuote=0;
function refreshQuote(now){
 if(!quoteJob&&now>=nextQuote){
   nextQuote=now+900000;
   quoteJob=fetch("https://fragment.com/stars/buy",{redirect:"error",signal:AbortSignal.timeout(5000)})
    .then(async response=>{
       if(!response.ok||!response.headers.get("content-type")?.includes("text/html"))return;
       const parsed=parseStars(await response.text());
       if(parsed)packageQuote={...parsed,source:backup.stars.source,asOf:new Date().toISOString()};
    }).catch(()=>{}).finally(()=>{quoteJob=null});
 }
 return quoteJob;
}
async function market(rate,telegram){
 await ready;
 const now=Date.now();
 if(!loaded){
   loaded=true;
   const index=modelIndex();
   for(const group of backup.groups){
    const at=Date.parse(group.date+"T00:00:00Z");
    if(!Number.isFinite(at)||at>now)continue;
    for(const [key,models] of Object.entries(group.models)){
     for(const [name,value] of Object.entries(models)){
       const names=index.get(slug(key))?.get(slug(name));
       if(names&&Number.isFinite(value)&&value>0)merge([{names,at,value}]);
     }
    }
   }
 }
 if(now>=next&&!checking){
   next=now+3600e3;
   checking=fetch("https://tggifts.com/data/models-daily.json",{headers:{"User-Agent":"RubUpTraining/1.1"},signal:AbortSignal.timeout(20000)})
     .then(async res=>{
       if(!res.ok)throw Error("unavailable");
       const rows=daily(await res.json());
       if(!rows.length)throw Error("no current prices");
       merge(rows);
     }).catch(()=>{next=Date.now()+15*60e3}).finally(()=>{checking=null});
 }
 if(telegram&&now>=nextStars&&!starJob){
   nextStars=now+3600e3;
   starJob=telegram("getAvailableGifts",{}).then(res=>{
     const found=standardPrices(res?.result?.gifts);
     if(!res?.ok||!Object.keys(found).length)throw Error("unavailable");
     stars=found;starsAt=Math.floor(Date.now()/1000);
   }).catch(()=>{nextStars=Date.now()+15*60e3}).finally(()=>{starJob=null});
 }
 const quote=refreshQuote(now);
 if(checking||starJob||quote)await Promise.race([Promise.all([checking,starJob,quote]),new Promise(r=>setTimeout(r,1300))]);
 const m=Object.create(null);
 for(const [name,models] of Object.entries(snapshot.m)){
   const date=snapshot.t?.[name]||snapshot.at;
   const items=m[name]=Object.create(null);
   for(const [model,quote] of Object.entries(models))if(quote[0]>0)items[model]=[quote[0],quote[1],"archive",date,"Portals + MRKT"];
 }
 let at=snapshot.at,updated=0;
 for(const {names:[collection,name],at:ms,value} of latest.values()){
   const stamp=ms/1000,models=m[collection]??=Object.create(null);
   if(stamp<(models[name]?.[3]||0)||ms>now)continue;
   models[name]=[value,null,now-ms>2*DAY?"archive":"floor",stamp,"TG Gifts"];
   at=Math.max(at,stamp);updated++;
 }
 return {at,m,src:updated?"TG Gifts":"Portals + MRKT",updated,stars,starsAt,packageQuote,archiveAt:snapshot.at,rate,training:true};
}
module.exports={parseStars,market,missingImage,resolveArt,giftArt,daily,standardPrices,ready};

// Resolve only URLs derived from the bundled model index. Do not forward cookies or user data.
const previews=new Map(), requests=new Map();
let bytes=0;
let active=0;
const waiting=[];
async function slot(){
  if(active<10){active++;return true}
  if(waiting.length>=60)return false;
  return new Promise(resolve=>{
    const next=()=>{clearTimeout(timeout);resolve(true)};
    const timeout=setTimeout(()=>{waiting.splice(waiting.indexOf(next),1);resolve(false)},8000);
    waiting.push(next);
  });
}
function release(){
  if(waiting.length)waiting.shift()();else active--;
}
async function preview(url){
  if(!url.startsWith("https://api.changes.tg/model/"))return null;
  const old=previews.get(url);
  if(old&&old.until>Date.now())return old.data;
  if(old){previews.delete(url);bytes-=old.data.length}
  if(requests.has(url))return requests.get(url);

  const job=(async()=>{
    if(!await slot())return null;
    try{
      const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(6500)});
      if(!response.ok||!response.headers.get("content-type")?.startsWith("image/png"))return null;
      const parts=[];let length=0;
      for await(const part of response.body){
        length+=part.length;
        if(length>1024*1024)return null;
        parts.push(part);
      }
      const data=Buffer.concat(parts);
      if(data.length<24||data.readUInt32BE()!==0x89504e47)return null;
      while(bytes+length>24*1024*1024){
        const first=previews.keys().next().value;
        bytes-=previews.get(first).data.length;previews.delete(first);
      }
      bytes+=length;
      previews.set(url,{data,until:Date.now()+86400000});
      return data;
    }finally{release()}
  })().catch(()=>null).finally(()=>requests.delete(url));
  requests.set(url,job);return job;
}
module.exports.preview=preview;

const collections=new Map();
function collectionPreview(file){
 const key=/^assets\/nft\/models(?:-sm)?\/([A-Za-z0-9]+)\/([A-Za-z0-9]+)\.webp$/.exec(file);
 if(!key||!lookup.has(key[1]+"/"+key[2]))return null;
 const collection=key[1];
 if(collections.has(collection))return collections.get(collection);
 // A clearly labelled collection sample if the external model service is offline.
 let picture="";
 for(const folder of ["models-sm","models"]){
   const dir=path.join(site,"assets/nft",folder,collection);
   if(!fs.existsSync(dir))continue;
   const name=fs.readdirSync(dir).find(n=>/^[a-z0-9]+\.webp$/i.test(n));
   if(name){picture=fs.readFileSync(path.join(dir,name)).toString("base64");break}
 }
 const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" width="192" height="192">
 ${picture?`<image width="192" height="161" href="data:image/webp;base64,${picture}"/>`:`<text x="96" y="110" font-size="64" fill="#fff" text-anchor="middle">${collection.slice(0,2)}</text>`}
 <rect x="26" y="156" width="140" height="29" rx="14" fill="#141b36"/>
 <text x="96" y="176" font-family="sans-serif" font-weight="bold" font-size="17" fill="#dddffe" text-anchor="middle">Коллекция</text></svg>`);
 collections.set(collection,svg);return svg;
}
module.exports.collectionPreview=collectionPreview;
