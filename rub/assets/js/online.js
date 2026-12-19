var E=Object.defineProperty;var t=(e,n)=>E(e,"name",{value:n,configurable:!0});const S=25e3,w=Object.freeze({reys:"reys",rocket:"rocket",arena:"arena",jumper:"jump",jump:"jump",upgrade:"upgrade",scratch:"scratch",mines:"mines",roulette:"roulette",cases:"roulette",cow:"giftroad",giftroad:"giftroad",merge:"giftmerge",giftmerge:"giftmerge",plinko:"plinko",blackjack:"blackjack",manor:"manor",giftstorm:"giftstorm","case-battle":"battle",battle:"battle",refcase:"refcase",freecase:"freecase"}),j=6e4,L=6e4,k=typeof window<"u"&&typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches&&!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"");let s=!1,p=Date.now();export const quietNow=t(()=>s,"quietNow"),quietPoll=t(e=>s?Math.max(e,L):e,"quietPoll");function x(e){s!==e&&(s=e,document.documentElement.classList.toggle("is-quiet",e),dispatchEvent(new Event(e?"rubup:quiet":"rubup:awake")))}t(x,"setQuiet");function u(){let e=!0;try{e=document.hasFocus()}catch{}const n=document.activeElement?.tagName==="IFRAME";x(!e||!n&&Date.now()-p>=j)}if(t(u,"checkQuiet"),k){const e=t(()=>{p=Date.now(),s&&u()},"input");for(const n of["pointermove","pointerdown","keydown","wheel"])addEventListener(n,e,{capture:!0,passive:!0});addEventListener("focus",()=>{p=Date.now(),u()}),addEventListener("blur",()=>setTimeout(u,0)),setInterval(u,5e3)}let i=Object.create(null),b=!1,r=null,c=0,g=null,l=!1;const f=t(()=>typeof document>"u"||!document.hidden,"visible");export const onlineActive=t(()=>b,"onlineActive"),onlineCount=t(e=>e==="case-battle"?(i.roulette||0)+(i.battle||0)+(i.refcase||0)+(i.freecase||0):i[w[e]]||0,"onlineCount"),onlineLabel=t(e=>`${e.toLocaleString("ru-RU")} ${e%10===1&&e%100!==11?"играет":"играют"}`,"onlineLabel");function v(){if(!(typeof document>"u"))for(const e of document.querySelectorAll("[data-online-game]")){const n=onlineCount(e.dataset.onlineGame),o=e.querySelector("[data-online-number]")||e,a=n>0?onlineLabel(n):"";o.textContent!==a&&(o.textContent=a),e.hidden=!(n>0),e.style.display=n>0?"":"none"}
  paintMiniPresence();
}t(v,"paint");

const miniPresenceNumber = new Intl.NumberFormat("ru-RU");
let miniPresenceObserver;

function fitMiniPresence(badge) {
  const header = badge.closest(".topbar");
  const actions = header?.querySelector("[data-topbar-actions]");
  if (!actions) return;

  header.removeAttribute("data-mini-compact-topup");
  if (badge.hidden || !matchMedia("(max-width: 767.98px)").matches) return;

  const rightEdge = header.getBoundingClientRect().right - parseFloat(getComputedStyle(header).paddingRight);
  if (actions.getBoundingClientRect().right > rightEdge + 0.5) {
    header.setAttribute("data-mini-compact-topup", "");
  }
}

function paintMiniPresence() {
  if (typeof document === "undefined") return;

  const badge = document.querySelector("[data-mini-presence]");
  const amount = badge?.querySelector("[data-mini-online-number]");
  if (!amount) return;

  const total = globalThis.RUBUP_TRAINING ? botOnline : Object.values(i).reduce((sum, count) => sum + count, 0);
  if (!total) {
    badge.hidden = true;
    fitMiniPresence(badge);
    return;
  }

  const text = miniPresenceNumber.format(total);
  if (amount.textContent !== text) amount.textContent = text;
  badge.setAttribute("aria-label", `Сейчас онлайн: ${text}`);
  badge.toggleAttribute("data-large", total >= 10000);
  badge.hidden = false;
  fitMiniPresence(badge);
}

