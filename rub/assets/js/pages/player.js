import {activePlayer,playerFace} from "../online.js";
var ps=Object.defineProperty;var o=(s,a)=>ps(s,"name",{value:a,configurable:!0});import*as p from"../ui.js";import{emptyState as W,isEmptyPhone as Y}from"../components/empty-art.js";import*as r from"../format.js";import{isReal as D,siteServer as us}from"../api.js";import{tournamentsSoon as ds}from"../data/tournaments-soon.js";import{vipMedal as P,VIP as S}from"../vip-medal.js";import{loadPlayer as ms,giftLook as K,parsePlayerId as $s}from"../data/players.js";const{html:n,raw:Z,icon:f,cx:h,qs:J,on:M}=p,R=" ",bs=(globalThis.rubupH||String)(new URL("../../css/pages/player.css",import.meta.url).href);if(!globalThis.__rubupCssMark){globalThis.__rubupCssMark=!0;const s=o(a=>l=>{const t=l.target;t&&t.tagName==="LINK"&&(t.__cssDead=a,t.__cssBusy=0)},"mark");addEventListener("error",s(!0),!0),addEventListener("load",s(!1),!0)}const L=o(s=>{try{if(s.sheet&&s.sheet.cssRules.length)return"ok"}catch{}return s.__cssBusy&&Date.now()-s.__cssBusy<1e4?"wait":s.__cssDead||s.sheet?"dead":"wait"},"cssState"),Q=o(s=>{try{const a=new URL(s,document.baseURI);return a.searchParams.set("r",Date.now().toString(36)),a.href}catch{return s}},"withR");function X(s,a){const l=s.filter(i=>L(i)==="dead"),t=l.filter(i=>i.hasAttribute("data-href")).pop();l.forEach(i=>{i!==t&&i.remove()});const e=s.find(i=>L(i)==="wait");return e||(t?(t.__cssBusy=Date.now(),t.__cssDead=!1,t.href=Q(t.getAttribute("data-href")),t):a())}o(X,"cssPick");function hs(){const s=bs,a=o(c=>{const d=document.createElement("link");return d.rel="stylesheet",d.href=c,d.dataset.pageCss="player",document.head.appendChild(d),d},"mk"),l='link[data-page-css="player"]',t=[...document.querySelectorAll(l)];if(t.some(c=>L(c)==="ok"))return Promise.resolve();const e=t.some(c=>L(c)==="wait"),i=X(t,()=>a(s));return e&&i._ready||(i._ready=new Promise(c=>{i.addEventListener("load",c,{once:!0}),i.addEventListener("error",()=>{c(),setTimeout(()=>{const d=[...document.querySelectorAll(l)];d.some(b=>L(b)!=="dead")||X(d,()=>a(Q(s)))},1500)},{once:!0}),setTimeout(c,2e3)})),i._ready}o(hs,"ensureCss");let $=null;export async function render(s,a){
  if(globalThis.RUBUP_TRAINING){
    const member=activePlayer(a.params.id);
    if(member?.me||a.params.id==="me"){a.navigate("/profile",{replace:true});return}
    const game=member?.game;
    const name=a.state.games.find(g=>g.id===game)?.name||"Кейсы";
    const go=game==="cases"||game==="case-battle"?"#/cases":"#/game/"+game;
    p.render(s,n`<section class="training-player">
      <h1 id="page-title">${member?.name||"Игрок не в сети"}</h1>
      ${member?n`<span class="training-player__caption">Недавняя активность</span>
      <a class="training-player__game" href="${go}"><img alt="" width="54" height="54" src="${"assets/img/covers/"+(game==="cases"?"battle":game)+"-thumb.webp"}">
      <strong>${name}</strong><span aria-hidden="true">›</span></a>`:""}
      <a class="training-player__back" href="#/">К играм</a></section>`);
    if(member)s.querySelector(".training-player")?.prepend(playerFace(member));
    return
  }
const l=$s(a.params.id);if(l.me){a.navigate("/profile",{replace:!0});return}await hs();const t=D()&&_s.exec(String(a.params.id||""));if(t)return gs(s,a,t[1]);if(D()){$=null,a.setTitle("Игрок не найден"),p.render(s,n`<div class="pl">${x()}${p.empty({icon:"search",title:"Игрок не найден",text:"Профили других игроков на сайте пока не открыты.",actions:p.btn({label:"К играм",href:"#/"})})}</div>`);return}p.render(s,es(l));let e;try{e=await ms(a.params.id)}catch(u){console.error(u),p.render(s,n`<div class="pl">${x()}${p.empty({icon:"info",title:"Не удалось открыть профиль",text:"Попробуйте ещё раз."})}</div>`);return}const i=new Set,c=o((u,m)=>{u&&!i.has(u)&&i.add(u),m&&u&&d.set(u,m)},"addKey"),d=new Map;[...e.history,...e.bests,...e.drops].forEach(u=>{c(u.bk),c(u.wk,{name:u.wn,img:u.wi}),c(u.key,{name:u.wn,img:u.wi})});const b=new Map;await Promise.all([...i].map(async u=>{const m=await K(u,d.get(u)||{}).catch(()=>null);m&&b.set(u,m)}));const v=["history","best","drops"].includes(a.query?.tab)?a.query.tab:e.hitIn==="best"?"best":"history";$={p:e,tab:v,looks:b,histN:q},a.setTitle(`${e.name} — ${e.bot?"бот кейс-батла":"профиль игрока"}`),ts(s)}o(render,"render");const _s=/^p:(\d{1,12}-[0-9a-f]{12})$/;async function gs(s,a,l){$={real:!0,p:{from:!0}},p.render(s,es({name:"",av:1,lvl:null}));let t=null;try{t=await us("GET","/player/"+encodeURIComponent(l),null,{timeout:8e3})}catch(b){b?.status!==404&&console.error(b),a.setTitle(b?.status===404?"Игрок не найден":"Не удалось открыть профиль"),p.render(s,n`<div class="pl">${x()}${b?.status===404?p.empty({icon:"search",title:"Игрок не найден",text:"Профиль закрыт или ссылка устарела."}):p.empty({icon:"info",title:"Не удалось открыть профиль",text:"Попробуйте ещё раз."})}</div>`);return}if(!t||typeof t!="object")return;const e=await Promise.resolve(a.api?.games?.()).catch(()=>null),i=new Map((Array.isArray(e)?e:[]).map(b=>[b.id,b])),c=Array.isArray(t.big)?t.big:[],d=new Map;await Promise.all([...new Set(c.map(b=>b.gift).filter(Boolean))].map(async b=>{const v=await K(b).catch(()=>null);v&&d.set(b,v)})),a.setTitle(`${t.name||"Игрок"} — профиль игрока`),p.render(s,vs(t,i,c,d))}o(gs,"renderReal");function vs(s,a,l,t){const e=S[s.level]?s.level:"novice",i=S[e],c=String(s.name||"Игрок"),d=typeof s.photo=="string"&&/^https:\/\//.test(s.photo)?s.photo:"",b=d?n`<span class="pl-real-photo"><img src="${d}" alt="" width="72" height="72" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false"></span>`:p.avatar({name:c,av:Number(s.av)||1,size:"xl",round:!0}),v=o(m=>{const I=m.game?a.get(m.game):null,B=m.gift?t.get(m.gift):null,cs=m.battle?F:I?.cover?.thumb||I?.cover?.full||I?.thumb||"",j=B?.img||cs,U=B?.name||I?.name||(m.battle?"Кейс-батл":m.case?"Кейс":"Выигрыш"),V=m.battle?"Кейс-батл":m.case?"Кейс":I?.name||"",G=m.battle?`#/case-battle/${encodeURIComponent(m.battle)}`:m.case?`#/cases/${encodeURIComponent(m.case)}`:m.game?`#/game/${encodeURIComponent(m.game)}`:"",O=n`<span class="pl-real__art" aria-hidden="true">${j?n`<img src="${j}" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false">`:p.icon(m.case?"case":"gift",{size:22})}</span>
      <span class="pl-real__t"><b>${U}</b><span>${[V!==U?V:"",r.ago(m.at)].filter(Boolean).join(" · ")}</span></span>
      <b class="pl-real__v">${g(Number(m.win)||0)}</b>`;return n`<li>${G?n`<a class="pl-real__row" href="${G}">${O}</a>`:n`<div class="pl-real__row">${O}</div>`}</li>`},"row"),u=s.stats&&typeof s.stats=="object"?s.stats:null;return n`<div class="pl pl--real">${x()}
    <section class="${h("pl-hero",u?"pl-hero--real":"",(!u||!u.best)&&"pl-hero--nobest")}" aria-labelledby="page-title" style="${`--lvl:var(--lvl-${e})`}">
      <div class="pl-hero__head"><div class="pl-id">
        <span class="pl-ava">${b}<span class="pl-ava__lvl">${P(e,30,{label:!1,shine:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${c}">${c}</h1>
          <div class="pl-id__row"><a class="pl-lvl" href="#/vip" aria-label="${`Уровень VIP ${i.name}. Открыть VIP-клуб`}">${i.name}</a></div>
          ${s.since?n`<span class="pl-meta">на RubUP с ${r.date(s.since,!0)}</span>`:""}
        </div>
      </div></div>
      ${u?n`<div class="pl-kpis">${ws(u.best,a)}${ks(u)}</div>`:""}
    </section>
    ${u?Ss(u,a):""}
    <section class="pl-box pl-real" aria-labelledby="pl-real-h">
      <h2 class="pl-real__h" id="pl-real-h">Крупные выигрыши за 30 дней</h2>
      ${l.length?n`<ul class="pl-real__list list-reset">${l.map(v)}</ul>`:n`<p class="pl-real__none">Крупных выигрышей за последние 30 дней пока нет.</p>`}
    </section>
  </div>`}o(vs,"realHtml");const fs={case:"cases",battle:"case-battle"},ys={roulette:"Рулетка",gstorm:"Шторм",ghunt:"Подарколовы"};function ss(s,a){const l=fs[s]||s,t=a.get(l),e=E(l);return{...e,name:ys[s]||t?.name||e.name,thumb:t?.cover?.thumb||t?.cover?.full||t?.thumb||e.thumb}}o(ss,"realGame");function ws(s,a){if(!s||!(Number(s.win)>0))return"";const l=ss(s.game,a),t=Date.parse(s.at||"")/1e3,e=n`<span class="${h("pl-best__art","pl-best__art--game",l.pic&&"pl-best__art--pic")}" style="${`--gc:${l.color||"var(--s2)"}`}">${l.thumb?n`<img src="${l.thumb}" alt="" width="96" height="96" decoding="async" draggable="false">`:f(l.icon||"games",{size:30,mono:!0,sw:2})}</span>`;return n`<div class="pl-kpi pl-kpi--best tone-best" role="group" aria-label="Лучший выигрыш">
    ${e}
    <div class="pl-best__t">
      <span class="pl-kpi__l">${T("trophy",18)}Лучший выигрыш</span>
      <b class="pl-kpi__v">${w(Number(s.win))}</b>
      <span class="pl-best__s">${Number(s.x)>0?n`<span class="${h("pl-x","is-win",Number(s.x)>=10&&"is-big")}">${C(s.x)}</span>`:""}<span class="pl-best__what">${l.name}</span></span>
      ${Number.isFinite(t)?n`<span class="pl-best__src">${H(t)}</span>`:""}
    </div>
  </div>`}o(ws,"realBestHtml");function ks(s){return n`<div class="pl-kpi pl-kpi--turn tone-turn"><span class="pl-kpi__l">${T("chart",18)}Оборот</span><b class="pl-kpi__v">${w(Number(s.turnover)||0)}</b><span class="pl-kpi__s">за 30 дней</span></div>`}o(ks,"realTurnHtml");function Ss(s,a){const l=s.fav?ss(s.fav.game,a):null;return n`<section class="pl-stats pl-stats--real" aria-label="Статистика игрока за 30 дней">
    ${_({art:l?.thumb?N(l.thumb):null,ic:"games",tone:"turn",cls:"pl-st--fav pl-st--name",label:"Любимая игра",value:l?l.name:"—",sub:l?`${r.num(s.fav.pct)}${R}% ставок`:"за 30 дней игр нет"})}
    ${_({ic:"games",tone:"turn",label:"Игр сыграно",value:r.num(Number(s.games)||0),sub:"за 30 дней"})}
    ${_({ic:"trophy",tone:"best",label:"Выигрышей",value:r.num(Number(s.wins)||0),sub:"за 30 дней"})}
  </section>`}o(Ss,"realStatsHtml");export function mount(s,a){if(globalThis.RUBUP_TRAINING)return ()=>{};const l=[];l.push(M(s,"click","[data-pl-drops-more]",(c,d)=>{$&&($.dropsAll=!0,J(".pl-drops",s)?.classList.add("is-all"),d.closest(".pl-more")?.remove())})),l.push(M(s,"click","[data-pl-more]",()=>{if(!$)return;$.histN=$.p.history.length;const c=document.getElementById("pl-tabs-panel-history");c&&(p.render(c,is($.p)),J(".pl-ht tbody tr:nth-child("+(q+1)+") a",c)?.focus({preventScroll:!0}))})),l.push(p.bindTabs(s,c=>{$&&($.tab=c)}));let t=0;const e=o(()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>ls(s))},"refit"),i=typeof ResizeObserver=="function"?new ResizeObserver(e):null;return i?.observe(s),document.fonts?.ready?.then(e).catch(()=>{}),document.fonts?.addEventListener?.("loadingdone",e),l.push(()=>{i?.disconnect(),cancelAnimationFrame(t),document.fonts?.removeEventListener?.("loadingdone",e)}),l.push(M(s,"click","[data-pl-back]",c=>{c.preventDefault(),$?.p?.from&&history.length>1?history.back():a.navigate("/")})),()=>l.forEach(c=>c())}o(mount,"mount");export function onCurrency(s){if(!$)return;const a=scrollY;ts(s),window.scrollTo(0,a)}o(onCurrency,"onCurrency");const g=o((s,a)=>p.moneyInline(s,a),"M"),zs="assets/img/nav0930/cases-128.webp",F="assets/img/covers/case-battle-thumb.webp",z={cases:"assets/img/nav0930/cases-128.webp",gifts:"assets/img/ui-icons0927/gift-bear-31ab9eec0152.webp",rake:"assets/img/icons0930/rakeback-128.webp",cash:"assets/img/icons0930/cashback-128.webp",trophy:"assets/img/nav-status0928/trophy-94d7c11e2648-128.webp",stats:"assets/img/profile0929/profile-statistics-128.webp"},A=o(s=>n`<img class="pl-3d" src="${s}" alt="" width="64" height="64" loading="lazy" decoding="async" draggable="false">`,"art3d"),N=o(s=>n`<img src="${s}" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false">`,"coverArt"),E=o(s=>{if(s==="cases")return{id:s,name:"Кейсы",icon:"nav-cases",thumb:zs,pic:!0,href:"#/cases"};if(s==="case-battle")return{id:s,name:"Кейс-батл",icon:"swords",thumb:F,href:"#/case-battle"};const a=p.gameById(s);return{id:s,name:a?.name||s,thumb:a?.cover?.thumb||a?.cover?.full||"",color:a?.color,href:`#/game/${s}`}},"gameOf"),As=[0,100,1e3,3e3,6e3,1e4],y=o(s=>{let a=0;return As.forEach((l,t)=>{s>=l&&(a=t)}),a},"tierOf"),C=o(s=>`×${r.num(Number(s)||0,2)}`,"xTxt"),Es=o(s=>Date.now()/1e3-s>=48*3600?H(s):r.ago(s).replace("только что","сейчас").replace(/\s*назад$/,""),"agoShort");function Rs(s){const a=Date.now()/1e3;return a-s<3600?r.ago(s):r.date(s)===r.date(a)?r.time(s):r.date(s)===r.date(a-86400)?`вчера, ${r.time(s)}`:r.dateTime(s)}o(Rs,"when");const H=o(s=>new Date(s*1e3).getFullYear()===new Date().getFullYear()?r.date(s):r.date(s,!0),"dateShort");function Ts(s){const a=Date.now()/1e3;return a-s<45?"сейчас":a-s<3600?`${Math.max(1,Math.round((a-s)/60))}${R}мин`:r.date(s)===r.date(a)?r.time(s):r.date(s)===r.date(a-86400)?"вчера":as(s)}o(Ts,"whenShort");const xs=new Intl.DateTimeFormat("ru-RU",{day:"2-digit",month:"2-digit",year:"2-digit",timeZone:"Europe/Moscow"}),as=o(s=>new Date(s*1e3).getFullYear()===new Date().getFullYear()?r.date(s):xs.format(new Date(s*1e3)),"dateTiny"),w=o(s=>n`<span class="pl-v-full">${g(s,{reward:!0})}</span><span class="pl-v-short">${g(s,{compact:!0})}</span>`,"big"),T=o((s,a=20)=>n`<span class="pl-ic" aria-hidden="true">${f(s,{size:a,mono:!0,sw:2})}</span>`,"ic");function x(s){return n`<div class="pl-top">
    <button type="button" class="pl-back" data-pl-back>${f("chevron-left",{size:18,sw:2.2})}<span>Назад</span></button>
    <span class="pl-top__eyebrow">${s?"Бот кейс-батла":"Профиль игрока"}</span>
    ${D()?"":p.exampleMark("пример")}
  </div>`}o(x,"topHtml");function es(s){const a=S[s.lvl]?s.lvl:"novice";return n`<div class="pl" aria-busy="true">${x()}
    <section class="pl-hero pl-hero--skel" style="${`--lvl:var(--lvl-${a})`}">
      <div class="pl-hero__head"><div class="pl-id">
        <span class="pl-ava">${p.avatar({name:s.name,av:s.av,size:"xl",round:!0})}</span>
        <div class="pl-id__t"><h1 class="pl-name" id="page-title" tabindex="-1" title="${r.mask(s.name)}">${r.mask(s.name)}</h1><span class="skel skel--text" style="width:140px"></span></div>
      </div></div>
      <div class="pl-kpis">${Array.from({length:3},()=>n`<span class="skel pl-kpi-skel"></span>`)}</div>
    </section>
    <div class="pl-stats">${Array.from({length:6},()=>n`<span class="skel pl-st-skel"></span>`)}</div>
  </div>`}o(es,"skeletonHtml");function ts(s){const a=$.p,l=[{id:"history",label:a.bot?"История батлов":"История игр"},{id:"best",label:a.bot?"Лучшие батлы":"Лучшие игры"},{id:"drops",label:"Дропы",count:r.num(a.dropsTotal)}],t="pl-tabs",e=!!(a.hit?.tg&&a.hitIn);p.render(s,n`<div class="${h("pl",a.bot&&"pl--bot",e&&"pl--tour")}">
    ${x(a.bot)}
    ${innerWidth<1024&&a.hit?.g?p.btn({label:`Играть в «${E(a.hit.g).name}»`,href:E(a.hit.g).href,size:"lg",block:!0,attrs:{"data-feed-play":a.hit.g}}):""}
    ${Is(a)}
    ${a.bot?Ns(a):Cs(a)}
    <section class="pl-box" aria-label="Игры и дропы">
      <div class="pl-box__head">${p.seg({id:t,items:l,active:$.tab,label:a.bot?"Батлы и дропы бота":"Игры и дропы игрока"})}</div>
      ${p.tabPanel({id:t,tab:"history",active:$.tab==="history",content:is(a)})}
      ${p.tabPanel({id:t,tab:"best",active:$.tab==="best",content:rs(a.bests,{caption:`${a.bot?"Лучшие батлы":"Лучшие игры"} ${a.name}`,best:!0})})}
      ${p.tabPanel({id:t,tab:"drops",active:$.tab==="drops",content:Fs(a)})}
    </section>
  </div>`),ls(s)}o(ts,"paint");const k=o(s=>{if(s.scrollWidth>s.clientWidth)return!0;const a=[...s.querySelectorAll(".sr-only")];a.forEach(e=>{e.style.display="none"});const l=document.createRange();l.selectNodeContents(s);const t=l.getBoundingClientRect().width;return a.forEach(e=>{e.style.display=""}),t>s.getBoundingClientRect().width+.01},"over");function ls(s){s.querySelectorAll(".pl-st__v, .pl-kpi__v").forEach(e=>{if(e.closest(".pl-st--name")||(e.classList.remove("is-short"),e.style.fontSize="",!k(e)))return;let i=parseFloat(getComputedStyle(e).fontSize)||16;if(e.classList.contains("pl-kpi__v")&&e.querySelector(".pl-v-full")){const c=i,d=c*.9;for(;k(e)&&i>d;)i-=.5,e.style.fontSize=`${i}px`;if(!k(e))return;e.style.fontSize="",i=c}if(!(e.querySelector(".pl-v-full")&&(e.classList.add("is-short"),!k(e))))for(;k(e)&&i>12;)i-=.5,e.style.fontSize=`${i}px`});const a=[...s.querySelectorAll(".pl-kpi:not(.pl-kpi--best) .pl-kpi__v")],l=a.map(e=>parseFloat(getComputedStyle(e).fontSize)||0),t=Math.min(...l);a.length>1&&t>0&&l.some(e=>e>t)&&a.forEach(e=>{e.style.fontSize=`${t}px`}),s.querySelectorAll(".pl-st--name .pl-st__v").forEach(e=>{if(e.classList.remove("is-wrap"),e.style.fontSize="",k(e)){e.classList.add("is-wrap");let i=parseFloat(getComputedStyle(e).fontSize)||16;for(;k(e)&&i>12;)i-=.5,e.style.fontSize=`${i}px`}}),s.querySelectorAll(".pl-st__l, .pl-st__s").forEach(e=>{e.classList.remove("is-wrap"),k(e)&&e.classList.add("is-wrap")})}o(ls,"fitStats");function Is(s){if(s.bot)return Ps(s);const a=S[s.lvl]?s.lvl:"novice",l=S[a],t=s.online?"в игре сейчас":`в игре ${r.ago(s.lastSeen)}`;return n`<section class="${h("pl-hero",!s.best&&"pl-hero--nobest")}" aria-labelledby="page-title" style="${`--lvl:var(--lvl-${a})`}">
    <div class="pl-hero__head">
      <div class="pl-id">
        <span class="pl-ava">${p.avatar({name:s.name,av:s.av,size:"xl",round:!0})}
          <span class="pl-ava__lvl">${P(a,30,{label:!1,shine:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${r.mask(s.name)}">${r.mask(s.name)}</h1>
          <div class="pl-id__row">
            <a class="pl-lvl" href="#/vip" aria-label="${`Уровень VIP ${l.name}. Открыть VIP-клуб`}">${l.name}</a>
            <span class="${h("pl-seen",s.online&&"is-on")}"><i aria-hidden="true"></i><span>${t}</span></span>
          </div>
          <span class="pl-meta">на RubUP с ${r.date(s.joined,!0)}</span>
        </div>
      </div>
      ${Ls(s)}
    </div>
    <div class="${h("pl-kpis",!s.best&&"pl-kpis--two")}">
      ${ns(s.best)}
      <div class="pl-kpi pl-kpi--turn tone-turn">
        <span class="pl-kpi__l">${T("chart",18)}Оборот</span>
        <b class="pl-kpi__v">${w(s.turnover)}</b>
        <span class="pl-kpi__s">${r.count(s.rounds,["раунд","раунда","раундов"])}</span>
      </div>
      <div class="pl-kpi pl-kpi--out tone-out">
        <span class="pl-kpi__l">${T("withdraw",18)}Выведено</span>
        <b class="pl-kpi__v">${s.out.n?w(s.out.rub):"—"}</b>
        <span class="pl-kpi__s">${s.out.n?r.count(s.out.n,["вывод","вывода","выводов"]):"выводов пока нет"}</span>
      </div>
    </div>
  </section>`}o(Is,"heroHtml");function Ps(s){return n`<section class="pl-hero pl-hero--bot" aria-labelledby="page-title">
    <div class="pl-hero__head">
      <div class="pl-id">
        <span class="pl-ava">${p.avatar({name:s.name,av:s.av,size:"xl",round:!0})}
          <span class="pl-ava__bot" aria-hidden="true">${f("bot",{size:18,sw:2,mono:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${r.mask(s.name)}">${r.mask(s.name)}</h1>
          <div class="pl-id__row">
            <span class="pl-lvl pl-lvl--bot">Бот</span>
            <span class="pl-seen is-on"><i aria-hidden="true"></i><span>в батлах сейчас</span></span>
          </div>
          <span class="pl-meta">занимает свободные места в кейс-батлах</span>
        </div>
      </div>
    </div>
    ${s.best?n`<div class="pl-kpis pl-kpis--one">${ns(s.best)}</div>`:""}
  </section>`}o(Ps,"botHeroHtml");function Ls(s){const a=s.next,l=s.level?.from||0,t=a?Math.max(.03,Math.min(1,(s.turnover-l)/(a.from-l))):1,e=S[s.lvl]?s.lvl:"novice",i=a&&S[a.key]?a.key:e;return n`<a class="pl-vip" href="#/vip" style="${`--lvl-next:var(--lvl-${i})`}" aria-label="${a?`До уровня ${a.name} — ${r.readable(p.money(a.from-s.turnover))} оборота. Открыть VIP-клуб`:"Максимальный уровень VIP. Открыть VIP-клуб"}">
    <span class="pl-vip__row"><span class="pl-vip__l">${a?n`до <span class="pl-vip__lm">${P(a.key,18,{label:!1})}</span><b>${a.name}</b>`:"Максимальный уровень"}</span>
      ${a?n`<span class="pl-vip__left">ещё <b>${g(Math.max(0,a.from-s.turnover),{compact:!0})}</b></span>`:""}${f("chevron-right",{size:16,sw:2})}</span>
    <span class="pl-vip__track" aria-hidden="true"><span class="pl-vip__m">${P(e,28,{label:!1})}</span><span class="pl-vip__bar"><span style="${`width:${(t*100).toFixed(1)}%`}"></span></span>${a?n`<span class="pl-vip__m">${P(i,28,{label:!1})}</span>`:""}</span>
    <span class="pl-vip__sub">рейкбек ${r.num(s.level?.rakeback||0)}${R}% · кэшбек ${r.num(s.level?.cashback||0,1,0)}${R}%</span>
  </a>`}o(Ls,"vipHtml");function ns(s){if(!s)return"";const a=s.wk?$.looks.get(s.wk):null,l=E(s.g),t=s.k==="case"||s.k==="battle"?`${s.k==="battle"?"Кейс-батл":"Кейс"}${s.c?` «${s.c}»`:""}`:l.name,e=s.k==="battle"&&s.n>1?s.n-1:0,i=a&&e?`${a.name} и ещё ${r.count(e,["подарок","подарка","подарков"])}`:"",c=a?n`<span class="${h("pl-best__art",`t${y(s.w)}`,`rar-spot is-r${y(s.w)}`)}"><img src="${a.img}" alt="" width="96" height="96" decoding="async" draggable="false"></span>`:n`<span class="${h("pl-best__art","pl-best__art--game",l.pic&&"pl-best__art--pic")}" style="${`--gc:${l.color||"var(--s2)"}`}">${l.thumb?n`<img src="${l.thumb}" alt="" width="96" height="96" decoding="async" draggable="false">`:f(l.icon||"games",{size:30,mono:!0,sw:2})}</span>`;return n`<div class="pl-kpi pl-kpi--best tone-best" role="group" aria-label="Лучший выигрыш">
    ${c}
    <div class="pl-best__t">
      <span class="pl-kpi__l">${T("trophy",18)}Лучший выигрыш</span>
      <b class="pl-kpi__v">${w(s.w)}</b>
      <span class="pl-best__s"><span class="${h("pl-x","is-win",Number(s.x)>=10&&"is-big")}">${C(s.x)}</span>${a&&e?n`<span class="pl-best__what" title="${i}"><span aria-hidden="true">${a.name} +${e}</span><span class="sr-only">${i}</span></span>`:n`<span class="pl-best__what">${a?a.name:t}</span>`}</span>
      <span class="pl-best__src">${a?`${t} · `:""}${H(s.t)}</span>
    </div>
  </div>`}o(ns,"bestHtml");const _=o(({ic:s,art:a,obj:l,tone:t,label:e,value:i,sub:c,cls:d})=>n`<div class="${h("pl-st",t&&`tone-${t}`,d)}">
  ${a?n`<span class="${h("pl-st__art",l&&"pl-st__art--3d")}" aria-hidden="true">${a}</span>`:n`<span class="pl-st__ic">${T(s,22)}</span>`}
  <div class="pl-st__t"><div class="pl-st__l">${e}</div><div class="pl-st__v">${i}</div>${c?n`<div class="pl-st__s">${c}</div>`:""}</div>
</div>`,"tile");function Ns(s){const a=s.battles?Math.round(s.battlesWon/s.battles*100):0,l=s.favCase;return n`<section class="pl-stats pl-stats--bot" aria-label="Статистика бота">
    ${_({art:N(F),label:"Батлов сыграно",value:r.num(s.battles),sub:r.count(s.cases,["кейс","кейса","кейсов"])})}
    ${_({art:A(z.trophy),obj:!0,label:"Побед",value:r.num(s.battlesWon),sub:`${a}${R}% батлов`})}
    ${_({art:A(z.stats),obj:!0,label:"Поставлено",value:w(s.turnover),sub:"входы в батлы"})}
    ${l?_({art:A(z.cases),obj:!0,cls:"pl-st--name",label:"Любимый кейс",value:`«${l.name}»`,sub:n`кейс за ${g(l.price)}`}):""}
  </section>`}o(Ns,"botStatsHtml");function Cs(s){const a=E(s.fav),l=a.thumb?N(a.thumb):null,t=E("upgrade");return n`<section class="pl-stats" aria-label="Статистика игрока">
    ${_({art:l,ic:"games",tone:"turn",cls:"pl-st--fav pl-st--name",label:"Любимая игра",value:a.name,sub:`${s.favPct}${R}% ставок`})}
    ${_({art:A(z.cases),obj:!0,label:"Кейсов открыто",value:r.num(s.cases),sub:s.battles?`в батлах ${r.num(s.battles)}`:"без батлов"})}
    ${_({art:t.thumb?N(t.thumb):null,ic:"upgrade",tone:"upg",label:"Апгрейдов",value:r.num(s.upgrades),sub:`успешных ${r.num(s.upgradesWon)}`})}
    ${_({art:A(z.gifts),obj:!0,label:"Подарков выведено",value:r.num(s.outGifts.n),sub:s.outGifts.n?n`на ${g(s.outGifts.rub,{compact:s.outGifts.rub>=1e6})}`:"в Telegram"})}
    ${_({art:A(z.rake),obj:!0,label:"Рейкбек забрано",value:w(s.rakeback)})}
    ${_({art:A(z.cash),obj:!0,label:"Кэшбек забрано",value:w(s.cashback)})}
  </section>`}o(Cs,"statsHtml");const q=10,Hs=12;function is(s){const a=Math.min($.histN||q,s.history.length);return n`${rs(s.history.slice(0,a),{caption:`${s.bot?"Последние батлы":"Последние игры"} ${s.name}`})}
    ${a<s.history.length?n`<div class="pl-more">${p.btn({label:"Показать ещё",variant:"secondary",size:"sm",iconEnd:"chevron-down",attrs:{"data-pl-more":""}})}</div>`:""}`}o(is,"historyHtml");function os(s,a,{state:l,more:t=0}={}){const e=$.looks.get(s);if(!e)return n`<span class="${h("pl-sum",l==="win"&&"is-win")}">${g(a)}</span>`;const i=t?` и ещё ${r.count(t,["подарок","подарка","подарков"])}`:"";return n`<span class="${h("pl-gc",`t${y(a)}`,l&&`is-${l}`)}" title="${r.readable(`${e.name}${e.coll?` · ${e.coll}`:""}${i}, ${p.money(a)}`)}">
    <span class="${`pl-gc__img rar-spot is-r${y(a)}`}" aria-hidden="true"><img src="${e.img}" alt="" width="36" height="36" loading="lazy" decoding="async" draggable="false">${t?n`<span class="pl-gc__more">+${t}</span>`:""}</span>
    <span class="pl-gc__price">${g(a)}</span><span class="sr-only">${e.name}${i}</span>
  </span>`}o(os,"giftCell");function Ds(s,{best:a,prize:l}={}){const t=E(s.g),e=(s.k==="case"||s.k==="battle")&&s.c?n`<span class="pl-game__pre">${s.k==="battle"?"Батл":"Кейс"} </span>«${s.c}»`:t.name,i=(s.k==="case"||s.k==="battle")&&s.cid?`#/cases/${encodeURIComponent(s.cid)}`:t.href,c=t.thumb?n`<span class="${h("pl-game__img",t.pic&&"pl-game__img--pic")}" style="${`--gc:${t.color||"var(--s2)"}`}"><img src="${t.thumb}" alt="" width="40" height="40" loading="lazy" decoding="async"></span>`:n`<span class="pl-game__img pl-game__img--ico">${f(t.icon||"games",{size:18,mono:!0,sw:2})}</span>`,d=l?n`<span class="${h("pl-game__prize",`t${y(l.rub)}`,`rar-spot is-r${y(l.rub)}`,l.more&&"is-multi")}" aria-hidden="true"><img src="${l.look.img}" alt="" width="24" height="24" loading="lazy" decoding="async" draggable="false"></span>`:"",b=n`<span class="pl-game__art">${c}${d}</span>`,v=!ds()&&s.from&&s.tg?n` <span class="pl-tag">турнир</span>`:"",u=s.bk?$.looks.get(s.bk):null,m=n`<span class="${h("pl-game__bet",u&&"pl-game__bet--gift")}">ставка ${u?n`<span class="pl-game__bname">${u.name} </span>`:""}${g(s.b)}</span>`;return n`<a class="pl-game" href="${i}">${b}<span class="pl-game__t"><span class="pl-game__name">${e}${v}</span><span class="pl-game__sub"><span class="pl-game__subin">${m}<span class="pl-game__when">${a?as(s.t):Ts(s.t)}</span></span></span></span></a>`}o(Ds,"gameCell");function Ms(s,{best:a}={}){const l=s.ok&&s.w>0,t=l&&s.w>s.b?"is-win":s.w>0?"is-part":"is-lose",e=s.bk?os(s.bk,s.b):n`<span class="pl-sum">${g(s.b)}</span>`,i=s.k==="upgrade"&&!l&&s.wk?$.looks.get(s.wk):null,c=s.k==="battle"&&s.n>1?s.n-1:0,d=s.wk&&l?$.looks.get(s.wk):null,b=s.wk&&l?os(s.wk,s.w,{state:s.w>s.b?"win":"",more:c}):n`<span class="${h("pl-sum",t)}">${g(s.w)}</span>`,v=o(m=>n`<span class="${h("pl-x",m,l&&s.x>1&&"is-win",l&&s.x>=10&&"is-big")}">${C(s.w>0?s.x:0)}</span>`,"xc"),u=i?r.readable(`Апгрейд на ${i.name} (${p.money(i.rub||0)}, ${C(s.x)}) — не вышло`):"";return n`<tr class="${h(s.from&&"is-from",t)}"${p.attrs({title:u||null})}>
    <td class="pl-ht__game">${Ds(s,{best:a,prize:d?{look:d,rub:s.w,more:c}:null})}</td>
    <td class="ta-r pl-ht__bet">${e}</td>
    <td class="ta-r pl-ht__x">${v()}</td>
    <td class="ta-r pl-ht__pay"><span class="pl-pay">${b}${v("pl-pay__x")}</span></td>
    <td class="ta-r pl-ht__time">${a?H(s.t):Rs(s.t)}</td>
  </tr>`}o(Ms,"rowHtml");function rs(s,{caption:a,best:l}={}){return s?.length?n`<div class="pl-ht-wrap"><table class="${h("pl-ht",l&&"pl-ht--best")}">
    <caption class="sr-only">${a}, пример</caption>
    <thead><tr>
      <th scope="col">Игра</th>
      <th scope="col" class="ta-r pl-ht__bet">Ставка</th>
      <th scope="col" class="ta-r pl-ht__x">Множитель</th>
      <th scope="col" class="ta-r pl-ht__pay">Выплата</th>
      <th scope="col" class="ta-r pl-ht__time">${l?"Дата":"Время"}</th>
    </tr></thead>
    <tbody>${s.map(t=>Ms(t,{best:l}))}</tbody>
  </table></div>`:Y()?Z(W("history","Игр пока нет")):p.empty({icon:"history",title:"Игр пока нет",text:"Здесь появятся раунды игрока."})}o(rs,"tableHtml");function Fs(s){const a=s.drops.filter(t=>$.looks.get(t.key));if(!a.length)return Y()?Z(W("inventory","Подарков пока нет")):p.empty({icon:"gift",title:"Дропов пока нет",text:"Здесь будут подарки из кейсов и апгрейдов."});const l=o(t=>t.k==="upgrade"?n`${f("upgrade",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">Апгрейд</span>`:t.k==="battle"?n`${f("swords",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">Батл</span>`:n`${f("case",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">${t.c?`«${t.c}»`:"Кейс"}</span>`,"src");return n`<p class="pl-drops__cap">Последние ${a.length} из ${r.num(s.dropsTotal)}</p>
    <ul class="${h("pl-drops","list-reset",$.dropsAll&&"is-all")}" role="list">${a.map(t=>{const e=$.looks.get(t.key);return n`<li class="${h("pl-drop",`t${y(t.rub)}`,`rar-spot is-r${y(t.rub)}`)}" title="${`${e.name}${e.coll?` · ${e.coll}`:""}`}">
        <span class="pl-drop__img" aria-hidden="true"><img src="${e.img}" alt="" width="96" height="96" loading="lazy" decoding="async" draggable="false"></span>
        <span class="pl-drop__name">${e.name}</span>
        ${e.coll?n`<span class="pl-drop__coll">${e.coll}</span>`:""}
        <span class="pl-drop__price">${g(t.rub)}</span>
        <span class="pl-drop__src">${l(t)} <span class="pl-drop__ago"><span class="pl-drop__dot">· </span>${Es(t.t)}</span></span>
      </li>`})}</ul>
    ${a.length>Hs&&!$.dropsAll?n`<div class="pl-more pl-more--phone">${p.btn({label:"Показать ещё",variant:"secondary",size:"sm",iconEnd:"chevron-down",attrs:{"data-pl-drops-more":""}})}</div>`:""}`}o(Fs,"dropsHtml");
