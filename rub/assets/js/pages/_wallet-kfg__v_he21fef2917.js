var $=Object.defineProperty;var g=(t,n)=>$(t,"name",{value:n,configurable:!0});import*as h from"../ui.js";import{openKfgGuide as q}from"./_kfg-sbp-guide.js?v=hf683c0e5a9";const{html:d,raw:T,esc:y,btn:O}=h,w=" ",o=g(t=>Number(t).toLocaleString("ru-RU").replace(/\s/g,w)+w+"₽","rub"),E=`.kfg2{display:flex;flex-direction:column;gap:14px;font-family:Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.kfg2__head{display:flex;align-items:center;gap:12px}
.kfg2__head img{width:36px;height:36px;flex:none}.kfg2__head img.is-wide{width:45px}
.kfg2__head b{font-size:16px;font-weight:700;color:rgb(248,249,255)}
.kfg2__lead{margin:0;font-size:15px;line-height:1.4;color:rgb(160,171,199)}
.kfg2__sum{display:flex;flex-direction:column;align-items:center;gap:8px;padding:20px 12px 16px;border-radius:22px;background:#232a44;border:1px solid #343d5a}
.kfg2__big{font-family:Unbounded,system-ui,sans-serif;font-size:48px;font-weight:750;letter-spacing:-1.5px;line-height:1.05;color:rgb(248,249,255);
 font-variant-numeric:tabular-nums;white-space:nowrap}
@media (max-width:374.98px){.kfg2__big{font-size:40px}}
.kfg2__hint{font-size:13px;font-weight:500;color:rgb(160,171,199)}
.kfg2__presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.kfg2__presets .preset{height:44px;border:0;border-radius:12px;background:rgb(41,48,77);color:rgb(201,209,232);font:650 15px/1 Onest,system-ui,sans-serif;
 padding:0 4px;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.kfg2__presets .preset[aria-pressed="true"]{background:rgba(91,116,254,.22);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(124,141,255,.9)}
.kfg2 .kfg2__pay{width:100%;min-height:54px}
.kfg2__steps{display:grid;gap:10px;margin:0;padding:14px;list-style:none;border-radius:16px;background:#232a44;border:1px solid #343d5a}.kfg2__steps li{display:flex;align-items:center;gap:12px;font:600 15px/1.3 Onest,system-ui,sans-serif;color:rgb(248,249,255)}.kfg2__steps i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:rgb(41,48,77);font:700 13px/1 Onest,system-ui,sans-serif;font-style:normal;color:rgb(201,209,232)}
.kfg2__code{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.kfg2__code input{width:100%;box-sizing:border-box;height:54px;padding:0 14px;border-radius:13px;border:1px solid #343d5a;background:#1b2035;color:rgb(248,249,255);
 font:600 16px/1 Onest,system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.kfg2__code input::placeholder{color:rgb(120,130,160);text-transform:none;letter-spacing:0}
.kfg2__code input:focus{outline:none;border-color:rgb(91,116,254);box-shadow:0 0 0 3px rgba(91,116,254,.25)}
.kfg2__go{height:54px;border:0;border-radius:13px;background:rgb(41,48,77);color:#fff;font:700 16px/1 Onest,system-ui,sans-serif;cursor:pointer}
.kfg2__go[aria-busy="true"]{opacity:.6}
.kfg2__msg{min-height:18px;margin:0;font-size:13.5px;line-height:1.4;color:rgb(160,171,199)}
.kfg2__msg.is-err{color:#ff8a8a}.kfg2__msg.is-ok{color:#5ff0b6}
.kfg2__where{margin:2px 0 0;font-size:12.5px;line-height:1.4;color:rgb(140,151,180)}   
.kfg2__done{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;text-align:center}
.kfg2__done b{font-family:Unbounded,system-ui,sans-serif;font-size:28px;font-weight:750;color:#5ff0b6}
.kfg2__done small{color:rgb(160,171,199);font-size:14px}
.kfg2__code+.kfg2__sum{margin-top:8px}`;let v=!1;function A(){if(v)return;v=!0;const t=document.createElement("style");t.dataset.kfg="1024a",t.textContent=E,document.head.appendChild(t)}g(A,"ensureCss");function C(t){try{const n=window.Telegram?.WebApp;if(n?.openLink){n.openLink(t);return}}catch{}window.open(t,"_blank","noopener")}g(C,"openLink");export function openKfg(t,{info:n,onDone:S,asSbp:z}={}){A();const m=(n?.cards||[]).filter(e=>e&&Number(e.rub)>0&&/^https:\/\/keysforgamers\.com\//.test(String(e.url||""))).sort((e,r)=>Number(e.rub)-Number(r.rub)),a=m.map(e=>Number(e.rub));let i=a.includes(1e3)?1e3:a[0];const N=d`<div class="kfg2">
    <div class="kfg2__head">${z?d`<img class="is-wide" src="assets/img/pay1001/sbpgift1024b-wide.svg" alt="" width="45" height="36" decoding="async"><b>СБП</b>`:d`<img src="assets/img/pay1001/giftcard1024.svg" alt="" width="36" height="36" decoding="async"><b>Подарочная карта</b>`}</div>
    <form class="kfg2__code" data-kfg-form novalidate>
      <input id="kfg-code" name="code" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" maxlength="40"
        placeholder="Код подарочной карты" inputmode="text" aria-label="Код подарочной карты">
      <button type="submit" class="kfg2__go" data-kfg-go>Активировать</button>
      <p class="kfg2__msg" data-kfg-msg aria-live="polite"></p>
      <p class="kfg2__where">Ключ не сохранили? На keysforgamers.com: «Аккаунт» → «Мои заказы» → ваш заказ → «Показать ключ».</p>   
    </form>
    <div class="kfg2__sum"><span class="kfg2__big" data-kfg-big>${o(i)}</span>
      <span class="kfg2__hint">${a.length?"от "+o(a[0])+" до "+o(a[a.length-1]):""}</span></div>
    <div class="kfg2__presets" role="group" aria-label="Номинал подарочной карты">${a.map(e=>d`<button type="button" class="preset" data-kfg-nom="${e}" aria-pressed="${String(e===i)}">${o(e)}</button>`)}</div>
    ${O({label:"Перейти к оплате",variant:"deposit",size:"xl",block:!0,type:"button",cls:"kfg2__pay",attrs:{"data-kfg-pay":""}})}
  </div>`,b=h.openModal({title:"Пополнить баланс",body:N}),s=b.el||document,L=s.querySelector("[data-kfg-big]");s.querySelectorAll("[data-kfg-nom]").forEach(e=>e.addEventListener("click",()=>{i=Number(e.dataset.kfgNom),L.textContent=o(i),s.querySelectorAll("[data-kfg-nom]").forEach(r=>r.setAttribute("aria-pressed",String(Number(r.dataset.kfgNom)===i)))})),s.querySelector("[data-kfg-pay]")?.addEventListener("click",()=>{const e=m.find(r=>Number(r.rub)===i);e&&q({amount:o(i),url:String(e.url),openLink:C})});const _=s.querySelector("[data-kfg-form]"),f=s.querySelector("#kfg-code"),c=s.querySelector("[data-kfg-msg]"),k=s.querySelector("[data-kfg-go]"),l=g((e,r="")=>{c.textContent=e,c.className="kfg2__msg"+(r?" is-"+r:"")},"say");let u=!1;return f?.addEventListener("input",()=>{c.classList.contains("is-err")&&l("")}),_?.addEventListener("submit",async e=>{if(e.preventDefault(),u)return;const r=String(f.value||"").trim();if(r.replace(/[^0-9a-zа-я]/gi,"").length<16){l("Вставьте код целиком.","err"),f.focus();return}u=!0,k?.setAttribute("aria-busy","true"),l("Проверяем код…");try{const p=await t.api.request("POST","/kfg/redeem",{code:r}),x=Number(p?.bonus)||0;_.outerHTML=`<div class="kfg2__done"><b>+${y(o(p?.rub))}</b><small>${x?y("на балансе, бонус +"+o(x)):"на балансе"}</small></div>`;try{S?.(p)}catch{}}catch(p){l(String(p?.message||"Не удалось активировать код. Попробуйте еще раз.").replace(/ё/g,"е").replace(/—/g,","),"err")}finally{u=!1,k?.removeAttribute("aria-busy")}}),b}g(openKfg,"openKfg");