export function mountMiniPresence() {
  const badge = document.querySelector("[data-mini-presence]");
  const header = badge?.closest(".topbar");
  if (header && typeof ResizeObserver === "function") {
    miniPresenceObserver?.disconnect();
    let frame;
    miniPresenceObserver = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitMiniPresence(badge));
    });
    miniPresenceObserver.observe(header);
    miniPresenceObserver.observe(badge.parentElement);
    miniPresenceObserver.observe(header.querySelector("[data-topbar-actions]"));
  }
  paintMiniPresence();
  return onlineReady();
}
function d(){if(!f())return Promise.resolve();if(r)return r;clearTimeout(c),c=0;const e=new AbortController;g=e;const n=setTimeout(()=>e.abort("timeout"),5e3);return r=(async()=>{try{const o=await fetch("/api/online",{method:"GET",credentials:"omit",cache:"no-store",headers:{Accept:"application/json"},signal:e.signal});if(o.status===503&&(o.headers.get("X-Rubup-Queue")==="1"||(await o.json().catch(()=>null))?.queue==="ADMIT1102"))return;if(!o.ok)throw Error("Presence unavailable");const a=await o.json();if(!a||typeof a!="object"||Array.isArray(a))throw Error("Invalid presence");const h=Object.create(null);for(const y of new Set(Object.values(w))){const m=a[y];h[y]=Number.isSafeInteger(m)&&m>=0?m:0}e.signal.aborted||(i=h,v())}catch{e.signal.reason!=="hidden"&&(i=Object.create(null),v())}finally{clearTimeout(n),r=null,g=null,f()&&(c=setTimeout(d,l?0:quietPoll(25e3)),l=!1)}})(),r}t(d,"refresh");function P(){f()?r?l=!0:d():(clearTimeout(c),c=0,l=!1,g?.abort("hidden"))}t(P,"visibility");export function onlineReady(){if(globalThis.RUBUP_TRAINING)return bindTraining();return b?r||Promise.resolve():(b=!0,typeof document<"u"&&document.addEventListener("visibilitychange",P),typeof window<"u"&&addEventListener("rubup:awake",()=>{f()&&!r&&d()}),d())}t(onlineReady,"onlineReady");

