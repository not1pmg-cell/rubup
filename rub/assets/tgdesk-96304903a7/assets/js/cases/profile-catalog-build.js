var p=Object.defineProperty;var i=(s,l)=>p(s,"name",{value:l,configurable:!0});import{GOLD_FROM as g,rarityMap as y}from"./item-tiers.js";export function profileData(s){const l=s.filter(o=>o.group==="gifts"&&(o.content!=="mix"||o.giftsOnly)).map(o=>o.content==="mix"?{...o,...o.giftsOnly,content:"gift"}:o),n=i(o=>({cases:o.map(r=>[r.id,r.price,g]),rarity:[...y(o)]}),"pack");return{all:n(s),gifts:n(l)}}i(profileData,"profileData");export function profileCatalogSource(s,l){const n={},o={},r=[];for(const[e,t]of Object.entries(l)){if(!t.coll){n[e]=t;continue}o[t.coll]=t.collName,r.push([t.coll,t.slug,t.model])}const f=[...Object.keys(n),...r.map(([e,t])=>e+"/"+t)],c=new Map(f.map((e,t)=>[e,t])),a=profileData(s);for(const e of Object.values(a))e.rarity=e.rarity.map(([t,m])=>{if(!c.has(t))throw new Error("Нет описания приза: "+t);return[c.get(t),m]});return`// Сгенерировано вместе с cases.js. Только представление подарков для профиля; цены берутся из сохранённого инвентаря.
export const GIFTS = ${JSON.stringify(n)};
const NAMES = ${JSON.stringify(o)};
const MODELS = ${JSON.stringify(r)};
for (const [coll, slug, model] of MODELS) {
  const key = coll + '/' + slug, md = 'assets/nft/models/' + key + '.webp';
  GIFTS[key] = { key, name: model + ' · ' + NAMES[coll], kind: 'nft', coll, collName: NAMES[coll], model, slug,
    img: { sm: 'assets/nft/models-sm/' + key + '.webp', md, hero: md } };
}
export const PROFILE_KEYS = Object.keys(GIFTS);
export const PROFILE_DATA = ${JSON.stringify(a)};
`}i(profileCatalogSource,"profileCatalogSource");
