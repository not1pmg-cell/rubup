var y=Object.defineProperty;var e=(r,t)=>y(r,"name",{value:t,configurable:!0});import{GIFTS as a,PROFILE_DATA as w}from"../data/case-profile.js";import{ITEM_BY_ID as m}from"../data/item-prizes.js";import{STD_BY_KEY as k}from"../data/std-gifts.js";import{REAL_ITEMS as d}from"../data/features.js";import{tierOf as E}from"./item-tiers.js";import{isHiddenNumber as u}from"./item-visibility.js";import{inventoryEngine as n,onInventory as I}from"./profile-bridge.js";const S={food:"Еда",digital:"Код",acc:"Аксессуар",pc:"Для компа",audio:"Звук",watch:"Часы",phone:"Телефон",console:"Приставки",home:"Дом",action:"Съёмка",jewel:"Украшение",wear:"Одежда",fun:"Прикол",travel:"Путёвка",ride:"Транспорт"},z=e(r=>r&&{key:r.id,name:r.name,rub:r.price,kind:"item",cat:r.category,catName:r.category==="tablet"?/^ipad/i.test(r.id)?"Планшет":"Ноутбук":S[r.category]||r.categoryTitle,ship:r.ship,...r.relic?{relic:!0}:{},img:{sm:r.img.sm,md:r.img.md,hero:r.img.md}},"itemPrize"),A=e(r=>r&&{key:r.key,name:r.name,rub:r.rub,kind:"eternal",stars:r.stars,img:{sm:r.img.sm,md:r.img.md,hero:r.img.md}},"stdPrize"),l=new Map;function T(r){return a[r]?a[r]:(l.has(r)||l.set(r,A(k[r])||z(m[r])||x(r)||null),l.get(r))}e(T,"prizeOf");const b=/^([A-Za-z0-9]+)\/([a-z0-9]+)$/,N=e(r=>b.test(String(r||"")),"isModelKey"),O=e((r,t)=>{const i=`assets/nft/models/${r}/${t}.webp`;return{sm:`assets/nft/models-sm/${r}/${t}.webp`,md:i,hero:i}},"modelImg"),M=new Map;function x(r,t=null){const i=b.exec(String(r||""));if(!i)return null;const[,p,g]=i,o=M.get(r),s=t?.name||o?.collName||a[p]?.name||p,c=t?.model_name||o?.model||g;return{key:r,name:`${c} · ${s}`,rub:Number(t?.rub)||o?.rub||0,kind:"nft",coll:p,collName:s,model:c,slug:g,pm:t?.permille??o?.pm??null,ton:t?.ton??o?.ton??null,...t?.crafted||o?.crafted?{crafted:t?.crafted||o.crafted}:{},img:O(p,g)}}e(x,"modelPrize");const v=e(r=>r?.model&&!String(r.key).includes("/")?`${r.key}/${r.model}`:String(r?.key??""),"invKeyLocal");function h(r){const t=v(r);return a[t]?a[t]:N(t)?x(t,r):T(t)}e(h,"invPrizeLocal");export const invKey=e(r=>n()?.invKey(r)??v(r),"invKey"),invPrize=e(r=>n()?n().invPrize(r):h(r),"invPrize");function $(r,t="sm"){const i=h(r);return i?t==="md"?i.img.md:i.img.sm:r.img||`games/upgrade/gifts/png/${r.key}.webp`}e($,"imgOfLocal");export const imgOf=e((r,t="sm")=>n()?n().imgOf(r,t):$(r,t),"imgOf");const L=w[d?"all":"gifts"],P=new Map(L.cases.map(([r,t,i])=>[r,{id:r,price:t,gold:i??1/0}]));export const caseById=e(r=>n()?n().caseById(r):P.get(r)||null,"caseById");const f=e(r=>E(Math.floor(Number(r)||0)),"priceTier");export const giftTier=e(r=>f(r?.rub),"giftTier"),tierIn=e(r=>f(r),"tierIn"),rarityOf=e((r,t)=>f(t),"rarityOf");const C=e(r=>!d&&!!r&&(r.kind==="item"||a[r.key]?.kind==="item"||!a[r.key]&&!!m[r.key]),"hiddenItem"),R=e(r=>r&&(r.state||"inv")==="inv"&&r.id!=null&&Number(r.rub)>0&&r.key,"usable"),_=e(r=>[...r].sort((t,i)=>(Number(i.rub)||0)-(Number(t.rub)||0)||String(i.at||"").localeCompare(String(t.at||""))),"byValue");export function inventory(){if(n())return _(n().inventory().filter(t=>!u(t)));let r;try{r=JSON.parse(localStorage.getItem("rubup-demo-inventory")||"null")}catch{}return r&&!Array.isArray(r)&&Array.isArray(r.items)&&(r=r.items),_((Array.isArray(r)?r:[]).filter(t=>R(t)&&!C(t)&&!u(t)))}e(inventory,"inventory");export const inventoryValue=e((r=inventory())=>r.reduce((t,i)=>t+Math.floor(Number(i.rub)||0),0),"inventoryValue");export function on(r,t){if(r!=="inventory")throw new Error("Профиль слушает только инвентарь");return I(t)}e(on,"on");const B=`
.profile .p-gifts .p-gift{padding:10px;border:0;border-radius:14px;overflow:hidden;isolation:isolate}
.profile .p-gifts .p-gift:not(.p-gift--all){align-items:stretch;justify-content:flex-start;text-align:left;
background:radial-gradient(96% 76% at 50% -8%,color-mix(in srgb,var(--glow) 16%,transparent) 0%,transparent 88%),var(--s1);
background:radial-gradient(38% 30% at 50% -2%,rgba(255,255,255,.035),rgba(255,255,255,0) 100%),
radial-gradient(96% 76% at 50% -8%,rgb(from var(--glow) r g b / .16) 0%,rgb(from var(--glow) r g b / .10) 32%,rgb(from var(--glow) r g b / .04) 62%,rgb(from var(--glow) r g b / 0) 88%),
linear-gradient(180deg,rgb(from var(--glow) r g b / .025) 0%,rgb(from var(--glow) r g b / .01) 100%),var(--s1);
box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.profile .p-gifts .p-gift[style*="249,204,82"]{background:radial-gradient(120% 70% at 50% -14%,rgba(var(--rar5-c),.18) 0%,rgba(var(--rar5-c),.12) 38%,rgba(var(--rar5-c),.04) 70%,rgba(var(--rar5-c),0) 100%),
linear-gradient(180deg,transparent 40%,color-mix(in srgb, var(--bg-inset) 70%, transparent) 62%,var(--bg-inset) 100%),var(--bg-inset);box-shadow:inset 0 0 0 1px rgba(var(--rar5-h),.16)}
.profile .p-gifts .p-gift__img{align-self:center}
.profile .p-gifts .p-gift__img::before{display:none}
.profile .p-gifts .p-gift__img img{filter:drop-shadow(0 6px 8px rgba(0,0,0,.4))}
.profile .p-gifts .p-gift__name{display:block;width:100%;max-width:100%;margin-top:6px;font:600 13px/16px var(--font-body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.profile .p-gifts .p-gift:not(.p-gift--all) .p-gift__price{margin-top:2px;color:var(--text);font:800 14px/18px var(--font-body);font-variant-numeric:tabular-nums;white-space:nowrap}
.profile .p-gifts .p-gift--all{justify-content:center;gap:2px;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}
.profile .p-gifts .p-gift--all .p-gift__name{text-align:center}
.profile .p-gifts .p-gift--all .p-gift__price{color:var(--text-3);font-size:12px}
.profile .p-gifts .p-gift__allico{display:none}
@container acc (min-width:681px){
.profile .p-gifts .p-gift{padding:12px 14px}
.profile .p-gifts .p-gift__img{width:96px;height:96px}
.profile .p-gifts .p-gift__name{margin-top:8px;font-size:14px;line-height:18px}
.profile .p-gifts .p-gift:not(.p-gift--all) .p-gift__price{font-size:16px;line-height:20px}
.profile .p-gifts .p-gift[style*="249,204,82"]{background:radial-gradient(64% 70% at 50% -12%,rgba(var(--rar5-c),.18) 0%,rgba(var(--rar5-c),.12) 34%,rgba(var(--rar5-c),.04) 66%,rgba(var(--rar5-c),0) 100%),var(--bg-inset)}}
@container acc (max-width:680px){
.profile .p-gifts .p-gift{padding:8px 6px}
.profile .p-gifts .p-gift__name{font-size:12px;line-height:15px}
.profile .p-gifts .p-gift:not(.p-gift--all){align-items:center;padding:8px 4px;text-align:center}
.profile .p-gifts .p-gift:not(.p-gift--all) .p-gift__name{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.profile .p-gifts .p-gift:not(.p-gift--all) .p-gift__price{margin-top:4px;font-size:14px;line-height:18px}
.profile .p-gifts .p-gift--all{padding:8px 2px}
.profile .p-gifts .p-gift--all .p-gift__name{letter-spacing:-.02em;text-overflow:clip}}
@container acc (max-width:340px){
.profile .p-gifts .p-gift:not(.p-gift--all) .p-gift__price{font-size:13px;letter-spacing:-.01em}}

.acc.profile .p-gifts .p-gift.rt:not(.p-gift--all){position:relative;background:var(--s2);border:1px solid var(--s-line);box-shadow:none}
.acc.profile .p-gifts .p-gift.rt:not(.p-gift--all)::before{display:none}
.acc.profile .p-gifts .p-gift.rt:not(.p-gift--all)::after{content:"";position:absolute;inset:auto 0 0;height:4px;background:rgb(var(--tc));pointer-events:none}
`;if(typeof document<"u"&&!document.getElementById("inv-ptile-css")){const r=document.createElement("style");r.id="inv-ptile-css",r.textContent=B,document.head.appendChild(r)}
