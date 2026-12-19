var p=Object.defineProperty;var c=(t,o)=>p(t,"name",{value:o,configurable:!0});import{buildMarket as m}from"./nft-market-builder.js";export{NFT_PRICE_FACTOR,NFT_PRICE_POLICY,marketQuoted,NFT_VERSION,NFT_PAYOUT_CAP_RUB,NFT_MIN_LISTED}from"./nft-market-builder.js";const u=c((t,o)=>{const r=Date.parse(o||"")/1e3,e=(Number.isFinite(r)?r:Date.now()/1e3)-Number(t?.portals_at||0);return t&&t.m&&e>-300&&e<6*3600?t:null},"fresh"),T="rubup-nft-live-v2",d=c(()=>{try{const t=JSON.parse(localStorage.getItem(T)||"null");return t&&t.d&&t.d.m?t:null}catch{return null}},"readCache"),h=c((t,o)=>{try{localStorage.setItem(T,JSON.stringify({d:t,date:o,saved:Date.now()}))}catch{}},"writeCache");async function N(){const t=globalThis.RUBUP_NFT_LIVE_P;t&&(globalThis.RUBUP_NFT_LIVE_P=null);const o=(t?Promise.resolve(t):(async()=>{let n=fetch;try{globalThis.parent&&globalThis.parent!==globalThis&&globalThis.parent.location.origin===location.origin&&typeof globalThis.parent.fetch=="function"&&(n=globalThis.parent.fetch.bind(globalThis.parent))}catch{}const s=await n(new URL("../../live/nft-prices.json",import.meta.url).href,{cache:"no-cache"});return s.ok?{d:await s.json(),date:s.headers?.get?.("date")}:null})()).then(n=>{const s=n&&u(n.d,n.date);return s&&h(s,n.date),s||null}).catch(()=>null),r=d(),e=r?Date.now()-Number(r.saved||0):1/0;if(r&&e<3*3600*1e3&&u(r.d,r.date))return r.d;let l=0;const i=new Promise(n=>{l=setTimeout(()=>n(null),4e3)});try{const n=await Promise.race([o,i]);if(n)return n}finally{clearTimeout(l)}return r&&e<6*3600*1e3?r.d:null}c(N,"loadLive");let a=m(null);export let NFT_LIVE=a.NFT_LIVE,NFT_RATE=a.NFT_RATE,portalsRub=a.portalsRub,NFT_ALL_COLLECTIONS=a.NFT_ALL_COLLECTIONS,NFT_COLLECTIONS=a.NFT_COLLECTIONS,nftCollection=a.nftCollection,nftModel=a.nftModel,nftTradable=a.nftTradable,nftAllModels=a.nftAllModels;let training=globalThis.RUBUP_TRAINING;
try {training ||= parent.RUBUP_TRAINING} catch {}
export let trainingStars={},starQuote=null;
if(training){
 // Same-origin training frames share the loaded public catalog. In particular,
 // Merge runs with connect-src 'none' and must never fetch a second copy.
 let data;
 try{if(parent!==window)data=parent.trainingMarketSnapshot?.()}catch{}
 if(!data?.m){
   try{
     const res=await fetch("/bapi/market",{cache:"no-store",signal:AbortSignal.timeout(5000)});
     if(res.ok)data=await res.json();
   }catch{}
 }
 if(!data?.m){
   const fallback={src:"Portals + MRKT",rate:parent.CurrencyView?.state?.()?.quote?.rub_per_unit?.TON||284.5};
   try{
     const res=await fetch(new URL("../../live/nft-prices.json",import.meta.url));
     if(res.ok)data={...await res.json(),...fallback};
   }catch{}
   if(!data?.m)data={...fallback,m:{},at:0};
 }
 if(parent===window)window.trainingMarketSnapshot=()=>structuredClone(data);
 trainingStars=data.stars||{};
 const quote=data.packageQuote;
 // Snapshot of the public 100 Stars package on Fragment, 19 December 2026.
 starQuote=quote?.tonPerStar>0&&quote.tonPerStar<1?quote:{tonPerStar:0.019989,asOf:"2026-12-19"};
 a=m({...data,archiveAt:data.archiveAt||data.at,portals_at:data.at,training:true});
}else a=m(await N());NFT_LIVE=a.NFT_LIVE,NFT_RATE=a.NFT_RATE,portalsRub=a.portalsRub,NFT_ALL_COLLECTIONS=a.NFT_ALL_COLLECTIONS,NFT_COLLECTIONS=a.NFT_COLLECTIONS,nftCollection=a.nftCollection,nftModel=a.nftModel,nftTradable=a.nftTradable,nftAllModels=a.nftAllModels;const f="rubup-demo-inventory";export function syncDemoStartPrices(){let t;try{t=JSON.parse(localStorage.getItem(f)||"null")}catch{return 0}const o=Array.isArray(t)?t:Array.isArray(t?.items)?t.items:null;if(!o)return 0;let r=0;for(const e of o){if(!e||e.way!=="demo-start"||(e.state||"inv")!=="inv"||Number(e.kind)!==0||!e.key||!e.model)continue;const l=nftModel(e.key,e.model),i=l&&l.priceRub>0?Math.floor(l.priceRub):0;i>0&&i!==e.rub&&(e.rub=i,l.priceTon>0&&(e.ton=l.priceTon),r++)}if(r)try{localStorage.setItem(f,JSON.stringify(Array.isArray(t)?o:{...t,items:o}))}catch{return 0}return r}c(syncDemoStartPrices,"syncDemoStartPrices");try{globalThis.navigator?.locks?.request("rubup-demo-money",()=>{syncDemoStartPrices()}).catch(()=>{})}catch{}
