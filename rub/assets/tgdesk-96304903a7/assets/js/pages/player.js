var Rs=Object.defineProperty;var o=(s,a)=>Rs(s,"name",{value:a,configurable:!0});import*as u from"../ui.js";import{emptyState as rs,isEmptyPhone as ps}from"../components/empty-art.js";import*as c from"../format.js";import{isReal as es,siteServer as As}from"../api.js";import{tournamentsSoon as Es}from"../data/tournaments-soon.js";import{vipMedal as U,VIP as R}from"../vip-medal.js";import{loadPlayer as Ps,giftLook as us,parsePlayerId as Ts}from"../data/players.js";import{pcSite as Ls}from"./_wallet-table.js?v=h879dde6cf3";const{html:n,raw:ds,icon:z,cx:h,qs:ms,on:ts}=u,N=" ",Cs=(globalThis.rubupH||String)(new URL("../../css/pages/player.css",import.meta.url).href);if(!globalThis.__rubupCssMark){globalThis.__rubupCssMark=!0;const s=o(a=>l=>{const t=l.target;t&&t.tagName==="LINK"&&(t.__cssDead=a,t.__cssBusy=0)},"mark");addEventListener("error",s(!0),!0),addEventListener("load",s(!1),!0)}const V=o(s=>{try{if(s.sheet&&s.sheet.cssRules.length)return"ok"}catch{}return s.__cssBusy&&Date.now()-s.__cssBusy<1e4?"wait":s.__cssDead||s.sheet?"dead":"wait"},"cssState"),$s=o(s=>{try{const a=new URL(s,document.baseURI);return a.searchParams.set("r",Date.now().toString(36)),a.href}catch{return s}},"withR");function bs(s,a){const l=s.filter(i=>V(i)==="dead"),t=l.filter(i=>i.hasAttribute("data-href")).pop();l.forEach(i=>{i!==t&&i.remove()});const e=s.find(i=>V(i)==="wait");return e||(t?(t.__cssBusy=Date.now(),t.__cssDead=!1,t.href=$s(t.getAttribute("data-href")),t):a())}o(bs,"cssPick");function Ds(){const s=Cs,a=o(r=>{const d=document.createElement("link");return d.rel="stylesheet",d.href=r,d.dataset.pageCss="player",document.head.appendChild(d),d},"mk"),l='link[data-page-css="player"]',t=[...document.querySelectorAll(l)];if(t.some(r=>V(r)==="ok"))return Promise.resolve();const e=t.some(r=>V(r)==="wait"),i=bs(t,()=>a(s));return e&&i._ready||(i._ready=new Promise(r=>{i.addEventListener("load",r,{once:!0}),i.addEventListener("error",()=>{r(),setTimeout(()=>{const d=[...document.querySelectorAll(l)];d.some(_=>V(_)!=="dead")||bs(d,()=>a($s(s)))},1500)},{once:!0}),setTimeout(r,2e3)})),i._ready}o(Ds,"ensureCss");let g=null;export async function render(s,a){const l=Ts(a.params.id);if(l.me){a.navigate("/profile",{replace:!0});return}await Ds();const t=es()&&Hs.exec(String(a.params.id||""));if(t)return Ms(s,a,t[1]);if(es()){g=null,a.setTitle("Игрок не найден"),u.render(s,n`<div class="pl">${D()}${u.empty({icon:"search",title:"Игрок не найден",text:"Профили других игроков на сайте пока не открыты.",actions:u.btn({label:"К играм",href:"#/"})})}</div>`);return}u.render(s,hs(l));let e;try{e=await Ps(a.params.id)}catch(p){console.error(p),u.render(s,n`<div class="pl">${D()}${u.empty({icon:"info",title:"Не удалось открыть профиль",text:"Попробуйте ещё раз."})}</div>`);return}const i=new Set,r=o((p,m)=>{p&&!i.has(p)&&i.add(p),m&&p&&d.set(p,m)},"addKey"),d=new Map;[...e.history,...e.bests,...e.drops].forEach(p=>{r(p.bk),r(p.wk,{name:p.wn,img:p.wi}),r(p.key,{name:p.wn,img:p.wi})});const _=new Map;await Promise.all([...i].map(async p=>{const m=await us(p,d.get(p)||{}).catch(()=>null);m&&_.set(p,m)}));const $=["history","best","drops"].includes(a.query?.tab)?a.query.tab:e.hitIn==="best"?"best":"history";g={p:e,tab:$,looks:_,histN:ls},a.setTitle(`${e.name} — ${e.bot?"бот кейс-батла":"профиль игрока"}`),_s(s)}o(render,"render");const Hs=/^p:(\d{1,12}-[0-9a-f]{12})$/;async function Ms(s,a,l){g={real:!0,p:{from:!0}},u.render(s,hs({name:"",av:1,lvl:null}));let t=null;try{t=await As("GET","/player/"+encodeURIComponent(l),null,{timeout:8e3})}catch(_){_?.status!==404&&console.error(_),a.setTitle(_?.status===404?"Игрок не найден":"Не удалось открыть профиль"),u.render(s,n`<div class="pl">${D()}${_?.status===404?u.empty({icon:"search",title:"Игрок не найден",text:"Профиль закрыт или ссылка устарела."}):u.empty({icon:"info",title:"Не удалось открыть профиль",text:"Попробуйте ещё раз."})}</div>`);return}if(!t||typeof t!="object")return;const e=await Promise.resolve(a.api?.games?.()).catch(()=>null),i=new Map((Array.isArray(e)?e:[]).map(_=>[_.id,_])),r=Array.isArray(t.big)?t.big:[],d=new Map;await Promise.all([...new Set(r.map(_=>_.gift).filter(Boolean))].map(async _=>{const $=await us(_).catch(()=>null);$&&d.set(_,$)})),a.setTitle(`${t.name||"Игрок"} — профиль игрока`),u.render(s,Fs(t,i,r,d))}o(Ms,"renderReal");function Fs(s,a,l,t){if(Ls())return na(s,a,l,t);const e=R[s.level]?s.level:"novice",i=R[e],r=String(s.name||"Игрок"),d=typeof s.photo=="string"&&/^https:\/\//.test(s.photo)?s.photo:"",_=d?n`<span class="pl-real-photo"><img src="${d}" alt="" width="72" height="72" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false"></span>`:u.avatar({name:r,av:Number(s.av)||1,size:"xl",round:!0}),$=o(m=>{const w=m.game?a.get(m.game):null,H=m.gift?t.get(m.gift):null,B=m.battle?O:w?.cover?.thumb||w?.cover?.full||w?.thumb||"",k=H?.img||B,I=H?.name||w?.name||(m.battle?"Кейс-батл":m.case?"Кейс":"Выигрыш"),M=m.battle?"Кейс-батл":m.case?"Кейс":w?.name||"",j=m.battle?`#/case-battle/${encodeURIComponent(m.battle)}`:m.case?`#/cases/${encodeURIComponent(m.case)}`:m.game?`#/game/${encodeURIComponent(m.game)}`:"",F=n`<span class="pl-real__art" aria-hidden="true">${k?n`<img src="${k}" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false">`:u.icon(m.case?"case":"gift",{size:22})}</span>
      <span class="pl-real__t"><b>${I}</b><span>${[M!==I?M:"",c.ago(m.at)].filter(Boolean).join(" · ")}</span></span>
      <b class="pl-real__v">${v(Number(m.win)||0)}</b>`;return n`<li>${j?n`<a class="pl-real__row" href="${j}">${F}</a>`:n`<div class="pl-real__row">${F}</div>`}</li>`},"row"),p=s.stats&&typeof s.stats=="object"?s.stats:null;return n`<div class="pl pl--real">${D()}
    <section class="${h("pl-hero",p?"pl-hero--real":"",(!p||!p.best)&&"pl-hero--nobest")}" aria-labelledby="page-title" style="${`--lvl:var(--lvl-${e})`}">
      <div class="pl-hero__head"><div class="pl-id">
        <span class="pl-ava">${_}<span class="pl-ava__lvl">${U(e,30,{label:!1,shine:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${r}">${r}</h1>
          <div class="pl-id__row"><a class="pl-lvl" href="#/vip" aria-label="${`Уровень VIP ${i.name}. Открыть VIP-клуб`}">${i.name}</a></div>
          ${s.since?n`<span class="pl-meta">на RubUP с ${c.date(s.since,!0)}</span>`:""}
        </div>
      </div></div>
      ${p?n`<div class="pl-kpis">${Bs(p.best,a)}${js(p)}</div>`:""}
    </section>
    ${p?xs(p,a):""}
    <section class="pl-box pl-real" aria-labelledby="pl-real-h">
      <h2 class="pl-real__h" id="pl-real-h">Крупные выигрыши за 30 дней</h2>
      ${l.length?n`<ul class="pl-real__list list-reset">${l.map($)}</ul>`:n`<p class="pl-real__none">Выигрышей от 1 000 ₽ за последние 30 дней пока нет.</p>`}
    </section>
  </div>`}o(Fs,"realHtml");const Us={case:"cases",battle:"case-battle"},qs={roulette:"Рулетка",gstorm:"Шторм",ghunt:"Подарколовы"};function G(s,a){const l=Us[s]||s,t=a.get(l),e=C(l);return{...e,name:qs[s]||t?.name||e.name,thumb:t?.cover?.thumb||t?.cover?.full||t?.thumb||e.thumb}}o(G,"realGame");function Bs(s,a){if(!s||!(Number(s.win)>0))return"";const l=G(s.game,a),t=Date.parse(s.at||"")/1e3,e=n`<span class="${h("pl-best__art","pl-best__art--game",l.pic&&"pl-best__art--pic")}" style="${`--gc:${l.color||"var(--s2)"}`}">${l.thumb?n`<img src="${l.thumb}" alt="" width="96" height="96" decoding="async" draggable="false">`:z(l.icon||"games",{size:30,mono:!0,sw:2})}</span>`;return n`<div class="pl-kpi pl-kpi--best tone-best" role="group" aria-label="Лучший выигрыш">
    ${e}
    <div class="pl-best__t">
      <span class="pl-kpi__l">${q("trophy",18)}Лучший выигрыш</span>
      <b class="pl-kpi__v">${E(Number(s.win))}</b>
      <span class="pl-best__s">${Number(s.x)>0?n`<span class="${h("pl-x","is-win",Number(s.x)>=10&&"is-big")}">${Q(s.x)}</span>`:""}<span class="pl-best__what">${l.name}</span></span>
      ${Number.isFinite(t)?n`<span class="pl-best__src">${X(t)}</span>`:""}
    </div>
  </div>`}o(Bs,"realBestHtml");function js(s){return n`<div class="pl-kpi pl-kpi--turn tone-turn"><span class="pl-kpi__l">${q("chart",18)}Оборот</span><b class="pl-kpi__v">${E(Number(s.turnover)||0)}</b><span class="pl-kpi__s">за 30 дней</span></div>`}o(js,"realTurnHtml");function xs(s,a){const l=s.fav?G(s.fav.game,a):null;return n`<section class="pl-stats pl-stats--real" aria-label="Статистика игрока за 30 дней">
    ${S({art:l?.thumb?J(l.thumb):null,ic:"games",tone:"turn",cls:"pl-st--fav pl-st--name",label:"Любимая игра",value:l?l.name:"—",sub:l?`${c.num(s.fav.pct)}${N}% ставок`:"за 30 дней игр нет"})}
    ${S({ic:"games",tone:"turn",label:"Игр сыграно",value:c.num(Number(s.games)||0),sub:"за 30 дней"})}
    ${S({ic:"trophy",tone:"best",label:"Выигрышей",value:c.num(Number(s.wins)||0),sub:"за 30 дней"})}
  </section>`}o(xs,"realStatsHtml");export function mount(s,a){const l=[];l.push(ts(s,"click","[data-pl-drops-more]",(r,d)=>{g&&(g.dropsAll=!0,ms(".pl-drops",s)?.classList.add("is-all"),d.closest(".pl-more")?.remove())})),l.push(ts(s,"click","[data-pl-more]",()=>{if(!g)return;g.histN=g.p.history.length;const r=document.getElementById("pl-tabs-panel-history");r&&(u.render(r,ys(g.p)),ms(".pl-ht tbody tr:nth-child("+(ls+1)+") a",r)?.focus({preventScroll:!0}))})),l.push(u.bindTabs(s,r=>{g&&(g.tab=r)}));let t=0;const e=o(()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>vs(s))},"refit"),i=typeof ResizeObserver=="function"?new ResizeObserver(e):null;return i?.observe(s),document.fonts?.ready?.then(e).catch(()=>{}),document.fonts?.addEventListener?.("loadingdone",e),l.push(()=>{i?.disconnect(),cancelAnimationFrame(t),document.fonts?.removeEventListener?.("loadingdone",e)}),l.push(ts(s,"click","[data-pl-back]",r=>{r.preventDefault(),g?.p?.from&&history.length>1?history.back():a.navigate("/")})),()=>l.forEach(r=>r())}o(mount,"mount");export function onCurrency(s){if(!g)return;const a=scrollY;_s(s),window.scrollTo(0,a)}o(onCurrency,"onCurrency");const v=o((s,a)=>u.moneyInline(s,a),"M"),Vs="assets/img/nav0930/cases-128.webp",O="assets/img/covers/case-battle-thumb.webp",T={cases:"assets/img/nav0930/cases-128.webp",gifts:"assets/img/ui-icons0927/gift-bear-31ab9eec0152.webp",rake:"assets/img/icons0930/rakeback-128.webp",cash:"assets/img/icons0930/cashback-128.webp",trophy:"assets/img/nav-status0928/trophy-94d7c11e2648-128.webp",stats:"assets/img/profile0929/profile-statistics-128.webp"},L=o(s=>n`<img class="pl-3d" src="${s}" alt="" width="64" height="64" loading="lazy" decoding="async" draggable="false">`,"art3d"),J=o(s=>n`<img src="${s}" alt="" width="44" height="44" loading="lazy" decoding="async" draggable="false">`,"coverArt"),C=o(s=>{if(s==="cases")return{id:s,name:"Кейсы",icon:"nav-cases",thumb:Vs,pic:!0,href:"#/cases"};if(s==="case-battle")return{id:s,name:"Кейс-батл",icon:"swords",thumb:O,href:"#/case-battle"};const a=u.gameById(s);return{id:s,name:a?.name||s,thumb:a?.cover?.thumb||a?.cover?.full||"",color:a?.color,href:`#/game/${s}`}},"gameOf"),Gs=[0,100,1e3,3e3,6e3,1e4],A=o(s=>{let a=0;return Gs.forEach((l,t)=>{s>=l&&(a=t)}),a},"tierOf"),Q=o(s=>`×${c.num(Number(s)||0,2)}`,"xTxt"),Os=o(s=>Date.now()/1e3-s>=48*3600?X(s):c.ago(s).replace("только что","сейчас").replace(/\s*назад$/,""),"agoShort");function Ws(s){const a=Date.now()/1e3;return a-s<3600?c.ago(s):c.date(s)===c.date(a)?c.time(s):c.date(s)===c.date(a-86400)?`вчера, ${c.time(s)}`:c.dateTime(s)}o(Ws,"when");const X=o(s=>new Date(s*1e3).getFullYear()===new Date().getFullYear()?c.date(s):c.date(s,!0),"dateShort");function Ys(s){const a=Date.now()/1e3;return a-s<45?"сейчас":a-s<3600?`${Math.max(1,Math.round((a-s)/60))}${N}мин`:c.date(s)===c.date(a)?c.time(s):c.date(s)===c.date(a-86400)?"вчера":gs(s)}o(Ys,"whenShort");const Ks=new Intl.DateTimeFormat("ru-RU",{day:"2-digit",month:"2-digit",year:"2-digit",timeZone:"Europe/Moscow"}),gs=o(s=>new Date(s*1e3).getFullYear()===new Date().getFullYear()?c.date(s):Ks.format(new Date(s*1e3)),"dateTiny"),E=o(s=>n`<span class="pl-v-full">${v(s,{reward:!0})}</span><span class="pl-v-short">${v(s,{compact:!0})}</span>`,"big"),q=o((s,a=20)=>n`<span class="pl-ic" aria-hidden="true">${z(s,{size:a,mono:!0,sw:2})}</span>`,"ic");function D(s){return n`<div class="pl-top">
    <button type="button" class="pl-back" data-pl-back>${z("chevron-left",{size:18,sw:2.2})}<span>Назад</span></button>
    <span class="pl-top__eyebrow">${s?"Бот кейс-батла":"Профиль игрока"}</span>
    ${es()?"":u.exampleMark("пример")}
  </div>`}o(D,"topHtml");function hs(s){const a=R[s.lvl]?s.lvl:"novice";return n`<div class="pl" aria-busy="true">${D()}
    <section class="pl-hero pl-hero--skel" style="${`--lvl:var(--lvl-${a})`}">
      <div class="pl-hero__head"><div class="pl-id">
        <span class="pl-ava">${u.avatar({name:s.name,av:s.av,size:"xl",round:!0})}</span>
        <div class="pl-id__t"><h1 class="pl-name" id="page-title" tabindex="-1" title="${c.mask(s.name)}">${c.mask(s.name)}</h1><span class="skel skel--text" style="width:140px"></span></div>
      </div></div>
      <div class="pl-kpis">${Array.from({length:3},()=>n`<span class="skel pl-kpi-skel"></span>`)}</div>
    </section>
    <div class="pl-stats">${Array.from({length:6},()=>n`<span class="skel pl-st-skel"></span>`)}</div>
  </div>`}o(hs,"skeletonHtml");function _s(s){const a=g.p,l=[{id:"history",label:a.bot?"История батлов":"История игр"},{id:"best",label:a.bot?"Лучшие батлы":"Лучшие игры"},{id:"drops",label:"Дропы",count:c.num(a.dropsTotal)}],t="pl-tabs",e=!!(a.hit?.tg&&a.hitIn);u.render(s,n`<div class="${h("pl",a.bot&&"pl--bot",e&&"pl--tour")}">
    ${D(a.bot)}
    ${innerWidth<1024&&a.hit?.g?u.btn({label:`Играть в «${C(a.hit.g).name}»`,href:C(a.hit.g).href,size:"lg",block:!0,attrs:{"data-feed-play":a.hit.g}}):""}
    ${Zs(a)}
    ${a.bot?Xs(a):sa(a)}
    <section class="pl-box" aria-label="Игры и дропы">
      <div class="pl-box__head">${u.seg({id:t,items:l,active:g.tab,label:a.bot?"Батлы и дропы бота":"Игры и дропы игрока"})}</div>
      ${u.tabPanel({id:t,tab:"history",active:g.tab==="history",content:ys(a)})}
      ${u.tabPanel({id:t,tab:"best",active:g.tab==="best",content:ks(a.bests,{caption:`${a.bot?"Лучшие батлы":"Лучшие игры"} ${a.name}`,best:!0})})}
      ${u.tabPanel({id:t,tab:"drops",active:g.tab==="drops",content:la(a)})}
    </section>
  </div>`),vs(s)}o(_s,"paint");const P=o(s=>{if(s.scrollWidth>s.clientWidth)return!0;const a=[...s.querySelectorAll(".sr-only")];a.forEach(e=>{e.style.display="none"});const l=document.createRange();l.selectNodeContents(s);const t=l.getBoundingClientRect().width;return a.forEach(e=>{e.style.display=""}),t>s.getBoundingClientRect().width+.01},"over");function vs(s){s.querySelectorAll(".pl-st__v, .pl-kpi__v").forEach(e=>{if(e.closest(".pl-st--name")||(e.classList.remove("is-short"),e.style.fontSize="",!P(e)))return;let i=parseFloat(getComputedStyle(e).fontSize)||16;if(e.classList.contains("pl-kpi__v")&&e.querySelector(".pl-v-full")){const r=i,d=r*.9;for(;P(e)&&i>d;)i-=.5,e.style.fontSize=`${i}px`;if(!P(e))return;e.style.fontSize="",i=r}if(!(e.querySelector(".pl-v-full")&&(e.classList.add("is-short"),!P(e))))for(;P(e)&&i>12;)i-=.5,e.style.fontSize=`${i}px`});const a=[...s.querySelectorAll(".pl-kpi:not(.pl-kpi--best) .pl-kpi__v")],l=a.map(e=>parseFloat(getComputedStyle(e).fontSize)||0),t=Math.min(...l);a.length>1&&t>0&&l.some(e=>e>t)&&a.forEach(e=>{e.style.fontSize=`${t}px`}),s.querySelectorAll(".pl-st--name .pl-st__v").forEach(e=>{if(e.classList.remove("is-wrap"),e.style.fontSize="",P(e)){e.classList.add("is-wrap");let i=parseFloat(getComputedStyle(e).fontSize)||16;for(;P(e)&&i>12;)i-=.5,e.style.fontSize=`${i}px`}}),s.querySelectorAll(".pl-st__l, .pl-st__s").forEach(e=>{e.classList.remove("is-wrap"),P(e)&&e.classList.add("is-wrap")})}o(vs,"fitStats");function Zs(s){if(s.bot)return Js(s);const a=R[s.lvl]?s.lvl:"novice",l=R[a],t=s.online?"в игре сейчас":`в игре ${c.ago(s.lastSeen)}`;return n`<section class="${h("pl-hero",!s.best&&"pl-hero--nobest")}" aria-labelledby="page-title" style="${`--lvl:var(--lvl-${a})`}">
    <div class="pl-hero__head">
      <div class="pl-id">
        <span class="pl-ava">${u.avatar({name:s.name,av:s.av,size:"xl",round:!0})}
          <span class="pl-ava__lvl">${U(a,30,{label:!1,shine:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${c.mask(s.name)}">${c.mask(s.name)}</h1>
          <div class="pl-id__row">
            <a class="pl-lvl" href="#/vip" aria-label="${`Уровень VIP ${l.name}. Открыть VIP-клуб`}">${l.name}</a>
            <span class="${h("pl-seen",s.online&&"is-on")}"><i aria-hidden="true"></i><span>${t}</span></span>
          </div>
          <span class="pl-meta">на RubUP с ${c.date(s.joined,!0)}</span>
        </div>
      </div>
      ${Qs(s)}
    </div>
    <div class="${h("pl-kpis",!s.best&&"pl-kpis--two")}">
      ${fs(s.best)}
      <div class="pl-kpi pl-kpi--turn tone-turn">
        <span class="pl-kpi__l">${q("chart",18)}Оборот</span>
        <b class="pl-kpi__v">${E(s.turnover)}</b>
        <span class="pl-kpi__s">${c.count(s.rounds,["раунд","раунда","раундов"])}</span>
      </div>
      <div class="pl-kpi pl-kpi--out tone-out">
        <span class="pl-kpi__l">${q("withdraw",18)}Выведено</span>
        <b class="pl-kpi__v">${s.out.n?E(s.out.rub):"—"}</b>
        <span class="pl-kpi__s">${s.out.n?c.count(s.out.n,["вывод","вывода","выводов"]):"выводов пока нет"}</span>
      </div>
    </div>
  </section>`}o(Zs,"heroHtml");function Js(s){return n`<section class="pl-hero pl-hero--bot" aria-labelledby="page-title">
    <div class="pl-hero__head">
      <div class="pl-id">
        <span class="pl-ava">${u.avatar({name:s.name,av:s.av,size:"xl",round:!0})}
          <span class="pl-ava__bot" aria-hidden="true">${z("bot",{size:18,sw:2,mono:!0})}</span></span>
        <div class="pl-id__t">
          <h1 class="pl-name" id="page-title" tabindex="-1" title="${c.mask(s.name)}">${c.mask(s.name)}</h1>
          <div class="pl-id__row">
            <span class="pl-lvl pl-lvl--bot">Бот</span>
            <span class="pl-seen is-on"><i aria-hidden="true"></i><span>в батлах сейчас</span></span>
          </div>
          <span class="pl-meta">занимает свободные места в кейс-батлах</span>
        </div>
      </div>
    </div>
    ${s.best?n`<div class="pl-kpis pl-kpis--one">${fs(s.best)}</div>`:""}
  </section>`}o(Js,"botHeroHtml");function Qs(s){const a=s.next,l=s.level?.from||0,t=a?Math.max(.03,Math.min(1,(s.turnover-l)/(a.from-l))):1,e=R[s.lvl]?s.lvl:"novice",i=a&&R[a.key]?a.key:e;return n`<a class="pl-vip" href="#/vip" style="${`--lvl-next:var(--lvl-${i})`}" aria-label="${a?`До уровня ${a.name} — ${c.readable(u.money(a.from-s.turnover))} оборота. Открыть VIP-клуб`:"Максимальный уровень VIP. Открыть VIP-клуб"}">
    <span class="pl-vip__row"><span class="pl-vip__l">${a?n`до <span class="pl-vip__lm">${U(a.key,18,{label:!1})}</span><b>${a.name}</b>`:"Максимальный уровень"}</span>
      ${a?n`<span class="pl-vip__left">ещё <b>${v(Math.max(0,a.from-s.turnover),{compact:!0})}</b></span>`:""}${z("chevron-right",{size:16,sw:2})}</span>
    <span class="pl-vip__track" aria-hidden="true"><span class="pl-vip__m">${U(e,28,{label:!1})}</span><span class="pl-vip__bar"><span style="${`width:${(t*100).toFixed(1)}%`}"></span></span>${a?n`<span class="pl-vip__m">${U(i,28,{label:!1})}</span>`:""}</span>
    <span class="pl-vip__sub">рейкбек ${c.num(s.level?.rakeback||0)}${N}% · кэшбек ${c.num(s.level?.cashback||0,1,0)}${N}%</span>
  </a>`}o(Qs,"vipHtml");function fs(s){if(!s)return"";const a=s.wk?g.looks.get(s.wk):null,l=C(s.g),t=s.k==="case"||s.k==="battle"?`${s.k==="battle"?"Кейс-батл":"Кейс"}${s.c?` «${s.c}»`:""}`:l.name,e=s.k==="battle"&&s.n>1?s.n-1:0,i=a&&e?`${a.name} и ещё ${c.count(e,["подарок","подарка","подарков"])}`:"",r=a?n`<span class="${h("pl-best__art",`t${A(s.w)}`,`rar-spot is-r${A(s.w)}`)}"><img src="${a.img}" alt="" width="96" height="96" decoding="async" draggable="false"></span>`:n`<span class="${h("pl-best__art","pl-best__art--game",l.pic&&"pl-best__art--pic")}" style="${`--gc:${l.color||"var(--s2)"}`}">${l.thumb?n`<img src="${l.thumb}" alt="" width="96" height="96" decoding="async" draggable="false">`:z(l.icon||"games",{size:30,mono:!0,sw:2})}</span>`;return n`<div class="pl-kpi pl-kpi--best tone-best" role="group" aria-label="Лучший выигрыш">
    ${r}
    <div class="pl-best__t">
      <span class="pl-kpi__l">${q("trophy",18)}Лучший выигрыш</span>
      <b class="pl-kpi__v">${E(s.w)}</b>
      <span class="pl-best__s"><span class="${h("pl-x","is-win",Number(s.x)>=10&&"is-big")}">${Q(s.x)}</span>${a&&e?n`<span class="pl-best__what" title="${i}"><span aria-hidden="true">${a.name} +${e}</span><span class="sr-only">${i}</span></span>`:n`<span class="pl-best__what">${a?a.name:t}</span>`}</span>
      <span class="pl-best__src">${a?`${t} · `:""}${X(s.t)}</span>
    </div>
  </div>`}o(fs,"bestHtml");const S=o(({ic:s,art:a,obj:l,tone:t,label:e,value:i,sub:r,cls:d})=>n`<div class="${h("pl-st",t&&`tone-${t}`,d)}">
  ${a?n`<span class="${h("pl-st__art",l&&"pl-st__art--3d")}" aria-hidden="true">${a}</span>`:n`<span class="pl-st__ic">${q(s,22)}</span>`}
  <div class="pl-st__t"><div class="pl-st__l">${e}</div><div class="pl-st__v">${i}</div>${r?n`<div class="pl-st__s">${r}</div>`:""}</div>
</div>`,"tile");function Xs(s){const a=s.battles?Math.round(s.battlesWon/s.battles*100):0,l=s.favCase;return n`<section class="pl-stats pl-stats--bot" aria-label="Статистика бота">
    ${S({art:J(O),label:"Батлов сыграно",value:c.num(s.battles),sub:c.count(s.cases,["кейс","кейса","кейсов"])})}
    ${S({art:L(T.trophy),obj:!0,label:"Побед",value:c.num(s.battlesWon),sub:`${a}${N}% батлов`})}
    ${S({art:L(T.stats),obj:!0,label:"Поставлено",value:E(s.turnover),sub:"входы в батлы"})}
    ${l?S({art:L(T.cases),obj:!0,cls:"pl-st--name",label:"Любимый кейс",value:`«${l.name}»`,sub:n`кейс за ${v(l.price)}`}):""}
  </section>`}o(Xs,"botStatsHtml");function sa(s){const a=C(s.fav),l=a.thumb?J(a.thumb):null,t=C("upgrade");return n`<section class="pl-stats" aria-label="Статистика игрока">
    ${S({art:l,ic:"games",tone:"turn",cls:"pl-st--fav pl-st--name",label:"Любимая игра",value:a.name,sub:`${s.favPct}${N}% ставок`})}
    ${S({art:L(T.cases),obj:!0,label:"Кейсов открыто",value:c.num(s.cases),sub:s.battles?`в батлах ${c.num(s.battles)}`:"без батлов"})}
    ${S({art:t.thumb?J(t.thumb):null,ic:"upgrade",tone:"upg",label:"Апгрейдов",value:c.num(s.upgrades),sub:`успешных ${c.num(s.upgradesWon)}`})}
    ${S({art:L(T.gifts),obj:!0,label:"Подарков выведено",value:c.num(s.outGifts.n),sub:s.outGifts.n?n`на ${v(s.outGifts.rub,{compact:s.outGifts.rub>=1e6})}`:"в Telegram"})}
    ${S({art:L(T.rake),obj:!0,label:"Рейкбек забрано",value:E(s.rakeback)})}
    ${S({art:L(T.cash),obj:!0,label:"Кэшбек забрано",value:E(s.cashback)})}
  </section>`}o(sa,"statsHtml");const ls=10,aa=12;function ys(s){const a=Math.min(g.histN||ls,s.history.length);return n`${ks(s.history.slice(0,a),{caption:`${s.bot?"Последние батлы":"Последние игры"} ${s.name}`})}
    ${a<s.history.length?n`<div class="pl-more">${u.btn({label:"Показать ещё",variant:"secondary",size:"sm",iconEnd:"chevron-down",attrs:{"data-pl-more":""}})}</div>`:""}`}o(ys,"historyHtml");function ws(s,a,{state:l,more:t=0}={}){const e=g.looks.get(s);if(!e)return n`<span class="${h("pl-sum",l==="win"&&"is-win")}">${v(a)}</span>`;const i=t?` и ещё ${c.count(t,["подарок","подарка","подарков"])}`:"";return n`<span class="${h("pl-gc",`t${A(a)}`,l&&`is-${l}`)}" title="${c.readable(`${e.name}${e.coll?` · ${e.coll}`:""}${i}, ${u.money(a)}`)}">
    <span class="${`pl-gc__img rar-spot is-r${A(a)}`}" aria-hidden="true"><img src="${e.img}" alt="" width="36" height="36" loading="lazy" decoding="async" draggable="false">${t?n`<span class="pl-gc__more">+${t}</span>`:""}</span>
    <span class="pl-gc__price">${v(a)}</span><span class="sr-only">${e.name}${i}</span>
  </span>`}o(ws,"giftCell");function ea(s,{best:a,prize:l}={}){const t=C(s.g),e=(s.k==="case"||s.k==="battle")&&s.c?n`<span class="pl-game__pre">${s.k==="battle"?"Батл":"Кейс"} </span>«${s.c}»`:t.name,i=(s.k==="case"||s.k==="battle")&&s.cid?`#/cases/${encodeURIComponent(s.cid)}`:t.href,r=t.thumb?n`<span class="${h("pl-game__img",t.pic&&"pl-game__img--pic")}" style="${`--gc:${t.color||"var(--s2)"}`}"><img src="${t.thumb}" alt="" width="40" height="40" loading="lazy" decoding="async"></span>`:n`<span class="pl-game__img pl-game__img--ico">${z(t.icon||"games",{size:18,mono:!0,sw:2})}</span>`,d=l?n`<span class="${h("pl-game__prize",`t${A(l.rub)}`,`rar-spot is-r${A(l.rub)}`,l.more&&"is-multi")}" aria-hidden="true"><img src="${l.look.img}" alt="" width="24" height="24" loading="lazy" decoding="async" draggable="false"></span>`:"",_=n`<span class="pl-game__art">${r}${d}</span>`,$=!Es()&&s.from&&s.tg?n` <span class="pl-tag">турнир</span>`:"",p=s.bk?g.looks.get(s.bk):null,m=n`<span class="${h("pl-game__bet",p&&"pl-game__bet--gift")}">ставка ${p?n`<span class="pl-game__bname">${p.name} </span>`:""}${v(s.b)}</span>`;return n`<a class="pl-game" href="${i}">${_}<span class="pl-game__t"><span class="pl-game__name">${e}${$}</span><span class="pl-game__sub"><span class="pl-game__subin">${m}<span class="pl-game__when">${a?gs(s.t):Ys(s.t)}</span></span></span></span></a>`}o(ea,"gameCell");function ta(s,{best:a}={}){const l=s.ok&&s.w>0,t=l&&s.w>s.b?"is-win":s.w>0?"is-part":"is-lose",e=s.bk?ws(s.bk,s.b):n`<span class="pl-sum">${v(s.b)}</span>`,i=s.k==="upgrade"&&!l&&s.wk?g.looks.get(s.wk):null,r=s.k==="battle"&&s.n>1?s.n-1:0,d=s.wk&&l?g.looks.get(s.wk):null,_=s.wk&&l?ws(s.wk,s.w,{state:s.w>s.b?"win":"",more:r}):n`<span class="${h("pl-sum",t)}">${v(s.w)}</span>`,$=o(m=>n`<span class="${h("pl-x",m,l&&s.x>1&&"is-win",l&&s.x>=10&&"is-big")}">${Q(s.w>0?s.x:0)}</span>`,"xc"),p=i?c.readable(`Апгрейд на ${i.name} (${u.money(i.rub||0)}, ${Q(s.x)}) — не вышло`):"";return n`<tr class="${h(s.from&&"is-from",t)}"${u.attrs({title:p||null})}>
    <td class="pl-ht__game">${ea(s,{best:a,prize:d?{look:d,rub:s.w,more:r}:null})}</td>
    <td class="ta-r pl-ht__bet">${e}</td>
    <td class="ta-r pl-ht__x">${$()}</td>
    <td class="ta-r pl-ht__pay"><span class="pl-pay">${_}${$("pl-pay__x")}</span></td>
    <td class="ta-r pl-ht__time">${a?X(s.t):Ws(s.t)}</td>
  </tr>`}o(ta,"rowHtml");function ks(s,{caption:a,best:l}={}){return s?.length?n`<div class="pl-ht-wrap"><table class="${h("pl-ht",l&&"pl-ht--best")}">
    <caption class="sr-only">${a}, пример</caption>
    <thead><tr>
      <th scope="col">Игра</th>
      <th scope="col" class="ta-r pl-ht__bet">Ставка</th>
      <th scope="col" class="ta-r pl-ht__x">Множитель</th>
      <th scope="col" class="ta-r pl-ht__pay">Выплата</th>
      <th scope="col" class="ta-r pl-ht__time">${l?"Дата":"Время"}</th>
    </tr></thead>
    <tbody>${s.map(t=>ta(t,{best:l}))}</tbody>
  </table></div>`:ps()?ds(rs("history","Игр пока нет")):u.empty({icon:"history",title:"Игр пока нет",text:"Здесь появятся раунды игрока."})}o(ks,"tableHtml");function la(s){const a=s.drops.filter(t=>g.looks.get(t.key));if(!a.length)return ps()?ds(rs("inventory","Подарков пока нет")):u.empty({icon:"gift",title:"Дропов пока нет",text:"Здесь будут подарки из кейсов и апгрейдов."});const l=o(t=>t.k==="upgrade"?n`${z("upgrade",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">Апгрейд</span>`:t.k==="battle"?n`${z("swords",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">Батл</span>`:n`${z("case",{size:13,mono:!0,sw:2})}<span class="pl-drop__from">${t.c?`«${t.c}»`:"Кейс"}</span>`,"src");return n`<p class="pl-drops__cap">Последние ${a.length} из ${c.num(s.dropsTotal)}</p>
    <ul class="${h("pl-drops","list-reset",g.dropsAll&&"is-all")}" role="list">${a.map(t=>{const e=g.looks.get(t.key);return n`<li class="${h("pl-drop",`t${A(t.rub)}`,`rar-spot is-r${A(t.rub)}`)}" title="${`${e.name}${e.coll?` · ${e.coll}`:""}`}">
        <span class="pl-drop__img" aria-hidden="true"><img src="${e.img}" alt="" width="96" height="96" loading="lazy" decoding="async" draggable="false"></span>
        <span class="pl-drop__name">${e.name}</span>
        ${e.coll?n`<span class="pl-drop__coll">${e.coll}</span>`:""}
        <span class="pl-drop__price">${v(t.rub)}</span>
        <span class="pl-drop__src">${l(t)} <span class="pl-drop__ago"><span class="pl-drop__dot">· </span>${Os(t.t)}</span></span>
      </li>`})}</ul>
    ${a.length>aa&&!g.dropsAll?n`<div class="pl-more pl-more--phone">${u.btn({label:"Показать ещё",variant:"secondary",size:"sm",iconEnd:"chevron-down",attrs:{"data-pl-drops-more":""}})}</div>`:""}`}o(la,"dropsHtml");function na(s,a,l,t){const e=R[s.level]?s.level:"novice",i=R[e],r=String(s.name||"Игрок"),d=typeof s.photo=="string"&&/^https:\/\//.test(s.photo)?s.photo:"",_=d?n`<span class="pl-real-photo"><img src="${d}" alt="" width="96" height="96" loading="lazy" decoding="async" referrerpolicy="no-referrer" draggable="false"></span>`:u.avatar({name:r,av:Number(s.av)||1,size:"xl",round:!0}),$=s.stats&&typeof s.stats=="object"?s.stats:null,p=Number($?.games)||0,m=Number($?.wins)||0,w=$?.best&&Number($.best.win)>0?$.best:null,H=w?G(w.game,a):null,B=$?l.reduce((b,y)=>Number(y?.win)>(Number(b?.win)||0)?y:b,null):null,k=B&&Number(B.win)>(Number(w?.win)||0)?B:null,I=k?.gift?t.get(k.gift):null,M=k?G(k.battle?"battle":k.case?"case":k.game,a):null,j=I?.img||(k?.battle?O:M?.thumb)||"",F=I?(!I.std&&I.coll?I.coll:I.name)||"Подарок":"",ss=M?M.name:"",Ss=k?F?n`<span class="pa-stat__gn" title="${`${F} · ${ss}`}">${F}</span><span class="pa-stat__gg">· ${ss}</span>`:ss:"",zs=o(b=>String(b??"").replace(/<span class="sr-only">[^<]*<\/span>/g,"").replace(/<[^>]*>/g,"").replace(/&[#\w]+;/g,"_").trim().length,"fitN"),Ns=o(b=>{const y=zs(b);return u.attrs({style:y>=8?`--pa-n:${y}`:null})},"fit"),ns=$?.fav?G($.fav.game,a):null,W="–",x=o((b,y,f,as="",Y="")=>n`<div class="${h("pa-stat",as)}"${Ns(y)}><span class="pa-stat__l">${b}</span><b class="pa-stat__v num">${y}</b><span class="pa-stat__s">${f||N}</span>${Y}</div>`,"tile"),Is=o(b=>{const y=b.game?a.get(b.game):null,f=b.gift?t.get(b.gift):null,as=b.battle?O:y?.cover?.thumb||y?.cover?.full||y?.thumb||"",Y=f?.img||as,K=f?(!f.std&&f.coll?f.coll:f.name)||"Подарок":y?.name||(b.battle?"Кейс-батл":b.case?"Кейс":"Выигрыш"),Z=f&&!f.std&&f.coll&&f.name!==f.coll?f.name:"",is=b.battle?"Кейс-батл":b.case?"Кейс":y?.name||"",os=b.battle?`#/case-battle/${encodeURIComponent(b.battle)}`:b.case?`#/cases/${encodeURIComponent(b.case)}`:b.game?`#/game/${encodeURIComponent(b.game)}`:"",cs=n`<span class="${h("pa-big__art",f&&"is-gift")}" aria-hidden="true">${Y?n`<img src="${Y}" alt="" width="112" height="112" loading="lazy" decoding="async" draggable="false">`:z(b.case?"case":"gift",{size:40})}</span>
      <b class="pa-big__v num">${v(Number(b.win)||0)}</b>
      <span class="pa-big__n" title="${Z?`${K}, ${Z}`:K}">${K}</span>
      ${Z?n`<span class="pa-big__m">${Z}</span>`:""}
      <span class="pa-big__d">${[is!==K?is:"",b.at?c.date(b.at):""].filter(Boolean).join(" · ")}</span>`;return n`<li>${os?n`<a class="pa-big__c" href="${os}">${cs}</a>`:n`<div class="pa-big__c">${cs}</div>`}</li>`},"card");return n`<div class="pl pl--real pa-pl">${D()}
    <section class="pa-card pa-pl__hero" aria-labelledby="page-title" style="${`--lvl:var(--lvl-${e})`}">
      <div class="pa-pl__id">
        <span class="pa-pl__av">${_}</span>
        <div class="pa-pl__t">
          <h1 class="pa-pl__name" id="page-title" tabindex="-1" title="${r}">${r}</h1>
          <a class="pa-pl__lvl" href="#/vip" aria-label="${`Уровень VIP ${i.name}. Открыть VIP-клуб`}">${U(e,22,{label:!1})}<span>${i.name}</span></a>
          ${s.since?n`<span class="pa-pl__since">на RubUP с ${c.date(s.since,!0)}</span>`:""}
        </div>
      </div>
      <div class="pa-pl__stats" aria-label="Статистика игрока за 30 дней">
        ${x("Оборот",$?v(Number($.turnover)||0):W,"для уровня VIP")}
        ${x("Игр сыграно",$?c.num(p):W,ns?`любимая: ${ns.name}`:$?"за 30 дней":"")}
        ${x("Выигрышей",$?c.num(m):W,$&&p?`${c.num(Math.round(100*m/p))}${N}% раундов`:"")}
        ${k?x("Лучший выигрыш",v(Number(k.win)),Ss,"pa-stat--best",j?n`<span class="${h("pa-stat__art",I?.img&&"is-gift")}" aria-hidden="true"><img src="${j}" alt="" width="40" height="40" loading="lazy" decoding="async" draggable="false"></span>`:""):x("Лучший выигрыш",w?v(Number(w.win)):W,w?H.name:$?"пока нет":"","pa-stat--best",w&&H.thumb?n`<span class="pa-stat__art" aria-hidden="true"><img src="${H.thumb}" alt="" width="40" height="40" loading="lazy" decoding="async"></span>`:"")}
      </div>
      ${$?"":n`<p class="pa-note">${z("info",{size:16})}<span>Статистика сейчас недоступна</span></p>`}
    </section>
    <section class="pa-sec pa-big pa-pl__big" aria-labelledby="pl-real-h">
      <div class="pa-sec__hd"><h2 class="pa-sec__h" id="pl-real-h">Крупные выигрыши <span class="pa-sec__per">от 1${N}000${N}₽ за 30 дней</span></h2></div>
      ${l.length?n`<ul class="pa-big__row list-reset">${l.slice(0,10).map(Is)}</ul>`:n`<p class="pa-note pa-note--plain">Выигрышей от 1${N}000${N}₽ за последние 30 дней пока нет.</p>`}
    </section>
  </div>`}o(na,"paPlayer");
