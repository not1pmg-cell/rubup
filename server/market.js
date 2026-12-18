"use strict";
const fs = require("node:fs");
const path = require("node:path");
const site = path.join(__dirname,"..","rub");
const snapshot = JSON.parse(fs.readFileSync(path.join(site,"assets/live/nft-prices.json"),"utf8"));
const slug = s => String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const lookup = new Map();
const ready = import("data:text/javascript;base64,"+fs.readFileSync(path.join(site,"assets/js/data/nft-models.js")).toString("base64"))
  .then(({NFT_ALL_COLLECTIONS:collections})=>{
    for (const c of collections) for (const m of c.models) lookup.set(c.key+"/"+m.slug, [c.name,m.name]);
  }).catch(()=>console.warn("[nft] model index unavailable"));

async function missingImage(file) {
  const match = /^assets\/nft\/(models(?:-sm)?)\/([a-z0-9]+\/[a-z0-9]+)\.webp$/i.exec(file);
  if (!match) return null;
  await ready;
  const model = lookup.get(match[2]);
  if (!model) return null;
  const other = "assets/nft/"+(match[1]==="models"?"models-sm":"models")+"/"+match[2]+".webp";
  if (fs.existsSync(path.join(site,other))) return "/rub/"+other;
  return "https://api.changes.tg/model/"+model.map(encodeURIComponent).join("/")+".png?size="+(match[1]==="models"?512:256);
}

// Only dated, positive quotes for the exact collection and model may be used.
function daily(data, now=Date.now()) {
  const labels = data.fields || [];
  const rows = new Map();
  const norm = new Map();
  for(const [name,model] of lookup.values()) {
    const key=slug(name);
    if(!norm.has(key)) norm.set(key,new Map());
    norm.get(key).set(slug(model),[name,model]);
  }
  function add(collection, model, point) {
    if (!point) return;
    const obj = Array.isArray(point) ? Object.fromEntries(labels.map((k,i)=>[k,point[i]])) : point;
    const date=String(obj.date || (Array.isArray(point)?point[0]:""));
    const at=Date.parse(date+"T00:00:00Z"),value=Number(obj.floor_gram ?? obj.floor_ton ?? (Array.isArray(point)?point[1]:null));
    if(!Number.isFinite(at)||at>now||now-at>48*3600e3||!(value>0&&value<1e7)||obj.thin) return;
    const names=norm.get(slug(collection))?.get(slug(model));
    if(!names) return;
    const key=names.join("/");
    if(!rows.has(key)||at>rows.get(key).at) rows.set(key,{names,at,value});
  }
  function visit(node,collection="",model="",depth=0) {
    if (!node || typeof node!=="object" || depth>6) return;
    if (Array.isArray(node)) {
      for(const v of node) if(Array.isArray(v)&&labels.includes("collection_slug")){
        const obj=Object.fromEntries(labels.map((k,i)=>[k,v[i]]));add(obj.collection_slug,obj.model,obj);
      }else if(Array.isArray(v)) add(collection,model,v);
      else visit(v,collection,model,depth+1);
      return;
    }
    collection=node.collection_slug||node.collection||node.gift||collection;
    model=node.model||node.model_name||model;
    if(node.date) add(collection,model,node);
    if(node.days) { visit(node.days,collection,node.model||node.name||model,depth+1); return; }
    for (const [key,v] of Object.entries(node)) {
      if(!v||typeof v!=="object"||key==="fields") continue;
      if (["collections","models","data","points","items"].includes(key)) visit(v,collection,model,depth+1);
      else if(norm.has(slug(key))) visit(v,key,"",depth+1);
      else visit(v,collection,key,depth+1);
    }
  }
  visit(data);
  const list=[...rows.values()].filter(x=>x.at>snapshot.at*1000);
  if(!list.length) return null;
  const at=Math.max(...list.map(v=>v.at)), m=Object.create(null);
  for (const v of list) if(v.at===at) (m[v.names[0]]??=Object.create(null))[v.names[1]]=[v.value];
  return {at:at/1000,m,src:"TG Gifts"};
}
let next=0, current={at:snapshot.at,m:snapshot.m,src:"Portals + MRKT"}, checking;
async function market(rate) {
  await ready;
  if (Date.now()>=next && !checking) {
    next=Date.now()+3600e3;
    checking=fetch("https://tggifts.com/data/models-daily.json",{headers:{"User-Agent":"RubUpTraining/1.0"},signal:AbortSignal.timeout(18000)})
      .then(async res=>{
        if(!res.ok) throw Error("no data");
        const fresh=daily(await res.json());
        if(fresh&&fresh.at>current.at) current=fresh;
      }).catch(()=>{ next=Date.now()+15*60e3; }).finally(()=>{checking=null});
  }
  if(checking) await Promise.race([checking,new Promise(r=>setTimeout(r,1300))]);
  const merged=Object.fromEntries(Object.entries(snapshot.m).map(([k,v])=>[k,{...Object.fromEntries(Object.entries(v).map(([name,quote])=>[name,[quote[0],quote[1],"archive"]])),...current.m[k]}]));
  return {...current,m:{...current.m,...merged},archiveAt:snapshot.at,rate,training:true};
}
module.exports={market,missingImage,daily};

// Resolve only URLs derived from the bundled model index. Do not forward cookies or user data.
const previews=new Map(), requests=new Map();
let bytes=0;
async function preview(url){
  if(!url.startsWith("https://api.changes.tg/model/"))return null;
  const old=previews.get(url);
  if(old&&old.until>Date.now())return old.data;
  if(old){previews.delete(url);bytes-=old.data.length}
  if(requests.has(url))return requests.get(url);
  if(requests.size>=8)return null;
  const job=(async()=>{
    const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(6000)});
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
  })().catch(()=>null).finally(()=>requests.delete(url));
  requests.set(url,job);return job;
}
module.exports.preview=preview;
