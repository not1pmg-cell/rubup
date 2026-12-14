var A=Object.defineProperty;var o=(t,n)=>A(t,"name",{value:n,configurable:!0});import*as v from"../ui.js";import{openDmGuide as O}from"./_dm-guide.js?v=h2f53143af3";const{html:w,esc:k,btn:C}=v,p=" ",d=o(t=>(Number(t)/100).toLocaleString("ru-RU",{maximumFractionDigits:2}).replace(/\s/g,p)+p+"$","usd"),S=o(t=>Number(t).toLocaleString("ru-RU").replace(/\s/g,p)+p+"₽","rub"),c="assets/img/pay1001/",E=`.dmc{display:flex;flex-direction:column;gap:14px;font-family:Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.dmc__head{display:flex;align-items:center;gap:12px}
.dmc__head>img{width:36px;height:36px;flex:none}
.dmc__head b{font-size:16px;font-weight:700;color:rgb(248,249,255)}
.dmc__brands{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:14px;background:#232a44;border:1px solid #343d5a}
.dmc__brands img{display:block;height:20px;width:auto;flex:none}.dmc__brands img.is-visa{height:15px}
.dmc__sum{display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 12px;border-radius:22px;background:#232a44;border:1px solid #343d5a}
.dmc__big{font-family:Unbounded,system-ui,sans-serif;font-size:48px;font-weight:750;letter-spacing:-1.5px;line-height:1.05;color:rgb(248,249,255);
 font-variant-numeric:tabular-nums;white-space:nowrap}
@media (max-width:374.98px){.dmc__big{font-size:40px}}
.dmc__presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.dmc__presets .preset{height:44px;border:0;border-radius:12px;background:rgb(41,48,77);color:rgb(201,209,232);font:650 15px/1 Onest,system-ui,sans-serif;
 padding:0 4px;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.dmc__presets .preset[aria-pressed="true"]{background:rgba(91,116,254,.22);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(124,141,255,.9)}
.dmc .dmc__pay{width:100%;min-height:54px}
.dmc__steps{display:grid;gap:10px;margin:0;padding:14px;list-style:none;border-radius:16px;background:#232a44;border:1px solid #343d5a}
.dmc__steps li{display:flex;align-items:center;gap:12px;font:600 15px/1.3 Onest,system-ui,sans-serif;color:rgb(248,249,255)}
.dmc__steps i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:rgb(41,48,77);font:700 13px/1 Onest,system-ui,sans-serif;font-style:normal;color:rgb(201,209,232)}
.dmc__code{display:flex;flex-direction:column;gap:8px}
.dmc__code input{width:100%;box-sizing:border-box;height:54px;padding:0 14px;border-radius:13px;border:1px solid #343d5a;background:#1b2035;color:rgb(248,249,255);
 font:600 16px/1 Onest,system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.dmc__code input::placeholder{color:rgb(120,130,160);text-transform:none;letter-spacing:0}
.dmc__code input:focus{outline:none;border-color:rgb(91,116,254);box-shadow:0 0 0 3px rgba(91,116,254,.25)}
.dmc__go{height:54px;border:0;border-radius:13px;background:rgb(41,48,77);color:#fff;font:700 16px/1 Onest,system-ui,sans-serif;cursor:pointer}
.dmc__go[aria-busy="true"]{opacity:.6}
.dmc__msg{min-height:18px;margin:0;font-size:13.5px;line-height:1.4;color:rgb(160,171,199)}
.dmc__msg.is-err{color:#ff8a8a}.dmc__msg.is-ok{color:#5ff0b6}
.dmc__done{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;text-align:center}
.dmc__done b{font-family:Unbounded,system-ui,sans-serif;font-size:28px;font-weight:750;color:#5ff0b6}
.dmc__done small{color:rgb(160,171,199);font-size:14px}
.dmc__code+.dmc__sum{margin-top:8px}`;let N=!1;function M(){if(N)return;N=!0;const t=document.createElement("style");t.dataset.dmc="1115",t.textContent=E,document.head.appendChild(t)}o(M,"ensureCss");function D(t){try{const n=window.Telegram?.WebApp;if(n?.openLink){n.openLink(t);return}}catch{}window.open(t,"_blank","noopener")}o(D,"openLink");export function openDmcard(t,{info:n,onDone:$}={}){M();const f=(n?.cards||[]).filter(e=>e&&Number(e.cents)>0&&/^https:\/\/difmark\.com\//.test(String(e.url||""))).sort((e,s)=>Number(e.cents)-Number(s.cents)),m=f.map(e=>Number(e.cents));let r=m.includes(1e3)?1e3:m[0];const L=w`<div class="dmc">
    <div class="dmc__head"><img src="${c+"giftcard1024.svg"}" alt="" width="36" height="36" decoding="async"><b>Gift Card</b></div>
    <div class="dmc__brands" aria-label="Оплата: Visa, Mastercard, Apple Pay, Google Pay">
      <img class="is-visa" src="${c+"visa.svg?v=1115c"}" alt="Visa" width="44" height="15" decoding="async" draggable="false">
      <img src="${c+"mastercard.svg?v=1115c"}" alt="Mastercard" width="32" height="20" decoding="async" draggable="false">
      <img src="${c+"applepay.svg?v=1115c"}" alt="Apple Pay" width="48" height="20" decoding="async" draggable="false">
      <img src="${c+"googlepay.svg?v=1115c"}" alt="Google Pay" width="50" height="20" decoding="async" draggable="false">
    </div>
    <form class="dmc__code" data-dm-form novalidate>
      <input id="dm-code" name="code" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" maxlength="40"
        placeholder="Код подарочной карты" inputmode="text" aria-label="Код подарочной карты">
      <button type="submit" class="dmc__go" data-dm-go>Активировать</button>
      <p class="dmc__msg" data-dm-msg aria-live="polite"></p>
    </form>
    <div class="dmc__sum"><span class="dmc__big" data-dm-big>${d(r)}</span></div>
    <div class="dmc__presets" role="group" aria-label="Номинал подарочной карты">${m.map(e=>w`<button type="button" class="preset" data-dm-nom="${e}" aria-pressed="${String(e===r)}">${d(e)}</button>`)}</div>
    <ol class="dmc__steps"><li><i>1</i><span>Выберите сумму и оплатите картой</span></li><li><i>2</i><span>Скопируйте код со страницы заказа</span></li><li><i>3</i><span>Вставьте код выше и нажмите «Активировать»</span></li></ol>
    ${C({label:"Перейти к оплате",variant:"deposit",size:"xl",block:!0,type:"button",cls:"dmc__pay",attrs:{"data-dm-pay":""}})}
  </div>`,x=v.openModal({title:"Пополнить баланс",body:L}),a=x.el||document,z=a.querySelector("[data-dm-big]");a.querySelectorAll("[data-dm-nom]").forEach(e=>e.addEventListener("click",()=>{r=Number(e.dataset.dmNom),z.textContent=d(r),a.querySelectorAll("[data-dm-nom]").forEach(s=>s.setAttribute("aria-pressed",String(Number(s.dataset.dmNom)===r)))})),a.querySelector("[data-dm-pay]")?.addEventListener("click",()=>{const e=f.find(s=>Number(s.cents)===r);e&&O({amount:d(r),url:String(e.url),openLink:D})});const _=a.querySelector("[data-dm-form]"),g=a.querySelector("#dm-code"),u=a.querySelector("[data-dm-msg]"),h=a.querySelector("[data-dm-go]"),l=o((e,s="")=>{u.textContent=e,u.className="dmc__msg"+(s?" is-"+s:"")},"say");let b=!1;return g?.addEventListener("input",()=>{u.classList.contains("is-err")&&l("")}),_?.addEventListener("submit",async e=>{if(e.preventDefault(),b)return;const s=String(g.value||"").trim();if(s.replace(/[^0-9a-zа-я]/gi,"").length<16){l("Вставьте код целиком.","err"),g.focus();return}b=!0,h?.setAttribute("aria-busy","true"),l("Проверяем код…");try{const i=await t.api.request("POST","/kfg/redeem",{code:s}),y=Number(i?.bonus)||0,q=Number(i?.usd)>0?d(Math.round(Number(i.usd)*100))+", ":"";_.outerHTML=`<div class="dmc__done"><b>+${k(S(i?.rub))}</b><small>${k(q+(y?"на балансе, бонус +"+S(y):"на балансе"))}</small></div>`;try{$?.(i)}catch{}}catch(i){l(String(i?.message||"Не удалось активировать код. Попробуйте еще раз.").replace(/ё/g,"е").replace(/—/g,","),"err")}finally{b=!1,h?.removeAttribute("aria-busy")}}),x}o(openDmcard,"openDmcard");
