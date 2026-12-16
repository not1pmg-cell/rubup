var I=Object.defineProperty;var o=(e,t)=>I(e,"name",{value:t,configurable:!0});import{repaintKeepingRaffles as W}from"./_raffle-currency.js?h=c8fa84448d";var G=Object.defineProperty,n=o((e,t)=>G(e,"name",{value:t,configurable:!0}),"a");import*as u from"../ui.js";import{ensureCss as U,renderTurn as K,errorView as J}from"./_account-kit.js";import{account as Q,onAccount as X,DEMO as v}from"./_account-data.js";import*as b from"./_bonus-tiles.js";import{topupBonus as R,bindTopupBonus as Y,markBonusesSeen as k}from"./_topup-bonus.js";import{heroPromoHtml as Z,mountHeroPromo as ee,ensureHeroPromoCss as te}from"../components/hero-promo.js";import{rafflesHtml as x,mountRaffles as se,ensureRafflesCss as ae,loadRaffles as ne}from"./_raffles.js?v=hbc0db13f53";import{decodeRenderedArt as re}from"../components/_decoded-art.js";import{mountMiniProfileViewport as oe}from"./_mini-profile-viewport.js";import{watchDesk as ie,bonusesGuestHtml as le,pcSite as f,mountTtTimer as pe}from"./_site-guest-a.js?v=hc677a7c961";import{promoCardHtml as A,mountPromoCard as ue,ensurePromoCardCss as ce}from"./_promo-card.js?v=h0ad0cc745c";import{vipMedal as de,VIP as E}from"../vip-medal.js";import*as c from"./_site-bonus5.js?v=ha1024c7eb3";import{guestRafflesHtml as me,guestTopupHtml as fe}from"./_site-guest-a.js?v=hc677a7c961";const{html:d,qs:m,on:Le,btn:be}=u,y=new URL("../../css/pages/bonuses.css?v=BONUSTAB1005-m1119",import.meta.url).href,L=n(()=>d`<h1 class="sr-only" id="page-title" tabindex="-1">Бонусы</h1>`,"HEAD_SR");let r=null;function T(){if(document.querySelector(`link[data-bonuses-css="${y}"]`))return;const e=document.createElement("link");e.rel="stylesheet",e.href=y,e.dataset.bonusesCss=y,document.head.appendChild(e)}o(T,"te"),n(T,"pageCss");const $=n(()=>d`<div class="bn-hero" data-hero-promo-wrap>${Z({slides:["tournament"],tournament:{tickets:!0,name:"Турнир по билетам"},autoplay:0,headingLevel:2,label:"Розыгрыш NFT"})}</div>`,"banner"),he=n(()=>d`<section class="bn-guest"><h2 class="bn-guest__h">Розыгрыши и бонусы</h2>
        <p class="bn-guest__p">Войдите через Telegram, чтобы участвовать в розыгрышах NFT и получать бонусы за пополнение.</p>
        ${be({label:"Войти",variant:"primary",href:"#/login",attrs:{"data-auth-open":""}})}</section>${document.documentElement.classList.contains("rb-site")?b.guestRailPhone():""}`,"guestOld"),B=n(()=>f()?le():he(),"guestPart");function M(e){const t=m(".acc.bn > .bn-guest, .acc.bn > [data-sga-bn]",e);!t||!e.isConnected||e.dataset.page!=="bonuses"||t.hasAttribute("data-sga-bn")!==f()&&t.replaceWith(u.frag(B()))}o(M,"ne"),n(M,"swapGuest");const Te=n(()=>d`<section class="p3b-promo" aria-labelledby="p3b-promo-h">
    <div class="p3b-promo__copy"><h2 class="p3b-promo__h" id="p3b-promo-h">Есть промокод?</h2>
      <p class="p3b-promo__p">Коды из постов @rubup и от блогеров</p></div>
    ${A()}
  </section>`,"promoHtml");function O(){if(!r?.a)return"";const e=b.vipPath(r),t=n(s=>(E[s]||E.novice).name,"nm"),a=e.next?Math.max(0,(Number(e.next.from)||0)-(Number(e.t)||0)):0;return d`<a class="p3b-vip" href="#/vip" style="${`--lvl:var(--lvl-${e.key})`}">
    <span class="p3b-vip__coin" aria-hidden="true">${de(e.key,56,{label:!1})}</span>
    <span class="p3b-vip__t"><small>VIP-статус</small><b>${t(e.key)}</b></span>
    <span class="p3b-vip__bar">
      <span class="p3b-vip__row"><span>Оборот <b class="num">${u.money(e.t,{reward:!0})}</b></span>${e.next?d`<span>до ${t(e.next.key)} <b class="num">${u.money(a,{reward:!0})}</b></span>`:d`<span>Высший уровень</span>`}</span>
      <i class="p3b-vip__track"><i style="${`width:${Math.max(2,e.p*100).toFixed(1)}%`}"></i></i>
    </span>
    <span class="p3b-vip__go">VIP-клуб${u.icon("chevron-right",{size:18})}</span>
  </a>`}o(O,"ie"),n(O,"vipStrip");const _=n(()=>document.documentElement.classList.contains("rb-site"),"SB6"),ge=n(()=>[["d","0","дн"],["h","00","час"],["m","00","мин"],["s","00","сек"]].map(([e,t,a])=>`<span class="p3tm__b" data-k="${e}"><b class="num">${t}</b><small>${a}</small></span>`).join(""),"TT_CELLS"),Be=n(()=>u.raw(String($()).replace('<div class="hx-actions">',`<div class="p3tm p3tm--ph" role="timer" aria-label="До конца розыгрыша" data-p3-tt hidden>${ge()}</div><div class="hx-actions">`)),"bannerTt");
