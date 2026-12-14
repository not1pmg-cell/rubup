var fe=Object.defineProperty;var s=(o,i)=>fe(o,"name",{value:i,configurable:!0});import{tournamentsSoon as be}from"../data/tournaments-soon.js";import{html as d,raw as p,esc as B,cx as G,qs as f,qsa as Z,uniqId as he}from"../ui-core.js";import{icon as c}from"../icons.js";import*as P from"../ui.js";import*as b from"../api.js";import*as w from"../store.js";const Q=new URL("../../img/",import.meta.url).href,ee=(globalThis.rubupH||String)(new URL("../../css/components/auth-modal.css",import.meta.url).href),ae=b.APP_BOT_URL,ge="rubup-logo-sm-87119fd1c8c7.webp";let I=null;function j(){if(I)return I;let o=Array.from(document.querySelectorAll('link[rel="stylesheet"]')).find(i=>i.href===ee);return o&&o.sheet?I=Promise.resolve():(o||(o=document.createElement("link"),o.rel="stylesheet",o.href=ee,o.dataset.authModal="",document.head.appendChild(o)),I=new Promise(i=>{o.addEventListener("load",i,{once:!0}),o.addEventListener("error",i,{once:!0}),setTimeout(i,2500)}),I)}s(j,"ensureCss"),j();const _e=s(()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"reduced"),ve=[["/wallet","«Кошелек»"],["/profile","«Профиль»"],["/gifts","«Подарки»"],["/friends","«Друзья»"],["/vip","«VIP-клуб»"],["/tournaments","«Турниры»"],["/game/","игру"],["/games","каталог игр"],["/fair","«Честную игру»"]];export function safeNext(o){const i=String(o||"");return i.startsWith("/")&&!i.startsWith("//")&&!i.startsWith("/login")?i:null}s(safeNext,"safeNext");export function reasonFor(o){const i=o&&ve.find(([v])=>o.startsWith(v))?.[1];return i?`Чтобы открыть ${i}, войдите`:null}s(reasonFor,"reasonFor");const R={tg:'<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.9 11.36 17.73 6.4c.6-.22 1.12.14.93 1.04l-2.18 10.3c-.16.73-.6.9-1.2.56l-3.33-2.46-1.6 1.55c-.18.18-.33.33-.68.33l.24-3.4 6.2-5.6c.27-.24-.06-.37-.42-.13l-7.66 4.82-3.3-1.03c-.72-.22-.73-.72.15-1.06z"/></svg>',monitor:'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M8.5 20h7M12 16.5V20"/></svg>'};function $e(){const o=s((i,v)=>`<img class="am-art__gift am-art__gift--${v}" src="${Q}gift-${i}.webp" alt="" decoding="async" draggable="false">`,"gift");return p(`<div class="am-art" aria-hidden="true">
    <span class="am-art__rays"></span>
    <span class="am-art__dots"></span>
    <img class="am-art__logo" src="${Q}${ge}" alt="" width="104" height="38" decoding="async" draggable="false">
    <span class="am-art__orbit"><i></i><i></i></span>
    <span class="am-art__halo"></span>
    ${o("DurovsCap",1)}${o("AstralShard",2)}${o("MoonPendant",3)}${o("PerfumeBottle",4)}${o("MiniOscar",5)}
    <span class="am-art__spark am-art__spark--1">${c("sparkle",{size:16})}</span>
    <span class="am-art__spark am-art__spark--2">${c("sparkle",{size:12})}</span>
    <span class="am-art__spark am-art__spark--3">${c("star",{size:10})}</span>
    <span class="am-art__hero-wrap"><img class="am-art__hero" src="${Q}promo/xl/SignetRing.webp" alt="" width="760" height="650" decoding="async" draggable="false"></span>
    <span class="am-art__shadow"></span>
    <span class="am-art__sync">
      <span class="am-art__sync-i am-art__sync-i--tg">${R.tg}</span>
      <span class="am-art__sync-arrows">${c("sbp",{size:16})}</span>
      <span class="am-art__sync-i am-art__sync-i--web">${R.monitor}</span>
      <span class="am-art__sync-t">Общий баланс</span>
    </span>
    <span class="am-art__cap"><b>Один аккаунт</b><span>сайт и Telegram</span></span>
  </div>`)}s($e,"artHtml");const H=s((o,i,v,l="am-title")=>p(`<h${o} class="${l}" id="${i}" tabindex="-1">${B(v)}</h${o}>`),"H"),F=s(()=>p('<span class="am-spin" aria-hidden="true"></span>'),"spinner");function te(o,i={}){const v=i.variant||"modal",l=he("am"),u={title:`${l}-title`,sub:`${l}-sub`,status:`${l}-status`},k=i.headingLevel||2,e={step:w.get().authed?"done":"choose",fresh:!!i.fresh,phase:"idle",alert:null,mode:b.authMode,bot:null,soon:!1,methods:null,via:null,link:null,expiresAt:0,seen:!1,flow:null,userCancel:!1,destroyed:!1},x=safeNext(i.next),M=i.reason??reasonFor(x);o.innerHTML=String(d`<div class="${G("am",`am--${v}`)}" data-am-root>
    ${$e()}
    <div class="am-main" data-am-main></div>
  </div>`);const _=f("[data-am-root]",o),m=f("[data-am-main]",o);function T(){const a=e.alert,t=e.phase==="prepare",n=p(' target="_blank" rel="noopener"');return e.soon?d`<div class="am-body">
        <div class="am-head">
          ${H(k,u.title,"Вход в RubUP")}
          <p class="am-sub" id="${u.sub}">Тот же аккаунт и баланс, что в <span class="am-nw">мини-приложении <b>@rubup</b></span></p>
        </div>
        <button type="button" class="am-tg" data-am="tg" aria-disabled="true" aria-describedby="${u.sub}">
          <span class="am-tg__logo">${p(R.tg)}</span>
          <span class="am-tg__label">Вход скоро</span>
          <span class="am-tg__end">${c("clock",{size:20})}</span>
        </button>
        <p class="am-note">${c("info",{size:16})}<span>Вход на сайте откроется совсем скоро. Пока играйте в мини-приложении, там тот же аккаунт. <a class="am-link" href="${ae}"${n}>Открыть @rubup</a></span></p>
      </div>
      ${E()}`:d`<div class="am-body">
      <div class="am-head">
        ${H(k,u.title,"Вход в RubUP")}
        <p class="am-sub" id="${u.sub}">Тот же аккаунт и баланс, что в <span class="am-nw">мини-приложении <b>@rubup</b></span></p>
      </div>
      ${M&&!a?d`<p class="am-reason">${c("lock",{size:15})}<span>${M}</span></p>`:""}
      ${a?d`<div class="${G("am-alert",a.code==="cancelled"&&"am-alert--info")}" role="alert">
        ${c("info",{size:18})}<div><b>${a.title}</b><span>${a.text}</span>
        ${a.code==="admin"||a.code==="unavailable"?d`<a class="am-alert__link" href="${ae}"${n}>Открыть @rubup${c("external",{size:13})}</a>`:""}
        ${a.code==="forbidden"?d`<a class="am-alert__link" href="${b.SUPPORT_URL}"${n}>Написать в поддержку${c("external",{size:13})}</a>`:""}</div>
      </div>`:""}
      <button type="button" class="am-tg" data-am="tg"${t?p(' aria-busy="true" aria-disabled="true"'):""} aria-describedby="${u.sub}">
        <span class="am-tg__logo">${p(R.tg)}</span>
        <span class="am-tg__label" data-am-tg-label>${t?"Открываем Telegram…":"Войти через Telegram"}</span>
        <span class="am-tg__end" data-am-tg-end>${t?F():c("chevron-right",{size:20})}</span>
      </button>
      <p class="am-note">${c("shield",{size:16})}<span>${h()?d`Без пароля и кодов: подтвердите вход в боте <b>@${A()}</b>`:"Без пароля и кодов, подтверждение в Telegram"}</span></p>
      ${h()&&D()?d`<button type="button" class="am-alt" data-am="tg-oidc">Войти через окно Telegram</button>`:""}
    </div>
    ${E()}`}s(T,"chooseHtml");function E(){const a=p(' target="_blank" rel="noopener"');return d`<p class="am-legal"><span class="am-18" aria-hidden="true">18+</span><span>Входя, вы подтверждаете, что вам 18+, и принимаете <a class="am-link" href="${b.TERMS_URL}"${a}>Пользовательское соглашение</a> и <a class="am-link" href="${b.PRIVACY_URL}"${a}>Политику конфиденциальности</a>. Как устроена <a class="am-link" href="#/fair">честная игра</a>.</span></p>`}s(E,"legalHtml");function O(){if(e.via==="bot")return le();const a=e.mode!=="real",t=e.phase==="verify"||e.phase==="session",n=e.bot?`@${String(e.bot).replace(/^@/,"")}`:null;return d`<div class="am-body am-body--confirm">
      <div class="am-topline">
        <button type="button" class="am-back" data-am="cancel"${t?p(" disabled"):""}>${c("chevron-left",{size:18})}Назад</button>
        ${a?P.pill({label:"демо-режим",size:"sm"}):""}
      </div>
      <div class="am-head">
        ${H(k,u.title,"Подтвердите вход в Telegram")}
        <p class="am-sub" id="${u.sub}">${a?"Это демо: окно Telegram не откроется. Нажмите «Я подтвердил» — войдёте в тестовый аккаунт.":d`Мы открыли окно Telegram${n?d`: вход подтверждает наш бот <b>${n}</b>`:""}. Подтвердите вход и вернитесь сюда.`}</p>
      </div>
      <div class="am-confirm">
        ${re()}
        <ol class="am-steps">
          <li><b>Окно Telegram</b><span>Войдите по номеру или выберите аккаунт</span></li>
          <li><b>Подтвердите вход</b><span>Кнопкой в окне или в приложении Telegram</span></li>
          <li><b>Готово</b><span>Окно закроется, баланс появится в шапке</span></li>
        </ol>
      </div>
      <p class="am-status" id="${u.status}" role="status" aria-live="polite">${F()}<span data-am-status>${r()}</span></p>
      <div class="am-actions">
        ${a?d`<button type="button" class="btn btn--primary btn--lg am-actions__main" data-am="confirm"${t?p(" disabled"):""}>${c("check",{size:18})}Я подтвердил</button>`:d`<button type="button" class="btn btn--secondary btn--lg am-actions__main" data-am="reopen"${t?p(" disabled"):""}>${c("external",{size:17})}Открыть окно еще раз</button>`}
        <button type="button" class="btn btn--ghost btn--lg" data-am="cancel"${t?p(" disabled"):""}>Отмена</button>
      </div>
    </div>`}s(O,"confirmHtml");function r(){return e.via==="bot"&&e.phase==="wait"?e.seen?"Бот открыт: нажмите «Войти»":"Ждем подтверждения в боте…":e.phase==="verify"?"Проверяем подтверждение…":e.phase==="session"?"Открываем ваш аккаунт…":"Ждем подтверждения в Telegram…"}s(r,"statusText");function h(){return e.mode==="real"&&Array.isArray(e.methods)&&e.methods.includes("bot")}s(h,"botWay");function D(){return e.mode==="real"&&Array.isArray(e.methods)&&e.methods.includes("telegram")}s(D,"oidcWay");function A(){return String(e.bot||"rubup").replace(/^@/,"")}s(A,"botName");function $(){const a=Math.max(0,Math.round((e.expiresAt-Date.now())/1e3));return a?`Ссылка действует ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`:"Ссылка устарела"}s($,"ttlText");let L=0;function N(a){clearInterval(L),L=0,a&&(L=setInterval(()=>{if(e.destroyed||e.step!=="confirm"||e.via!=="bot"){clearInterval(L),L=0;return}const t=f("[data-am-ttl]",m);t&&(t.textContent=$())},1e3))}s(N,"botTick");function y(){if(!(!e.link||!matchMedia("(pointer: coarse)").matches))try{window.open(e.link,"_blank","noopener")}catch{}}s(y,"openBotLink");function q(){return!!e.link&&matchMedia("(pointer: fine)").matches}s(q,"qrWay");function ne(){return d`<div class="am-qr"><span class="am-qr__box" data-am-qr aria-label="QR-код ссылки на бота"></span><span class="am-qr__cap">Наведите камеру телефона</span></div>`}s(ne,"botQrHtml");function oe(){if(!q())return;const a=e.link;import("../qr.js?h=f06941eddb").then(t=>{const n=f("[data-am-qr]",m);n&&e.link===a&&!e.destroyed&&(n.innerHTML=t.qrSvg(a,{size:148,label:"QR-код ссылки на бота"}))}).catch(t=>console.warn("[auth] QR",t))}s(oe,"fillQr");function ie(){const a=B(location.host||"rubup.pro");return p(`<div class="am-phone" aria-hidden="true">
      <span class="am-phone__notch"></span>
      <div class="am-phone__screen">
        <div class="am-phone__top"><span class="am-phone__ava">${R.tg}</span><span class="am-phone__who"><b>@${B(A())}</b><i>вход на сайт</i></span></div>
        <div class="am-phone__card">
          <span class="am-phone__site">${c("lock",{size:10})}${a}</span>
          <span class="am-phone__line"></span><span class="am-phone__line am-phone__line--short"></span>
          <span class="am-phone__ok">Войти<i class="am-phone__tap"></i></span>
          <span class="am-phone__no">Это не я</span>
        </div>
      </div>
    </div>`)}s(ie,"botPhoneHtml");function le(){const a=e.phase==="verify"||e.phase==="session",t=A();return d`<div class="am-body am-body--confirm am-body--bot">
      <div class="am-topline">
        <button type="button" class="am-back" data-am="cancel"${a?p(" disabled"):""}>${c("chevron-left",{size:18})}Назад</button>
      </div>
      <div class="am-head">
        ${H(k,u.title,"Подтвердите вход в Telegram")}
        <p class="am-sub" id="${u.sub}">Откройте бота <b>@${t}</b> и нажмите «Войти». Эта вкладка войдет сама.</p>
      </div>
      <div class="am-confirm">
        ${q()?ne():ie()}
        <ol class="am-steps">
          <li><b>Откройте бота</b><span>${q()?"Камерой телефона по коду или кнопкой ниже":"Кнопка ниже откроет Telegram"}</span></li>
          <li><b>Нажмите «Войти»</b><span>Сверьте устройство и время в сообщении</span></li>
          <li><b>Готово</b><span>Вернитесь сюда, баланс появится в шапке</span></li>
        </ol>
      </div>
      <p class="am-status" id="${u.status}" role="status" aria-live="polite">${F()}<span data-am-status>${r()}</span><span class="am-ttl" data-am-ttl>${$()}</span></p>
      <div class="am-actions">
        <a class="${G("btn btn--primary btn--lg am-actions__main",a&&"is-disabled")}" data-am="bot-open" href="${e.link||"#"}" target="_blank" rel="noopener"${a?p(' aria-disabled="true" tabindex="-1"'):""}>${c("external",{size:17})}Открыть Telegram</a>
        <button type="button" class="btn btn--ghost btn--lg" data-am="cancel"${a?p(" disabled"):""}>Отмена</button>
      </div>
      <p class="am-note">${c("shield",{size:16})}<span>Нажимайте «Войти», только если входите вы. Ссылку никому не пересылайте.</span></p>
    </div>`}s(le,"botConfirmHtml");function re(){return p(`<div class="am-phone" aria-hidden="true">
      <span class="am-phone__notch"></span>
      <div class="am-phone__screen">
        <div class="am-phone__top"><span class="am-phone__ava">${R.tg}</span><span class="am-phone__who"><b>Telegram</b><i>вход на сайт</i></span></div>
        <div class="am-phone__card">
          <span class="am-phone__site">${c("lock",{size:10})}${B(location.host||"rubup.pro")}</span>
          <span class="am-phone__line"></span><span class="am-phone__line am-phone__line--short"></span>
          <span class="am-phone__ok">Принять<i class="am-phone__tap"></i></span>
          <span class="am-phone__no">Отклонить</span>
        </div>
      </div>
    </div>`)}s(re,"phoneHtml");function ce(){const a=w.get(),t=a.user||{},n=t.first_name||"Игрок",g=[t.username?"@"+t.username:"Аккаунт Telegram",t.rakeback?.level_name].filter(Boolean).join(" · "),z=v==="page";return d`<div class="am-body am-body--done">
      <span class="am-done-ico" aria-hidden="true">${c("check",{size:30,sw:2.6})}</span>
      <div class="am-head">
        ${H(k,u.title,e.fresh?"Вы вошли":"Вы уже вошли")}
        <p class="am-sub" id="${u.sub}">Аккаунт общий с <span class="am-nw">мини-приложением <b>@rubup</b></span>: баланс, подарки и уровень VIP те же.</p>
      </div>
      <div class="am-me">
        ${P.avatar({name:n,av:3,photo:t.photo_url||null,size:"lg"})}
        <div class="am-me__who"><div class="am-me__n">${n}</div><div class="am-me__u">${g}</div></div>
        <div class="am-me__bal"><span>Баланс</span><b data-am-balance>${P.money(a.balance)}</b></div>
      </div>
      <div class="am-actions">
        <button type="button" class="btn btn--primary btn--lg am-actions__main" data-am="continue">${x&&reasonFor(x)?"Продолжить":z?"В профиль":"Продолжить"}${c("chevron-right",{size:18})}</button>
        ${z?d`<button type="button" class="btn btn--secondary btn--lg" data-am="logout">${c("logout",{size:18})}Выйти</button>`:""}
      </div>
      ${z?d`<nav class="am-go" aria-label="Куда дальше">
        <a href="#/games"><span class="am-go__icon">${c("games",{size:24,mono:!0})}</span>Все игры</a>
        ${b.getFlags().cases?d`<a href="#/cases"><span class="am-go__icon">${c("gift",{size:24,mono:!0})}</span>Кейсы</a>`:be()?"":d`<a href="#/tournaments"><span class="am-go__icon">${c("trophy",{size:24,mono:!0})}</span>Турниры</a>`}
        <a href="#/wallet"><span class="am-go__icon">${c("wallet",{size:24,mono:!0})}</span>Кошелек</a>
      </nav>`:""}
    </div>
`}s(ce,"doneHtml");function C({focus:a}={}){e.destroyed||(m.dataset.step=e.step,_.dataset.step=e.step,P.render(m,e.step==="confirm"?O():e.step==="done"?ce():T()),i.onPaint?.(e.step),a==="title"?f(`#${u.title}`,m)?.focus({preventScroll:!0}):a==="tg"?f('[data-am="tg"]',m)?.focus({preventScroll:!0}):a==="main"&&f(".am-actions__main",m)?.focus({preventScroll:!0}))}s(C,"paint");function W(a){const t=f('[data-am="tg"]',m);if(!t)return;a?(t.setAttribute("aria-busy","true"),t.setAttribute("aria-disabled","true")):(t.removeAttribute("aria-busy"),t.removeAttribute("aria-disabled"));const n=f("[data-am-tg-label]",t);n&&(n.textContent=a?"Открываем Telegram…":"Войти через Telegram");const g=f("[data-am-tg-end]",t);g&&(g.innerHTML=String(a?F():c("chevron-right",{size:20})))}s(W,"setTgBusy");function K(){const a=f("[data-am-status]",m);a&&(a.textContent=r()),Z('[data-am="confirm"],[data-am="reopen"],[data-am="cancel"]',m).forEach(t=>{t.disabled=!0})}s(K,"setVerifying");function U(a){if(e.flow)return;if(e.mode==="real"&&e.methods===null&&!a){W(!0),b.authMethods().then(n=>{e.methods=n.methods,e.bot=e.bot||n.bot||null},()=>{e.methods=[]}).finally(()=>{e.destroyed||(W(!1),U("again"))});return}e.alert=null,e.userCancel=!1,e.via=h()&&a!=="oidc"?"bot":"oidc";const t=e.via==="bot"?b.authBot({onStep:X}):b.authTelegram({onStep:X});e.flow=t,t.done.then(n=>de(t,n),n=>Y(t,n))}s(U,"startTelegram");function X(a,t){if(!e.destroyed)if(a==="prepare")e.phase="prepare",e.step==="choose"&&W(!0);else if(a==="confirm")e.phase="wait",e.mode=t?.mode||b.authMode,e.bot=t?.bot||e.bot||null,t?.via==="bot"&&(e.link=t.link||null,e.expiresAt=t.expiresAt||0,e.seen=!1,N(!0),y()),e.step="confirm",C({focus:"title"}),e.via==="bot"&&oe();else if(a==="seen"){if(t?.expiresAt&&(e.expiresAt=t.expiresAt),e.seen!==!!t?.seen){e.seen=!!t?.seen;const n=f("[data-am-status]",m);n&&(n.textContent=r())}}else a==="verify"&&(e.phase="verify",K())}s(X,"onStep");async function de(a,t){if(e.flow!==a||e.destroyed)return;e.phase="session",K();try{i.onVerified?.(t)}catch(g){console.error(g)}try{await w.login()}catch(g){console.warn("[auth] /me после входа",g)}e.flow=null;const n=w.get();if(!n.authed||!n.user){Y(null,Object.assign(new Error(b.authText("session").text),{code:"session"}));return}e.phase="idle",e.step="done",e.fresh=!0,!e.destroyed&&o.isConnected&&C({focus:"title"});try{i.onSuccess?.(n.user,t)}catch(g){console.error(g)}}s(de,"onDone");function Y(a,t){if(a&&e.flow!==a||(e.flow=null,e.phase="idle",e.destroyed))return;const n=t?.code||"unknown";if(n==="cancelled"&&e.userCancel)e.alert=null;else if(n==="unavailable"&&e.mode==="real")e.alert=null,e.soon=!0;else{const g=b.authText(n),z=String(t?.message||"");e.alert={code:n,title:g.title,text:/[а-яё]/i.test(z)&&!/[{}<>]|https?:|\.js\b/i.test(z)?z:g.text},n!=="cancelled"&&console.warn("[auth]",n,t)}e.step="choose",C({focus:"tg"})}s(Y,"onFail");function ue(){e.userCancel=!0;const a=e.flow;a?a.cancel():(e.step="choose",e.phase="idle",C({focus:"tg"}))}s(ue,"cancelFlow");const J=s(a=>{const t=a.target.closest("[data-am]");if(!t||!_.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;const n=t.dataset.am;if(n==="tg")U();else if(n==="tg-oidc")U("oidc");else if(n==="confirm")e.flow?.confirm();else if(n==="cancel")ue();else if(n==="reopen"){if(e.flow){e.userCancel=!0;const g=e.flow;e.flow=null,g.cancel()}U()}else n==="continue"?i.onContinue?.(x):n==="logout"&&i.onLogout?.()},"onClick");_.addEventListener("click",J);const V=s(()=>{if(e.destroyed||b.authMode!=="real"||e.step!=="choose"||e.flow||h())return;const a=m.contains(document.activeElement);e.soon=!0,C({focus:a?"tg":void 0})},"soonNow");e.step==="choose"&&b.authMethods().then(a=>{if(!e.destroyed){if(e.methods=a.methods,e.bot=e.bot||a.bot||null,b.authMode==="real"&&!e.methods.length){V();return}if((b.authMode!=="real"||e.methods.includes("telegram"))&&b.authPrepare().catch(t=>{t?.code==="unavailable"&&V()}),h()&&e.step==="choose"&&!e.flow){const t=m.contains(document.activeElement);C({focus:t?"tg":void 0})}}},a=>{a?.code==="unavailable"&&V()});const me=w.on("balance",()=>{const a=f("[data-am-balance]",m);a&&(a.textContent=P.money(w.get().balance))}),pe=w.on("currency",()=>{const a=f("[data-am-balance]",m);a&&(a.textContent=P.money(w.get().balance))});return C(),{root:_,get step(){return e.step},focusFirst(){e.step==="choose"?f('[data-am="tg"]',m)?.focus({preventScroll:!0}):f(`#${u.title}`,m)?.focus({preventScroll:!0})},titleId:u.title,subId:u.sub,authed:s(()=>e.step==="done","authed"),destroy(){e.destroyed||(e.flow&&(e.userCancel=!0,e.flow.cancel()),e.destroyed=!0,me(),pe(),N(!1),_.removeEventListener("click",J))}}}s(te,"createPanel");let S=null;const ye='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',se=s(o=>!!(o.offsetWidth||o.offsetHeight||o.getClientRects().length)&&getComputedStyle(o).visibility!=="hidden","visible");export function openAuthModal(o={}){if(S)return S.panel.focusFirst(),S.promise;const i=o.trigger||document.activeElement,v=safeNext(o.next),l=document.createElement("dialog");l.className="am-dialog",l.innerHTML=`<div class="am-panel">
    <div class="am-host"></div>
    <button type="button" class="am-close" data-am-close aria-label="Закрыть окно входа">${c("close",{size:20})}</button>
  </div>`;const u=f(".am-host",l);let k;const e=new Promise(r=>{k=r});let x=!1,M=!0;const _=te(u,{...o,next:v,variant:"modal",headingLevel:2,onContinue:s(r=>{T();const h=(location.hash.replace(/^#/,"")||"/").split("?")[0];r&&r.split("?")[0]!==h&&(M=!1,location.hash="#"+r)},"onContinue")});l.setAttribute("aria-labelledby",_.titleId),l.setAttribute("aria-describedby",_.subId);function m(){const r=_.authed();_.destroy(),l.remove(),document.documentElement.classList.remove("is-auth-open"),removeEventListener("hashchange",O),S=null,M&&(i&&i.isConnected&&se(i)?i:o.returnFocus?.()||null)?.focus?.({preventScroll:!0}),k({authed:r,user:r?w.get().user:null})}s(m,"finish");function T({restoreFocus:r=!0}={}){if(!x){if(x=!0,r||(M=!1),!l.open){m();return}if(_e()){l.close();return}l.classList.add("is-closing"),setTimeout(()=>{l.open&&l.close()},170)}}s(T,"close"),l.addEventListener("close",m,{once:!0}),l.addEventListener("cancel",r=>{r.preventDefault(),T()});let E=!1;l.addEventListener("pointerdown",r=>{E=r.target===l}),l.addEventListener("click",r=>{if(r.target.closest("[data-am-close]")){T();return}r.target===l&&E&&T(),E=!1}),l.addEventListener("keydown",r=>{if(r.key!=="Tab")return;const h=Z(ye,l).filter(y=>se(y)&&y.getAttribute("tabindex")!=="-1");if(!h.length){r.preventDefault();return}const D=h[0],A=h[h.length-1],$=document.activeElement;if(!$||$===l||!l.contains($)){r.preventDefault(),(r.shiftKey?A:D).focus();return}const L=h.some(y=>y!==$&&y.compareDocumentPosition($)&Node.DOCUMENT_POSITION_FOLLOWING),N=h.some(y=>y!==$&&y.compareDocumentPosition($)&Node.DOCUMENT_POSITION_PRECEDING);r.shiftKey&&!L?(r.preventDefault(),A.focus()):!r.shiftKey&&!N&&(r.preventDefault(),D.focus())});const O=s(()=>T({restoreFocus:!1}),"onHash");return addEventListener("hashchange",O),S={dialog:l,panel:_,close:T,promise:e},document.body.appendChild(l),document.documentElement.classList.add("is-auth-open"),j().then(()=>{S?.dialog!==l||x||(l.showModal(),_.focusFirst())}),e}s(openAuthModal,"openAuthModal");export function closeAuthModal(){S?.close()}s(closeAuthModal,"closeAuthModal");export function renderAuthPanel(o,i={}){return te(o,{headingLevel:1,...i,variant:"page",next:safeNext(i.next)})}s(renderAuthPanel,"renderAuthPanel");export{j as authModalCss};
