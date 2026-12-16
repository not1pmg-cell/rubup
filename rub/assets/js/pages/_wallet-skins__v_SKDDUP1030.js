var K=Object.defineProperty;var o=(r,i)=>K(r,"name",{value:i,configurable:!0});import*as B from"../ui.js";const{html:F,raw:V,esc:l}=B;let v=0;const g=" ",h=o(r=>Number(r||0).toLocaleString("ru-RU").replace(/\s/g,g)+g+"₽","rub"),L=o(r=>{const i=new Date(String(r||"").slice(0,19)+"Z");return Number.isNaN(i.getTime())?"":i.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})},"day"),Z="https://steamcommunity.com/my/tradeoffers/privacy#trade_offer_access_url",Y="https://steamcommunity.com/my/tradeoffers/",J={"Factory New":"FN","Minimal Wear":"MW","Field-Tested":"FT","Well-Worn":"WW","Battle-Scarred":"BS"},Q='<svg class="skd__i" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="6.2" r="1.1" fill="currentColor"/></svg>',tt='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',et='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.2 6.2A5.4 5.4 0 0 0 3.1 5M2.8 9.8A5.4 5.4 0 0 0 12.9 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M13.6 2.6v3.8H9.8M2.4 13.4V9.6h3.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',st='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>',at='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',rt='<svg width="26" height="26" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 5.7v5.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="14.1" r="1.1" fill="currentColor"/></svg>',nt=`
.skd:has(.skd__done) .skd__note,.skd:has(.skd__done) .skd__wait,.skd:has(.skd__done) .skd__plus{display:none!important}
.skd{display:flex;flex-direction:column;gap:12px;font-family:Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:rgb(248,249,255);text-wrap:pretty}
.skd__head{display:flex;align-items:center;gap:12px}
.skd__head img{width:44px;height:44px;object-fit:contain;flex:none}
.skd__head b{font-size:16px;font-weight:700}
.skd__note{display:flex;gap:10px;align-items:flex-start;margin:0;padding:12px 14px;border-radius:14px;background:rgba(255,170,51,.08);border:1px solid rgba(255,170,51,.28);color:#ffb547;font:500 14px/1.45 Onest,system-ui,sans-serif}
.skd__i{flex:none;margin-top:1px}
.skd__note span{text-wrap:wrap}   
.skd__wait{display:grid;gap:8px;padding:12px 14px;border-radius:16px;background:#232a44;border:1px solid #343d5a}
.skd__wait[hidden]{display:none}
.skd__row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font:700 15px/1.3 Onest,system-ui,sans-serif}
.skd__row span{font-weight:500;font-size:13.5px;color:rgb(160,171,199);text-align:right}
.skd__link{display:flex;flex-direction:column;gap:10px}
.skd__link label{font:600 14px/1.3 Onest,system-ui,sans-serif;color:rgb(201,209,232)}
.skd__link input{width:100%;box-sizing:border-box;height:54px;padding:0 14px;border-radius:13px;border:1px solid #343d5a;background:#1b2035;color:#fff;font:500 15px/1 Onest,system-ui,sans-serif}
.skd__link input:focus{outline:none;border-color:rgb(91,116,254);box-shadow:0 0 0 3px rgba(91,116,254,.25)}
.skd__help{align-self:flex-start;border:0;background:none;padding:0;color:rgb(124,141,255);font:600 14px/1.3 Onest,system-ui,sans-serif;cursor:pointer}
.skd__err{display:flex;align-items:flex-start;gap:8px;margin:0;padding:10px 12px;border-radius:12px;background:rgba(255,107,107,.1);border:1px solid rgba(255,107,107,.28);font:500 13.5px/1.4 Onest,system-ui,sans-serif;color:#ff9b9b}
.skd__err::before{content:"";flex:none;width:18px;height:18px;margin-top:.5px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='8.5' fill='none' stroke='black' stroke-width='1.7'/%3E%3Cpath d='M10 5.7v5.4' stroke='black' stroke-width='1.9' stroke-linecap='round'/%3E%3Ccircle cx='10' cy='14.1' r='1.15'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='8.5' fill='none' stroke='black' stroke-width='1.7'/%3E%3Cpath d='M10 5.7v5.4' stroke='black' stroke-width='1.9' stroke-linecap='round'/%3E%3Ccircle cx='10' cy='14.1' r='1.15'/%3E%3C/svg%3E") center/contain no-repeat}
.skd__err:empty{display:none}
.skd__view{display:flex;flex-direction:column;gap:12px}
.skd__bar{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:32px;margin-top:2px}
.skd__bar b{font:700 16px/1.2 Onest,system-ui,sans-serif;color:#fff}
.skd__tools{display:flex;align-items:center;gap:6px}
.skd__tool{display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 12px;border:0;border-radius:999px;background:rgba(124,141,255,.12);color:rgb(170,182,255);font:600 13px/1 Onest,system-ui,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .15s}
.skd__tool:active{background:rgba(124,141,255,.24)}
.skd__tool--ico{width:32px;padding:0}
.skd__tool[aria-busy="true"] svg{animation:skdspin .8s linear infinite}
.skd__acc{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;margin:0;padding:0 12px 0 14px;border:1px solid #343d5a;border-radius:14px;background:#232a44;color:#fff;font:600 14px/1.2 Onest,system-ui,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .15s}
.skd__acc:active{background:#2a3252}
.skd__acc>svg{flex:none;color:#fff}
.skd__acc-t{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.skd__acc-go{flex:none;display:inline-flex;align-items:center;gap:2px;color:rgb(170,182,255)}
.skd__fail{display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px 0 2px;text-align:center}
.skd__fail-ico{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:rgba(255,107,107,.12);color:#ff8a8a}
.skd__fail-t{display:grid;gap:4px;max-width:300px;margin-bottom:4px}
.skd__fail-t b{font:700 16px/1.35 Onest,system-ui,sans-serif;color:#fff;text-wrap:balance}
.skd__fail-t span{font:500 14px/1.4 Onest,system-ui,sans-serif;color:rgb(160,171,199);text-wrap:balance}
.skd__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
@media (min-width:640px){.skd__grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.skd-card{position:relative;display:grid;grid-template-rows:70px auto auto;gap:4px;padding:8px;border:1px solid color-mix(in srgb,var(--rar) 45%,transparent);border-radius:14px;color:#f2f4fb;background:linear-gradient(180deg,color-mix(in srgb,var(--rar) 14%,#202737),#1a2032);text-align:left;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s,box-shadow .12s}
.skd-card:active{transform:scale(.97)}
.skd-card[aria-pressed="true"]{border-color:rgb(124,141,255);box-shadow:inset 0 0 0 1.5px rgba(124,141,255,.95),0 0 0 3px rgba(91,116,254,.18)}
.skd-card__img{display:grid;place-items:center;min-width:0}
.skd-card__img img{max-width:100%;max-height:66px;object-fit:contain}
.skd-card__name{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font:500 12px/1.25 Onest,system-ui,sans-serif;color:rgb(222,227,242)}
.skd-card__rub{font:800 14px/1.2 Onest,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.skd-card__tag{position:absolute;top:6px;left:6px;display:flex;gap:4px}
.skd-card__tag i{padding:3px 5px;border-radius:6px;background:rgba(6,9,20,.45);color:rgb(201,209,232);font:700 10px/1 Onest,system-ui,sans-serif;font-style:normal}
.skd-card__tag i.st{color:#ff9c3d}
.skd-card__ok{position:absolute;top:6px;right:6px;display:none;place-items:center;width:20px;height:20px;border-radius:50%;background:rgb(91,116,254);color:#fff}
.skd-card[aria-pressed="true"] .skd-card__ok{display:grid}
.skd__empty{margin:4px 0;font:500 14px/1.45 Onest,system-ui,sans-serif;color:rgb(160,171,199)}
.skd__foot{position:sticky;bottom:0;z-index:1;display:grid;gap:10px;margin:2px 0 0;padding:12px 12px 12px 16px;border-radius:18px;background:#232a44;border:1px solid #343d5a;box-shadow:0 -14px 28px rgba(8,11,24,.6);animation:skdup .18s ease-out}
.skd__foot[hidden]{display:none}
.skd__buy{display:flex;align-items:center;justify-content:space-between;gap:12px}
.skd__sum{display:grid;gap:3px;min-width:0}
.skd__sum span{font:500 13px/1.2 Onest,system-ui,sans-serif;color:rgb(160,171,199);white-space:nowrap}
.skd__sum b{font:800 19px/1.15 Onest,system-ui,sans-serif;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap}
.skd__buy .btn{flex:none;min-width:148px}
.skd__skel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.skd__skel i{height:132px;border-radius:14px;background:linear-gradient(90deg,#20263d 0,#2a3253 50%,#20263d 100%);background-size:200% 100%;animation:skdsh 1.2s linear infinite}
.skd__deal{display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px 14px 16px;border-radius:20px;background:#232a44;border:1px solid #343d5a;text-align:center}
.skd__deal h3{margin:0;font:750 20px/1.25 Unbounded,system-ui,sans-serif;color:#fff}
.skd__deal p{margin:0;font:500 14px/1.45 Onest,system-ui,sans-serif;color:rgb(160,171,199)}
.skd__big{font:750 34px/1.1 Unbounded,system-ui,sans-serif;letter-spacing:-.5px;color:#fff;font-variant-numeric:tabular-nums}
.skd__big.is-ok{color:#5ff0b6}
.skd__timer{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,170,51,.1);color:#ffb547;font:700 14px/1 Onest,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.skd__deal .btn{margin-top:4px}

.skd__done{display:flex;flex-direction:column;align-items:center;gap:6px;padding:28px 16px 18px;border-radius:20px;text-align:center;background:radial-gradient(120% 75% at 50% 0%,rgba(74,222,128,.16),transparent 62%),#1f2538;border:1px solid #2f3752}
.skd__check{display:grid;place-items:center;width:78px;height:78px;margin-bottom:12px;border-radius:50%;color:#4ade80;border:3px solid #4ade80;background:rgba(74,222,128,.12);box-shadow:0 0 0 10px rgba(74,222,128,.07),0 0 38px rgba(74,222,128,.38)}
.skd__sum{font:750 28px/1.1 Unbounded,system-ui,sans-serif;color:#ffd24d;letter-spacing:-.4px;font-variant-numeric:tabular-nums}
.skd__done h3{margin:0;font:750 22px/1.2 Unbounded,system-ui,sans-serif;color:#fff}
.skd__plus{margin:0;padding:10px 14px;border-radius:14px;background:rgba(74,222,128,.1);border:1px solid rgba(74,222,128,.3);color:#5ff0b6;font:700 14px/1.3 Onest,system-ui,sans-serif;text-align:center}
.skd__bonus{display:inline-block;margin-top:2px;padding:5px 11px;border-radius:999px;background:rgba(74,222,128,.12);color:#5ff0b6;font:700 13px/1 Onest,system-ui,sans-serif}
.skd__done p{margin:4px 0 14px;max-width:300px;font:500 14px/1.45 Onest,system-ui,sans-serif;color:rgb(160,171,199)}
@keyframes skdsh{to{background-position:-200% 0}}
@keyframes skdspin{to{transform:rotate(360deg)}}
@keyframes skdup{from{opacity:0;transform:translateY(10px)}}`;let W=!1;function it(){if(W)return;W=!0;const r=document.createElement("style");r.dataset.skd="1028k",r.textContent=nt,document.head.appendChild(r)}o(it,"ensureCss");function U(r){try{const i=window.Telegram?.WebApp;if(i?.openLink){i.openLink(r);return}}catch{}window.open(r,"_blank","noopener")}o(U,"openLink");const ot=o(r=>{const i=String(r||"");return/^assets\/cs\/img\/[0-9a-f]+$/.test(i)?i+"-256.webp":i},"skinImg"),dt=o(r=>String(r||"").replace(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\)$/,"").replace(/StatTrak™\s*/,""),"nameOf"),lt=o(r=>r.wear||J[(String(r.name||"").match(/\(([^()]+)\)$/)||[])[1]]||"","wearOf"),q=o((r,i)=>{const y=r&&r.message;if(y&&y!=="[object Object]")return String(y);const x=r&&(r.detail||r.body?.detail||r.data?.detail);return String(x&&(x.текст||x.text||(typeof x=="string"?x:""))||i)},"errText");export function openSkins(r,{info:i,onDone:y}={}){it();const x=Number(i&&i.freeze_days)||8;v=Math.max(0,Number(i&&i.bonus_pct)||0);const P=F`<div class="skd">
    <div class="skd__head"><img src="assets/img/pay1001/cs2karambit1028.webp" alt="" width="44" height="44" decoding="async"><b>Скины CS2</b></div>
    ${v?F`<p class="skd__plus">+${v}${g}% к пополнению скинами</p>`:""}
    <p class="skd__note">${V(Q)}<span>Из-за правил Steam${g}Trade${g}Protection депозит скинами будет зачислен через${g}${String(x)}${g}дней.</span></p>
    <div class="skd__wait" data-skd-wait hidden></div>
    <div class="skd__view" data-skd-view></div>
  </div>`,C=B.openModal({title:"Пополнить баланс",body:P}),A=C.el||document,a=A.querySelector("[data-skd-view]"),N=A.querySelector("[data-skd-wait]"),S=o((e,n,d)=>r.api.request(e,n,d),"api");let w=!0,O=0,H=0,k=[],p=new Set,b=!1;const $=o(()=>{clearTimeout(O),clearInterval(H)},"stop");C.el?.addEventListener("close",()=>{w=!1,$()},{once:!0});function I(e){const n=e&&Array.isArray(e.frozen)?e.frozen:[];N.innerHTML=n.map(d=>`<div class="skd__row">${l(h(d.rub))}<span>в процессе, зачислим ${l(L(d.until))}</span></div>`).join(""),N.hidden=!n.length}o(I,"paintWait");const D=o(()=>S("GET","/skindep/info").then(e=>(w&&I(e),e),()=>null),"refreshInfo");I(i);const z=o(()=>`<button type="button" class="skd__acc" data-skd-change>${st}<span class="skd__acc-t">Ссылка обмена Steam</span>
    <span class="skd__acc-go">Сменить${at}</span></button>`,"linkRow");function M(e="",n=!1){$(),a.innerHTML=`<form class="skd__link" data-skd-link novalidate>
      <label for="skd-url">Ссылка на обмен Steam</label>
      <input id="skd-url" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://steamcommunity.com/tradeoffer/new/?partner=">
      <button type="button" class="skd__help" data-skd-help>Где взять ссылку</button>
      <p class="skd__err" data-skd-err>${l(e)}</p>
      <button type="submit" class="btn btn--deposit btn--xl btn--block" data-skd-go>Продолжить</button>
      ${n?'<button type="button" class="btn btn--secondary btn--xl btn--block" data-skd-back>Отмена</button>':""}
    </form>`;const d=a.querySelector("[data-skd-link]"),c=a.querySelector("#skd-url"),u=a.querySelector("[data-skd-err]");a.querySelector("[data-skd-help]").addEventListener("click",()=>U(Z)),a.querySelector("[data-skd-back]")?.addEventListener("click",()=>{b||m()}),d.addEventListener("submit",async t=>{if(t.preventDefault(),b)return;const s=String(c.value||"").trim();if(!/^https:\/\/steamcommunity\.com\/tradeoffer\/new\/\?partner=\d+&token=[\w-]+/.test(s.replace(/&amp;/g,"&"))){u.textContent="Вставьте ссылку на обмен из Steam целиком",c.focus();return}b=!0,d.querySelector("[data-skd-go]").setAttribute("aria-busy","true");try{await S("POST","/skindep/link",{link:s}),b=!1,m(!0)}catch(f){b=!1,d.querySelector("[data-skd-go]").removeAttribute("aria-busy"),u.textContent=q(f,"Ссылка не подошла. Скопируйте ее в Steam заново")}})}o(M,"showLink");async function m(e=!1){$(),a.innerHTML=`<div class="skd__bar"><b>Инвентарь Steam</b></div><div class="skd__skel" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <p class="skd__empty">Загружаем скины и цены…</p>`;let n;try{n=await S("GET","/skindep/inventory"+(e?"?refresh=1":""))}catch(t){w&&G(q(t,"Не получилось загрузить инвентарь. Попробуйте еще раз"));return}if(!w)return;if(!n||n.link===!1){M();return}k=Array.isArray(n.items)?n.items:[],p=new Set([...p].filter(t=>k.some(s=>s.id===t)));const d=o(t=>{const s=lt(t);return`<button type="button" class="skd-card" data-id="${l(t.id)}" aria-pressed="${p.has(t.id)}" style="--rar:${l(t.color||"#5b6b8c")}">
        <span class="skd-card__tag">${t.st?'<i class="st">ST</i>':""}${s?`<i>${l(s)}</i>`:""}</span><span class="skd-card__ok">${tt}</span>
        <span class="skd-card__img">${t.img?`<img src="${l(ot(t.img))}" alt="" loading="lazy" decoding="async">`:""}</span>
        <span class="skd-card__name">${l(dt(t.name))}</span><span class="skd-card__rub">${l(h(t.rub))}</span></button>`},"card");a.innerHTML=`${z()}<div class="skd__bar"><b>Инвентарь Steam</b><div class="skd__tools">
        ${k.length?'<button type="button" class="skd__tool" data-skd-all>Выбрать все</button>':""}
        <button type="button" class="skd__tool skd__tool--ico" data-skd-refresh aria-label="Обновить">${et}</button></div></div>
      ${k.length?`<div class="skd__grid">${k.map(d).join("")}</div>`:'<p class="skd__empty">В инвентаре нет скинов, которые сейчас можно продать. Купленные или полученные по обмену скины Steam не дает передавать 7 дней.</p>'}
      ${k.length?`<div class="skd__foot" data-skd-foot hidden><div class="skd__buy"><div class="skd__sum"><span data-skd-cnt></span><b data-skd-total></b></div>
        <button type="button" class="btn btn--deposit btn--lg" data-skd-sell disabled>Продать</button></div>
        <p class="skd__err" data-skd-err></p></div>`:""}`;const c=a.querySelector("[data-skd-sell]"),u=o(()=>{const t=k.filter(T=>p.has(T.id)),s=t.reduce((T,X)=>T+(Number(X.rub)||0),0),f=a.querySelector("[data-skd-cnt]"),_=a.querySelector("[data-skd-total]"),j=a.querySelector("[data-skd-foot]");j&&(j.hidden=!t.length),f&&(f.textContent=`Выбрано ${t.length} из ${k.length}`),_&&(_.textContent=h(s)),c&&(c.disabled=!t.length||b);const R=a.querySelector("[data-skd-all]");R&&(R.textContent=t.length===k.length?"Снять все":"Выбрать все")},"paintSum");a.querySelectorAll(".skd-card").forEach(t=>t.addEventListener("click",()=>{const s=t.dataset.id;p.has(s)?p.delete(s):p.add(s),t.setAttribute("aria-pressed",String(p.has(s))),u()})),a.querySelector("[data-skd-all]")?.addEventListener("click",()=>{p=p.size===k.length?new Set:new Set(k.map(s=>s.id)),a.querySelectorAll(".skd-card").forEach(s=>s.setAttribute("aria-pressed",String(p.has(s.dataset.id)))),u()}),a.querySelector("[data-skd-refresh]")?.addEventListener("click",t=>{t.currentTarget.setAttribute("aria-busy","true"),m(!0)}),a.querySelector("[data-skd-change]")?.addEventListener("click",()=>{b||M("",!0)}),c?.addEventListener("click",async()=>{if(b||!p.size)return;b=!0,c.disabled=!0,c.setAttribute("aria-busy","true");const t=a.querySelector("[data-skd-err]");try{const s=await S("POST","/skindep/sell",{ids:[...p]});b=!1,p=new Set,E(s)}catch(s){b=!1,c.removeAttribute("aria-busy"),u(),t&&(t.textContent=q(s,"Не получилось начать продажу. Попробуйте еще раз"))}}),u()}o(m,"showInventory");function G(e){$();const n=String(e||""),d=n.indexOf(". "),c=d>0?n.slice(0,d):n,u=d>0?n.slice(d+2):"";a.innerHTML=`${z()}<div class="skd__fail" role="alert"><span class="skd__fail-ico">${rt}</span>
      <div class="skd__fail-t"><b>${l(c)}</b>${u?`<span>${l(u)}</span>`:""}</div>
      <button type="button" class="btn btn--deposit btn--xl btn--block" data-skd-retry>Попробовать еще раз</button></div>`,a.querySelector("[data-skd-retry]").addEventListener("click",()=>m(!0)),a.querySelector("[data-skd-change]").addEventListener("click",()=>M("",!0))}o(G,"showProblem");function E(e){if($(),!w||!e)return;const n=String(e.status||"");if(e.active){const c=n==="BUYER_OFFERED"||n==="NEED_CONFIRMATION",u=e.buyer&&e.buyer.name?`Обмен пришлет ${l(e.buyer.name)}${e.buyer.level?`, уровень Steam ${Number(e.buyer.level)}`:""}. `:"";a.innerHTML=`<div class="skd__deal">
        <h3>${l(e.text||"Обмен в Steam")}</h3>
        <span class="skd__big">${l(h(e.rub))}</span>
        <p>${c?u+"Проверьте, что отдаете только эти скины и ничего не получаете взамен.":"Покупатель готовит обмен, это займет до минуты."}</p>
        ${e.expires?'<span class="skd__timer" data-skd-timer></span>':""}
        ${c?'<button type="button" class="btn btn--deposit btn--xl btn--block" data-skd-steam>Открыть обмены Steam</button>':""}
        <p>Депозит будет зачислен через ${x} дней после обмена.</p>
      </div>`,a.querySelector("[data-skd-steam]")?.addEventListener("click",()=>U(Y));const t=a.querySelector("[data-skd-timer]");if(t){const s=new Date(String(e.expires).slice(0,19)+"Z").getTime(),f=o(()=>{const _=Math.max(0,Math.round((s-Date.now())/1e3));t.textContent=_?`Осталось ${Math.floor(_/60)}:${String(_%60).padStart(2,"0")}`:"Время на обмен вышло"},"paint");f(),H=setInterval(f,1e3)}O=setTimeout(()=>S("GET","/skindep/deal?id="+encodeURIComponent(e.id)).then(E,()=>{w&&(O=setTimeout(()=>E(e),4e3))}),4e3);return}const d=n==="EXCHANGED"||n==="COMPLETED"||n==="CREDITED";if(d){const c=Math.max(1,Math.ceil((new Date(String(e.until||"").slice(0,19)+"Z").getTime()-Date.now())/864e5)||8),u=o(s=>{const f=s%100,_=s%10;return f>10&&f<20?"дней":_===1?"день":_>=2&&_<=4?"дня":"дней"},"dw"),t=n==="EXCHANGED";a.innerHTML=`<div class="skd__done">
        <span class="skd__check" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5.5 12.5l4 4L18.5 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span class="skd__sum">${l(h(e.rub))}</span>
        ${v?`<span class="skd__bonus">+${l(h(Math.floor((Number(e.rub)*v+50)/100)))} бонус ${v}${g}%</span>`:""}
        <h3>${t?`поступят через ${c}${g}${u(c)}`:"на балансе"}</h3>
        <p>${t?`Обмен принят. Баланс зачислится ${l(L(e.until))}, после проверки Steam${g}Trade${g}Protection.`:"Депозит скинами зачислен."}</p>
        <button type="button" class="btn btn--deposit btn--xl btn--block" data-skd-more>Продать еще</button>
      </div>`,a.querySelector("[data-skd-more]").addEventListener("click",()=>m(!0)),D().then(s=>{try{y?.(s)}catch{}});return}a.innerHTML=`<div class="skd__deal">
      <h3>${l(d?n==="EXCHANGED"?"Скины переданы":"Зачислено":e.text||"Обмен не состоялся")}</h3>
      <span class="skd__big${d?" is-ok":""}">${l(h(e.rub))}</span>
      <p>${d?n==="EXCHANGED"?`Депозит будет зачислен ${l(L(e.until))}.`:"Депозит на балансе.":"Скины остались у вас. Можно попробовать еще раз."}</p>
      <button type="button" class="btn btn--deposit btn--xl btn--block" data-skd-more>${d?"Продать еще":"Попробовать снова"}</button>
    </div>`,a.querySelector("[data-skd-more]").addEventListener("click",()=>m(!0)),D().then(c=>{if(d)try{y?.(c)}catch{}})}return o(E,"showDeal"),i&&i.active&&i.active.active?E(i.active):m(),C}o(openSkins,"openSkins");
