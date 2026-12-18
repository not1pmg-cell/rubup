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
let botOnline=0, roster=[], heartbeat, sequence=0, actionTime=0, activityGame="";
const gameNow=()=>location.hash.match(/^#\/(?:game\/)?([a-z-]+)/)?.[1]||"";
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
function showRoster(){
  const game=gameNow();
  for(const root of document.querySelectorAll("[data-bot-live]")){
    const local=root.hasAttribute("data-local");
    const list=roster.filter(row=>!local||row.game===game).slice(0,16);
    const sig=JSON.stringify(list.map(p=>[p.key,p.game,p.me,p.avatar,p.name]));
    if(root.dataset.sig===sig)continue;
    root.dataset.sig=sig;
    root.hidden=!list.length;
    root.replaceChildren();
    if(!list.length)continue;
    const label=document.createElement("strong");
    label.textContent="LIVE";root.append(label);
    for(const p of list){
      const el=document.createElement("a");
      el.href=p.me?"#/profile":"#/player/"+p.key;
      el.textContent=(p.me?"Вы":p.name)+" · "+gameNames[p.game];
      el.prepend(playerFace(p));
      el.title="Недавняя активность в игре";
      root.append(el);
    }
  }
}
export const activePlayer = id=>roster.find(p=>p.key===id);
async function pulse(hidden=false) {
  polling=true;
  const seq=++sequence, game=gameNow(), initData=window.Telegram?.WebApp?.initData;
  const action=!!actionTime && activityGame===game && Date.now()-actionTime<8000;
  if(action)actionTime=0;
  try{
    if(!initData)throw Error();
    const res=await fetch("/bapi/presence",{method:"POST",keepalive:hidden,cache:"no-store",headers:{"content-type":"application/json"},body:JSON.stringify({initData,game,hidden,action}),signal:AbortSignal.timeout(4500)});
    if(!res.ok)throw Error();
    const a=await res.json();if(seq!==sequence)return;
    lastSeen=Date.now();botOnline=a.online;roster=a.players;
    i=Object.create(null);
    for(const [game,n] of Object.entries(a.counts)) if(w[game]) i[w[game]]=n;
  }catch{
    if(seq!==sequence)return;
    if(Date.now()-lastSeen<6500)return;
    botOnline=0;roster=[];i=Object.create(null)
  }finally{if(seq===sequence)polling=false}
  v();showRoster();
}
function activity(){
  if(document.hidden||!gameNames[gameNow()])return;
  actionTime=Date.now();activityGame=gameNow();
  clearTimeout(heartbeat);heartbeat=setTimeout(()=>pulse(document.hidden),220);
}
function bindTraining(){
  if(b)return;
  b=true;
  window.addEventListener("message",e=>{
    if(e.origin!==location.origin||e.source!==document.querySelector("iframe[data-gp-game]")?.contentWindow)return;
    if(e.data?.type==="training:round")activity();
  });
  window.addEventListener("training:round",activity);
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
