var L=Object.defineProperty;var a=(s,t)=>L(s,"name",{value:t,configurable:!0});import*as m from"../ui.js";import{bonusScene as R}from"../components/bonus-scene.js";import{request as E}from"../api.js";import{isReal as C}from"../api.js";import{demoRequest as D}from"./_ticket-tour-demo.js?v=TICKETTOUR1003";import{PRIZES as g}from"../data/ticket-tour-prizes.js?v=TTPRICE1006";const{html:n,icon:o,btn:k}=m,p=" ",S="(min-width: 1024px)",v=a(s=>new URL(`../../${s}`,import.meta.url).href,"ART"),z=a(()=>{try{const s=window.Telegram?.WebApp?.initData;return typeof s=="string"&&s.trim().length>0}catch{return!1}},"inTelegram");export const deskGuest=a(()=>!z()&&typeof matchMedia=="function"&&matchMedia(S).matches,"deskGuest");export function watchDesk(s){if(typeof matchMedia!="function")return()=>{};const t=matchMedia(S),e=a(()=>{try{s()}catch{}},"h");return t.addEventListener?.("change",e),()=>t.removeEventListener?.("change",e)}a(watchDesk,"watchDesk");export function loginBtn(s,t,e=""){return k({label:t,variant:"primary",size:"xl",icon:"telegram",href:`#/login?next=${encodeURIComponent(s)}`,cls:e,attrs:{"data-auth-open":"","data-next":s}})}a(loginBtn,"loginBtn");const f=[{tier:"week",title:"Каждую неделю",name:"Приз недели",model:"Откроется после входа",rub:0,need:5e3,img:"img/fair1020/lockbox-512.webp",when:"Итоги раз в неделю",locked:!0},{tier:"day",title:"Каждый день",name:"Eternal Rose",model:"Purple Bloom",rub:5e3,need:1e3,img:"nft/models/EternalRose/purplebloom.webp",when:"Итоги раз в сутки"},{tier:"hour",title:"Каждый час",name:"Алмаз",model:"",rub:110,need:50,img:"nft/standard/md/TgDiamond.webp",when:"Итоги в начале каждого часа"}],$=a(s=>`${Math.round(Number(s)||0).toLocaleString("ru-RU")}${p}₽`,"rub");function N(s){return n`<article class="${m.cx("rf-card",`rf-card--${s.tier}`,"rf3","sga-rf__card",s.locked&&"is-locked")}">
    <div class="rf3__top"><h3 class="rf3__h">${s.title}</h3></div>
    <span class="rf3__art" aria-hidden="true"><img src="${v(s.img)}" alt="" width="512" height="512" loading="eager" fetchpriority="low" decoding="async"></span>
    <div class="rf3__prize"><b class="rf3__name">${s.name}</b>${s.model?n`<span class="rf3__model">${s.model}</span>`:""}</div>
    ${s.rub?n`<span class="rf3__rub num">${$(s.rub)}</span>`:""}
    <p class="rf3__when">${s.when}</p>
    ${k({label:`Пополнить от ${$(s.need)}`,variant:"primary",href:`#/login?next=${encodeURIComponent("/bonuses")}`,cls:"rf3__go sga-rf__go",ariaLabel:`Войти и пополнить от ${$(s.need)}`,attrs:{"data-auth-open":"","data-next":"/bonuses"}})}
  </article>`}a(N,"raffleCard");const I=[{id:"rb",title:"Рейкбек",cond:"процент с каждой ставки",say:"Растет с уровнем VIP"},{id:"cb",title:"Кэшбек",cond:"с проигрыша за неделю",say:"Возврат раз в неделю"},{id:"fr",title:"Друзья",cond:"с игры друзей",say:"Друг играет, доход вам"},{id:"st",title:"Стейкинг",cond:"доход каждый день",say:"Процент на ваш баланс"}];function j(s,t){return n`<article class="p3-bt p3-bt--${s.id} p3-bt--guest" aria-labelledby="sga-bc-${s.id}" style="${`--i:${t}`}">
    <span class="p3-bt__art" aria-hidden="true">${R(s.id,{className:"p3-bt__img",sizes:"(min-width: 1920px) 320px, 270px"})}</span>
    <div class="p3-bt__txt">
      <h3 class="p3-bt__t" id="sga-bc-${s.id}">${s.title}</h3>
      <p class="p3-bt__c"><span>${s.cond}</span></p>
      <p class="p3-bt__say">${s.say}</p>
    </div>
  </article>`}a(j,"dailyCard");export function guestRafflesHtml(){return n`<section class="rf sga-rf" aria-labelledby="sga-rf-h">
      <div class="rf__head"><div class="rf__title"><h2 class="rf__h" id="sga-rf-h">Розыгрыши</h2>
        <p class="rf__sub">Пополните от суммы розыгрыша, пока идет раунд. Одно пополнение участвует сразу в${p}нескольких</p></div></div>
      <div class="rf__list" data-n="${f.length}">${f.map(N)}</div>
    </section>`}a(guestRafflesHtml,"guestRafflesHtml");export function guestTopupHtml(){return n`<section class="sga-tb" aria-labelledby="sga-tb-h">
      <div class="sga-tb__copy">
        <h2 class="sga-tb__h" id="sga-tb-h">Бонусы за пополнение</h2>
        <p class="sga-tb__p">Ваши акции появятся после входа</p>
        <ul class="sga-tb__list list-reset">
          <li>${o("gift",{size:20})}<span>Подарок Telegram за пополнение</span></li>
          <li>${o("percent",{size:20})}<span>Промокоды на бонус к пополнению</span></li>
          <li>${o("ticket",{size:20})}<span>Участие в розыгрышах</span></li>
        </ul>
      </div>
      <span class="sga-tb__art" aria-hidden="true"><img src="${v("img/promo/topup-stage.webp")}" alt="" width="1043" height="820" loading="eager" fetchpriority="low" decoding="async"></span>
    </section>`}a(guestTopupHtml,"guestTopupHtml");export function bonusesGuestHtml(){return n`<div class="sga-bn" data-sga-bn>
    <section class="sga-join" aria-labelledby="sga-join-h">
      <div class="sga-join__copy">
        ${""}
        <h2 class="sga-join__h" id="sga-join-h">Розыгрыши каждый час, бонусы каждый день</h2>
        <p class="sga-join__p">Подарки Telegram и NFT за пополнение, кэшбек с проигрыша, рейкбек со ставок и доход с игры друзей. Аккаунт тот же, что в${p}мини-приложении @rubup.</p>
      </div>
      <div class="sga-join__cta">${loginBtn("/bonuses","Войти и участвовать","sga-join__btn")}<small>Вход через Telegram</small></div>
      <ol class="sga-steps list-reset" aria-label="Как участвовать">
        <li><b class="sga-steps__n">1</b><span><strong>Войдите</strong> через Telegram</span></li>
        <li><b class="sga-steps__n">2</b><span><strong>Пополните</strong> баланс одним платежом</span></li>
        <li><b class="sga-steps__n">3</b><span><strong>Участвуйте</strong> в розыгрышах и забирайте бонусы</span></li>
      </ol>
    </section>
    <section class="rf sga-rf" aria-labelledby="sga-rf-h">
      <div class="rf__head"><div class="rf__title"><h2 class="rf__h" id="sga-rf-h">Розыгрыши</h2>
        <p class="rf__sub">Пополните баланс от суммы розыгрыша, пока идет раунд. Один игрок, один шанс, одно пополнение участвует сразу в${p}нескольких.</p></div></div>
      <div class="rf__list" data-n="${f.length}">${f.map(N)}</div>
    </section>
    <div class="bn-rail"><section class="p-bonus p3-bg sga-bc" aria-labelledby="sga-bc-h">${""}
      <div class="p3-sec"><h2 class="p3-sec__h" id="sga-bc-h">Бонусы каждый день</h2>
        <a class="p3-sec__go" href="#/vip">VIP-клуб${o("chevron-right",{size:16})}</a></div>
      <div class="p3-bg__grid">${I.map(j)}</div>
    </section></div>
    <section class="sga-tb" aria-labelledby="sga-tb-h">
      <div class="sga-tb__copy">
        <h2 class="sga-tb__h" id="sga-tb-h">Бонусы за пополнение</h2>
        <p class="sga-tb__p">Акции меняются: ваши личные предложения появятся здесь после входа.</p>
        <ul class="sga-tb__list list-reset">
          <li>${o("gift",{size:20})}<span>Подарок Telegram в инвентарь за пополнение по акции</span></li>
          <li>${o("percent",{size:20})}<span>Промокоды на бонус к пополнению</span></li>
          <li>${o("ticket",{size:20})}<span>Билеты турнира за каждое пополнение</span></li>
        </ul>
      </div>
      <span class="sga-tb__art" aria-hidden="true">${""}<img src="${v("img/promo/topup-stage.webp")}" alt="" width="1043" height="820" loading="eager" fetchpriority="low" decoding="async"></span>
    </section>
  </div>`}a(bonusesGuestHtml,"bonusesGuestHtml");export const SITE=document.documentElement.classList.contains("rb-site"),PC_MQ=typeof matchMedia=="function"?matchMedia("(min-width: 1024px)"):{matches:!1},pcSite=a(()=>SITE&&PC_MQ.matches,"pcSite");export function watchPc(s){if(!SITE||!PC_MQ.addEventListener)return()=>{};const t=a(()=>{try{s()}catch{}},"h");return PC_MQ.addEventListener("change",t),()=>PC_MQ.removeEventListener("change",t)}a(watchPc,"watchPc");const x=a(s=>Number.isFinite(Number(s))?Math.max(0,Math.trunc(Number(s))):0,"ttN"),T=a(s=>{const t=x(s),e=t>=1e6?1e5:t>=1e5?5e4:t>=1e4?5e3:1e3;return Math.max(e,Math.ceil(t/e)*e)},"ttNice");export const ttPool=a(()=>{const s=g.places.reduce((t,e)=>t+(e.rub?T(e.rub):0),0)+g.groups.reduce((t,e)=>t+x(e.count)*x(e.rub_to),0);return s>=1e6?Math.floor(s/1e5)*1e5:T(s)},"ttPool"),ttTotal=a(()=>g.places.length+g.groups.reduce((s,t)=>s+x(t.count),0),"ttTotal");const P=a(s=>new URL(`../../nft/models/${s}.webp`,import.meta.url).href,"MODEL"),h=a(s=>String(s).padStart(2,"0"),"two");export function ttScene(){const s=a((t,e,i)=>`<img class="${t}" src="${P(e)}" alt="" width="512" height="512" loading="eager"${i?"":' fetchpriority="low"'} decoding="async">`,"im");return m.raw('<i class="hx-core"></i>'+s("hx-sat hx-sat--back hx-sat--flip hx-sat--cat1","ScaredCat/meowdas")+s("hx-sat hx-sat--back hx-sat--cat2","ScaredCat/vapurr")+`<i class="hx-floor"></i><span class="hx-stand"><i class="hx-stand__side"></i><i class="hx-stand__band"></i><i class="hx-stand__top"></i></span><span class="hx-main">${s("hx-main__pepe","PlushPepe/sunset",!0)}<i class="hx-lid hx-lid--l"></i><i class="hx-lid hx-lid--r"></i>${s("hx-main__gl","DurovsGlasses/lovestruck",!0)}</span>`+s("hx-sat hx-sat--near hx-sat--gl1","DurovsGlasses/finishline")+s("hx-sat hx-sat--near hx-sat--gl2","DurovsGlasses/theseeker")+[1,2,3,4].map(t=>`<i class="hx-spark hx-spark--${t}"></i>`).join(""))}a(ttScene,"ttScene");export function ttCells(s,t="p3tm"){const e=Math.max(0,Math.floor(Number(s)||0)),i=Math.floor(e/86400),r=Math.floor(e/3600)%24,l=Math.floor(e/60)%60,c=e%60,d=a((_,b,u)=>`<span class="${t}__b" data-k="${_}"><b class="num">${b}</b><small>${u}</small></span>`,"b");return m.raw(d("d",i,"дн")+d("h",h(r),"час")+d("m",h(l),"мин")+d("s",h(c),"сек"))}a(ttCells,"ttCells");export function setCells(s,t){const e=Math.max(0,Math.floor(Number(t)||0)),i=a((r,l)=>{const c=s.querySelector(`[data-k="${r}"] b`);c&&c.textContent!==l&&(c.textContent=l)},"put");i("d",String(Math.floor(e/86400))),i("h",h(Math.floor(e/3600)%24)),i("m",h(Math.floor(e/60)%60)),i("s",h(e%60))}a(setCells,"setCells");export function siteHeroHtml({guest:s=!1}={}){return n`<section class="p3h p3h6" aria-labelledby="p3h-h">
    <div class="hx-banner p3h__bg" aria-hidden="true"><i class="hx-shade"></i><div class="hx-scene p3h__scene">${ttScene()}</div></div>
    <div class="p3h__copy">
      <h2 class="p3h__h" id="p3h-h">Розыгрыш <span class="p3h__n">${ttTotal()}${p}NFT</span></h2>
      <p class="p3h__pool">Призы на <b class="num">${$(ttPool())}</b></p>
      ${s?n`<p class="p3h__sub">Билеты за пополнение, кейсы и${p}друзей. Больше билетов, выше место</p>`:n`<div class="p3tm" role="timer" aria-label="До конца розыгрыша" data-p3-tt hidden>${ttCells(0)}</div><p class="p3h__sub" data-p3-tt-sub>Билеты за пополнение, кейсы и${p}друзей. Больше билетов, выше место</p><p class="p3h__me" data-p3-me hidden></p>`}${""}
      <a class="btn btn--primary p3h__go" href="#/tournaments"><span>${s?"Подробнее":"Участвовать"}</span>${o("chevron-right",{size:18})}</a>
    </div>
  </section>`}a(siteHeroHtml,"siteHeroHtml");export function mountTtTimer(s){const t=s?.querySelector?.("[data-p3-tt]");if(!t)return()=>{};if(C()&&(()=>{try{return localStorage.getItem("rubup.authReal")!=="true"}catch{return!1}})())return()=>{};let e=0,i=!1;return(C()?E("GET","/ticket-tour/state"):D("GET","state")).then(r=>{const l=r?.tournament||{};if(i||!t.isConnected||r?.version!==1||l.status!=="active"||!l.end_at)return;const c=Date.parse(String(l.end_at).replace(/(\.\d{3})\d+/,"$1")),d=Number(r.server_time)>0?Number(r.server_time)*1e3-Date.now():0;if(!Number.isFinite(c))return;const _=a(()=>{if(!t.isConnected){clearInterval(e);return}setCells(t,(c-Date.now()-d)/1e3)},"tick");_(),t.hidden=!1,e=setInterval(_,1e3);const b=s.querySelector("[data-p3-tt-sub]");b&&(b.hidden=!0);const u=s.querySelector("[data-p3-me]"),y=Number(r.me?.tickets)||0,w=Number(r.me?.place)||0,M=Number(r.me?.participants)||0;u&&y>0&&(m.render(u,n`Мои билеты <b class="num">${y.toLocaleString("ru-RU")}</b>${w?n` · место <b class="num">${w.toLocaleString("ru-RU")}</b>${M?` из ${M.toLocaleString("ru-RU")}`:""}`:""}`),u.hidden=!1)}).catch(()=>{}),()=>{i=!0,clearInterval(e)}}a(mountTtTimer,"mountTtTimer");