function mountBonusShortcuts(host) {
  if (!document.documentElement.classList.contains("rb-site") || !P.matches) return;

  const header = host.querySelector(".sb5-head");
  if (!header || header.querySelector(".sb5-shortcuts")) return;

  const shortcuts = document.createElement("nav");
  shortcuts.className = "sb5-shortcuts";
  shortcuts.setAttribute("aria-label", "Разделы бонусов");
  const destinations = [
    {heading: "#sb5-promo-h", section: ".sb5-promo", action: ".pcd__in:not([disabled]), .sb5-promo__login"},
    {heading: "#sb5-cards-h, #sb5-gcards-h", section: ".sb5-sec--cards"},
  ];

  for (const destination of destinations) {
    const heading = host.querySelector(destination.heading);
    if (!heading?.closest(destination.section)) continue;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = heading.textContent.trim();
    button.setAttribute("aria-controls", heading.id);
    button.addEventListener("click", () => {
      const currentHeading = host.querySelector(destination.heading);
      const section = currentHeading?.closest(destination.section);
      if (!section) {
        button.remove();
        if (!shortcuts.childElementCount) shortcuts.remove();
        return;
      }

      currentHeading.tabIndex = -1;
      const action = destination.action ? section.querySelector(destination.action) : null;
      section.scrollIntoView({block: "start", behavior: "instant"});
      (action ?? currentHeading).focus({preventScroll: true});
    });
    shortcuts.append(button);
  }

  if (shortcuts.childElementCount) header.append(shortcuts);
}