const gameNames={rocket:"Ракетка",arena:"Арена",upgrade:"Апгрейд",giftstorm:"Gift Storm",cases:"Кейсы","case-battle":"Кейс-батл",cow:"Коровка",reys:"Рейс",manor:"Особняк",mines:"Мины",blackjack:"Блэкджек",plinko:"Plinko",merge:"Gift Merge"};
let polling=false,lastSeen=0;
let botOnline=0, roster=[], heartbeat, sequence=0, actionTime=0, activityGame="", activityGift="";
const gameNow=()=>{
 const route=location.hash.match(/^#\/(?:game\/)?([a-z-]+)/)?.[1]||"";
 return ({case:"cases",refcase:"cases",freecase:"cases",hw:"cases",giftroad:"cow",giftmerge:"merge"})[route]||route;
};
export function playerFace(member){
  const face=document.createElement("span");
  face.className="live-avatar";
  face.setAttribute("aria-hidden","true");
  face.textContent=Array.from(member.name||"•")[0].toUpperCase();
  if(/^\/bapi\/avatar\/[a-f0-9]{36}$/.test(member.avatar)){
    const image=new Image();
    image.alt="";image.decoding="async";
    image.onerror=()=>image.remove();
    image.src=member.avatar;
    face.append(image);
  }
  return face;
}
const strips=new WeakMap();
let liveKit,feed=[];
const gameThumb=game=>new URL("../img/covers/"+(game==="cases"?"battle":game)+"-thumb.webp",import.meta.url).href;
async function paintStrip(root,rows){
 if(!rows.length){root.hidden=true;root.dataset.sig="";root.replaceChildren();strips.delete(root);return}
 const view=window.CurrencyView;
 const unit=[view?.unit(),view?.rate()];
 const signature=JSON.stringify([unit,rows]);
 if(root.dataset.sig===signature)return;
 root.dataset.sig=signature;
 const [kit,ui,market,standard]=await(liveKit??=Promise.all([
    import("./components/live-wins.js"),import("./ui.js"),import("./data/nft-market.js"),import("./data/std-gifts.js")
 ]));
 await kit.ensureLiveCss();
 if(!root.isConnected||root.dataset.sig!==signature)return;
 root.hidden=false;
 let state=strips.get(root);
 if(!state){
   root.classList.remove("bot-live");
   root.classList.add("lw","training-live");
   root.setAttribute("role","region");
   root.setAttribute("aria-label","LIVE · Недавние игры за 2 минуты");
   root.innerHTML='<div class="lw__head"><span class="lw__title"><span class="lw__dot"></span><span class="lw__live">LIVE</span></span></div><div class="lw__viewport"><ul class="lw__track list-reset" role="list"></ul></div>';
   state={track:root.querySelector("ul"),viewport:root.querySelector(".lw__viewport")};
   strips.set(root,state);
 }
 const {track,viewport}=state;
 const previous=new Map([...track.children].map(card=>[card.dataset.actor,card]));
 const atStart=viewport.scrollLeft<5;
 const anchor=atStart?null:[...track.children].find(card=>card.getBoundingClientRect().right>viewport.getBoundingClientRect().left);
 const oldLeft=anchor?.getBoundingClientRect().left;
 for(const [i,p] of rows.entries()){
   const key=p.key;
   const sig=JSON.stringify([p,p.payout>0||p.art?unit:null]);
   let card=previous.get(key);
   const fresh=!card;
   if(!card||card.dataset.row!==sig){
     const game=gameNames[p.game];
     const fallback=gameThumb(p.game);
     const gift=/^assets\/nft\/(?:models-sm\/[A-Za-z0-9]+|standard\/sm)\/[a-zA-Z0-9]+\.webp$/.test(p.art||"");
     const src=gift?new URL("../../"+p.art,import.meta.url).href:fallback;
     const who=p.me?"Вы":p.name;
     const win=p.payout>0;
     // Display the catalog price of a reported gift, never a client-supplied payout.
     const [model,collection]=gift?p.art.slice(0,-5).split("/").reverse():[];
     const item=gift&&collection==="sm"?standard.STD_BY_KEY[model]:null;
     const quote=gift&&!item?market.nftModel(collection,model):null;
     const value=item?.rub||quote?.priceRub;
     const sum=win?ui.moneyInline(p.payout):value?ui.moneyInline(value):game;
     const tpl=document.createElement("template");
     tpl.innerHTML=String(kit.liveCardHtml({
       href:p.me?"#/profile":"#/player/"+key,arts:[{src,game:!gift}],who,sum,
       cls:[p.me?"is-own":"",win?"has-prize":value?"has-price":"is-playing"].join(" "),
       tier:win?3:gift?2:1,label:who+" · "+game+(win?" · Выигрыш":value?" · Цена подарка":""),
       title:value?(item?.name||quote?.name)+" · "+(quote?.live?.archive?"Архив":"Цена подарка"):game
     }));
     const next=tpl.content.firstElementChild;
     next.dataset.actor=key;next.dataset.row=sig;
     next.querySelector(".lw-card__ava").replaceChildren(playerFace(p));
     const art=next.querySelector(".lw-card__art img");
     if(i<3)art.loading="eager";
     if(gift){
       art.style.backgroundImage=`url("${fallback}")`;
       art.style.backgroundSize="cover";art.style.borderRadius="10px";
       art.addEventListener("load",()=>{art.style.backgroundImage="";},{once:true});
     }
     if(gift)art.addEventListener("error",()=>{art.src=fallback},{once:true});
     if(card)card.replaceWith(next);
     card=next;
   }
   previous.delete(key);
   if(track.children[i]!==card)track.insertBefore(card,track.children[i]||null);
   if(fresh&&atStart&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
     card.animate?.([{transform:"translateX(-9px)",opacity:0},{transform:"none",opacity:1}],{duration:260,easing:"ease-out"});
   }
 }
 for(const stale of previous.values())stale.remove();
 if(atStart)viewport.scrollLeft=0;
 else if(anchor?.isConnected)viewport.scrollLeft+=anchor.getBoundingClientRect().left-oldLeft;
}
function publishUpgradeFeed(){
 const frame=document.querySelector("iframe[data-gp-game]");
 if(!frame||gameNow()!=="upgrade")return;
 try{
   const child=frame.contentWindow;
   if(child.location.origin===location.origin)child.dispatchEvent(new child.Event("training:feed"));
 }catch{}
}
function showRoster(){
 const game=gameNow();
 for(const root of document.querySelectorAll("[data-bot-live]")){
   if(!root.hasAttribute("data-local")){
     const list=feed.filter(p=>gameNames[p.game]&&/^[0-9a-f]{24}$/.test(p.key)).slice(0,24);
     paintStrip(root,list).catch(()=>{root.dataset.sig="";root.hidden=true});
     continue;
   }
   const list=roster.filter(p=>p.game===game).slice(0,16);
   const sig=JSON.stringify(list);
   if(root.dataset.sig===sig)continue;
   root.dataset.sig=sig;root.hidden=!list.length;
   root.replaceChildren();
   if(!list.length)continue;
   const label=document.createElement("strong");
   label.textContent="LIVE";root.append(label);
   for(const p of list){
     const link=document.createElement("a");
     link.href=p.me?"#/profile":"#/player/"+p.key;
     link.textContent=p.me?"Вы":p.name;
     link.prepend(playerFace(p));root.append(link);
   }
 }
}
export const activePlayer=id=>feed.find(p=>p.key===id)||roster.find(p=>p.key===id);
async function pulse(hidden=false) {
  polling=true;
  const seq=++sequence, game=gameNow(), initData=window.Telegram?.WebApp?.initData;
  const action=!!actionTime && activityGame===game && Date.now()-actionTime<8000;
  const gift=action?activityGift:undefined;
  if(action){actionTime=0;activityGift=""}
  try{
    if(!initData)throw Error();
    const res=await fetch("/bapi/presence",{method:"POST",keepalive:hidden,cache:"no-store",headers:{"content-type":"application/json"},body:JSON.stringify({initData,game,hidden,action,gift}),signal:AbortSignal.timeout(4500)});
    if(!res.ok)throw Error();
    const a=await res.json();if(seq!==sequence)return;
    if(a.avatar&&a.avatar!==globalThis.trainingPhoto&&/^\/bapi\/avatar\/[a-f0-9]{36}$/.test(a.avatar)){
      globalThis.trainingPhoto=a.avatar;
      for(const face of document.querySelectorAll(".topbar__avatar .avatar,.p-avatar .avatar,.pmenu__head .avatar")){
        const img=new Image();img.alt="";img.src=a.avatar;face.replaceChildren(img);
      }
    }
    lastSeen=Date.now();botOnline=a.online;roster=a.players||[];feed=a.feed||roster;
    i=Object.create(null);
    for(const [game,n] of Object.entries(a.counts)) if(w[game]) i[w[game]]=n;
  }catch{
    if(seq!==sequence)return;
    if(Date.now()-lastSeen<6500)return;
    botOnline=0;roster=[];feed=[];i=Object.create(null)
  }finally{if(seq===sequence)polling=false}
  v();showRoster();publishUpgradeFeed();
}
function activity(gift){
  if(document.hidden||!gameNames[gameNow()])return;
  if(activityGame!==gameNow())activityGift="";
  if(typeof gift==="string")activityGift=gift;
  actionTime=Date.now();activityGame=gameNow();
  clearTimeout(heartbeat);heartbeat=setTimeout(()=>pulse(document.hidden),220);
}
function bindTraining(){
  if(b)return;
  b=true;
  window.trainingUpgradePlays=()=>feed.filter(p=>p.game==="upgrade"&&p.art&&/^[a-f0-9]{24}$/.test(p.key))
    .map(({key,name,me,at,art,avatar})=>({key,name,me,at,art,avatar}));
  window.addEventListener("message",e=>{
    if(e.origin!==location.origin||e.source!==document.querySelector("iframe[data-gp-game]")?.contentWindow)return;
    if(e.data?.type==="training:round")activity(e.data.gift);
  });
  window.addEventListener("training:round",event=>activity(event.detail?.gift));
  window.addEventListener("currencychange",showRoster);
  window.addEventListener("hashchange",()=>{showRoster();pulse(document.hidden)});
  document.addEventListener("visibilitychange",()=>pulse(document.hidden));
  window.addEventListener("pagehide",()=>pulse(true));
  window.addEventListener("pageshow",()=>pulse(document.hidden));
  new MutationObserver(entries=>{
    if(entries.some(e=>[...e.addedNodes].some(n=>n.nodeType===1&&(n.matches("[data-bot-live], [data-online-game]")||n.querySelector("[data-bot-live],[data-online-game]"))))) {v();showRoster();}
  }).observe(document.body,{childList:true,subtree:true});
  setInterval(()=>{if(!document.hidden&&!polling)pulse()},2000);
  return pulse(document.hidden);
}
window.addEventListener("storage",event=>{
 if (!globalThis.RUBUP_TRAINING || event.key!=="rubup-demo-wallet" || !event.url.startsWith(location.origin+"/rub/games/"+gameNow()+"/")) return;
 try {
   const amount=s=>{const val=JSON.parse(s);return Number(val?.rub??val?.balance??val)};
   if(amount(event.newValue)<amount(event.oldValue)) activity();
 } catch {}
});