function q(){if(!r||r.guest)return d`<div class="acc profile bn p3b sb5" data-sb5>${c.headHtml()}
    ${fe()}${f()?me():""}
    <div class="sb5-duo">${c.promoHtml("",{guest:!0})}${c.dailyHtml(null,{guest:!0})}</div>
    ${c.guestCardsHtml()}</div>`;const e=R(String(r.me.tg_id),{me:r.me,profile:!1});return d`<div class="acc profile bn p3b sb5" data-sb5>
    ${c.headHtml()}
    ${String(e)?d`<div class="bn-topup">${e}</div>`:""}
    ${v?"":c.rafflesSub(x(r.rf))}
    <div class="sb5-duo">${c.promoHtml(A())}${c.dailyHtml(r.free)}</div>
    <div class="bn-rail" data-p3-rail>${b.bonusRail(r,{title:"Ваши бонусы",grid:c.cards})}</div>
  </div>`}o(q,"le"),n(q,"siteMarkup");function S(e){return f()||_()?q(e):!r||r.guest?d`${L()}<div class="acc profile bn">${$()}
      ${B()}</div>`:d`${L()}<div class="acc profile bn">
    ${$()}
    <div class="bn-topup">${R(r.me.tg_id,{me:r.me,profile:!0})}</div>
    ${v?"":x(r.rf)}
    <div class="bn-rail">${b.bonusRail(r,{title:"Ваши бонусы"})}</div>
  </div>`}o(S,"P"),n(S,"markup");async function H(e,t){const a=K(e,"bonuses");te(),ae(),T(),(f()||_())&&ce();try{if(await U(["account","profile",...v?[]:["wallet"]]),!t.state.authed){if(a())return;r={guest:!0},u.render(e,S(t)),mountBonusShortcuts(e),f()&&await C(e);return}const[s,l,p,i,g]=await Promise.all([t.api.me(),Q(t),t.api.vipLevels().catch(()=>null),v?null:ne().catch(()=>null),f()||_()?c.loadFree():null]);if(a())return;r={me:s,a:l,levels:p,rf:i,free:g},v||(k(s),window.dispatchEvent(new Event("rubup:bonuses-seen"))),w(e,t),await C(e)}catch(s){if(a())return;r=null,u.render(e,J(u.pageHead({title:"Бонусы"}),s))}}o(H,"renderSite"),n(H,"renderSite");async function C(e){const t=!e.classList.contains("page-preparing")&&document.querySelector(".rl:not(.is-hidden)")?window.RubupLoader?.show?.():null;try{for(const a of e.querySelectorAll(".rf-card__art img, .hp__art img, .rf3__art img, .p3h__scene img"))a.fetchPriority="high";await re({querySelectorAll:n(a=>[...e.querySelectorAll(a)].filter(s=>!s.closest("details:not([open])")&&!s.closest(".rf-face,.rf-w__ava")),"querySelectorAll")},{budget:4e3})}catch{}finally{t?.close()}}o(C,"k"),n(C,"holdArt");function w(e,t,{part:a=!1}={}){const s=a&&f()&&r&&!r.guest?m("[data-p3-rail]",e):null;if(s){u.render(s,b.bonusRail(r,{title:"Ваши бонусы",grid:m("[data-sb5]",e)?c.cards:!0}));const p=m(".p3b-vip",e),i=O();p&&i&&p.replaceWith(u.frag(i));return}const l=m(".p-bc__rail",e)?.scrollLeft||0;u.render(e,S(t)),mountBonusShortcuts(e),e.__bnRailOff?.(),e.__bnRailOff=b.armRail(e,{x:l})}o(w,"_"),n(w,"paint");function N(e,t){const a=[],s=r;if(!s)return()=>{};a.push(oe());const l=n(()=>r===s&&e.isConnected&&e.dataset.page==="bonuses","alive"),p=n(()=>{const i=m(".topbar__topup");i?i.click():t.navigate("/wallet?tab=deposit")},"deposit");return a.push(ee(m("[data-hero-promo-wrap]",e))||(()=>{})),m(".p3h, [data-p3-tt]",e)&&a.push(pe(e)),!s.guest&&m("[data-sb5-daily]",e)&&a.push(c.mountDaily(e,{isAlive:l})),!s.guest&&m("[data-promo-card]",e)&&a.push(ue(e,t,{isAlive:l})),s.guest&&a.push(ie(()=>M(e))),s.guest||(v||a.push(se(e,{deposit:p,isAlive:l,pre:s.rf})),s.rf=null,a.push(Y(e,{uid:n(()=>s.me.tg_id,"uid"),me:n(()=>s.me,"me"),isAlive:l,navigate:t.navigate,deposit:p,..._()?{fill:n(()=>p(),"fill"),uid:n(()=>String(s.me.tg_id),"uid")}:{},update:n(i=>{Object.assign(s.me,{topup5x:i.topup5x,topup_promos:i.topup_promos}),k(s.me),window.dispatchEvent(new Event("rubup:bonuses-seen"))},"update")})),a.push(b.mountBonus(e,t,{state:n(()=>r,"state"),repaint:n(()=>{l()&&w(e,t,{part:!0})},"repaint")})),a.push(X(i=>{r===s&&(s.a=i)}))),a.push(()=>{e.__bnRailOff?.(),e.__bnRailOff=null,u.closeAllModals()}),()=>a.forEach(i=>{try{i()}catch{}})}o(N,"A"),n(N,"mountOnce");function V(e,t){if(!r||r.guest)return H(e,t);const a=scrollY;W(e,()=>w(e,t)),window.scrollTo(0,a)}o(V,"currencySite"),n(V,"currencySite");const ve={render:H,mount:N,onCurrency:V},h=new WeakMap;let z;const P=matchMedia("(min-width: 1024px)");function D(){return _()&&!P.matches}o(D,"usesMiniBonuses");export async function render(e,t){const a=D(),s={useMini:a,page:null};h.set(e,s);const l=a?await(z??=import("./bonuses-mini.js?h=2dea2afd34").catch(p=>{throw z=null,p})):ve;h.get(e)===s&&(s.page=l,await l.render(e,t))}o(render,"render");export function mount(e,t){let a=h.get(e);if(!a?.page)return()=>{};let s=a.page.mount(e,t),l=0,p=!1;const i=o(()=>!p&&e.isConnected&&e.dataset.page==="bonuses","alive"),g=o(async()=>{if(!i()||h.get(e)?.useMini===D())return;const F=++l;s(),s=o(()=>{},"off");try{await render(e,t)}catch(j){console.error("[bonuses] viewport render failed",j);return}!i()||F!==l||(a=h.get(e),s=a?.page?.mount(e,t)||(()=>{}))},"resize");return P.addEventListener("change",g),window.addEventListener("resize",g),()=>{p=!0,P.removeEventListener("change",g),window.removeEventListener("resize",g),s(),h.delete(e)}}o(mount,"mount");export function onCurrency(e,t){return h.get(e)?.page?.onCurrency(e,t)}o(onCurrency,"onCurrency");
