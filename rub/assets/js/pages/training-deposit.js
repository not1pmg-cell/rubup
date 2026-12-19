const number=new Intl.NumberFormat("ru-RU");
const isUzbek=()=>/^uz(?:-|$)/i.test(globalThis.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || navigator.language);
export function renderDeposit(root,ctx){
 const sheet=!!ctx.depositSheet;
 const uz=isUzbek();
 const label=(ru,uzbek)=>uz?uzbek:ru;
 const practice=label("тренировочных TON","trening TON");
 const view=document.createElement("section");
 view.className="practice-deposit";
 view.innerHTML=`<style>
 .practice-deposit{box-sizing:border-box;width:100%;max-width:520px;margin:auto;padding:18px 14px 30px;color:#f5f6ff;font:500 15px/1.45 system-ui}
 .ds-content .practice-deposit{padding:4px 0 14px}
 .practice-deposit h1{font:800 24px/1.2 system-ui;margin:0 0 16px}
 .practice-deposit p{margin:8px 0;color:#bac2de;font-size:14px}
 .practice-deposit form{display:grid;gap:10px;background:#212740;border:1px solid #353e60;padding:16px;border-radius:24px}
 .practice-deposit .td-head{font-weight:750;font-size:18px}
 .practice-deposit .td-notice{background:linear-gradient(110deg,#273563,#322d57);padding:13px 15px;border:1px solid #485487;border-radius:16px}
 .practice-deposit .td-notice p{color:#d6dffb;margin:6px 0 0;font-size:13px}
 .practice-deposit .td-result{padding:12px 0 6px;display:grid;gap:3px;color:#c2cbe7;font-size:14px}
 .practice-deposit .td-result small{color:#c2cbe7;font-size:13px}
 .practice-deposit input[aria-invalid=true],.practice-deposit output[data-invalid]{color:#ffce94}
 .practice-deposit output[data-invalid]{font-size:16px}
 .practice-deposit button:focus-visible{outline:2px solid #adbeff;outline-offset:2px}
 .practice-deposit .td-methods{display:flex;gap:6px;background:#161b30;padding:4px;border-radius:18px}
 .practice-deposit .td-methods button{display:flex;align-items:center;justify-content:center;gap:7px;background:transparent;padding:9px 4px}
 .practice-deposit .td-methods svg{width:20px;height:20px}
 .practice-deposit [role=status]:empty{display:none}
 .practice-deposit .td-rate{font-size:14px;color:#b7c3ff;margin-top:2px}
 .practice-deposit .td-row{display:flex;align-items:center;background:#171b30;border-radius:15px;border:1px solid #444e75;padding:0 14px;gap:10px}
 .practice-deposit .td-row:focus-within{border-color:#8b87ff}
 .practice-deposit input{min-width:0;width:100%;font:700 22px/1.3 system-ui;color:#fff;background:none;border:none;padding:12px 0;outline:none}
 .practice-deposit .td-presets{display:flex;gap:8px}
 .practice-deposit button,.practice-deposit a{cursor:pointer;flex:1;text-align:center;padding:11px 8px;border:0;border-radius:15px;background:#343d5d;font:inherit;font-weight:700;color:#f8f9ff;text-decoration:none}
 .practice-deposit button[aria-pressed=true]{background:#514f90;box-shadow:inset 0 0 0 1px #9c9bff}
 .practice-deposit output{font-size:24px;font-weight:800;color:#8fe6d5;overflow-wrap:anywhere}
 .practice-deposit button[type=submit]{padding:14px;background:linear-gradient(120deg,#557dff,#805cf6);border-radius:26px}
 .practice-deposit button:disabled{cursor:default;opacity:.58}
 .practice-deposit .td-links{display:grid;gap:10px;margin-top:14px}
 .practice-deposit [role=status]{font-size:14px;color:#e3e7ff}
 .practice-deposit [hidden]{display:none!important}
 </style>
 ${sheet?"":'<h1 id="page-title">'+label("Пополнить баланс","Balansni to‘ldirish")+'</h1>'}
 <form>
   <div class="td-notice" id="td-notice">
     <div class="td-head">${label("Тренировочный депозит","Trening depoziti")}</div>
     <p>${label("Баланс можно использовать только для тренировки. Вывести его, обменять на деньги или реальные подарки нельзя. Настоящие TON и Stars не списываются.","Bu balans faqat mashq uchun. Uni yechib olish, pulga yoki haqiqiy sovg‘alarga almashtirish mumkin emas. Haqiqiy TON va Stars hisobingizdan olinmaydi.")}</p>
   </div>
   <div class="td-methods" role="group" aria-label="${label("Валюта","Valyuta")}">
     <button type="button" data-currency="TON"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#26a5f5"/><path d="M5 7H19L12 19Z M12 7V19" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/></svg>TON</button>
     <button type="button" data-currency="STARS"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#ffca46" d="M12 1 15.4 8 23 9.1 17.5 14.5 18.8 22 12 18.4 5.2 22 6.5 14.5 1 9.1 8.6 8Z"/></svg>Stars</button>
   </div>
   <div class="td-rate"></div>
   <div><label for="td-amount">${label("Сумма для тренировки","Mashq uchun miqdor")}</label>
    <div class="td-row"><input id="td-amount" aria-describedby="td-notice" type="text" inputmode="decimal" maxlength="12" autocomplete="off" required value="1"><b>TON</b></div>
   </div>
   <div class="td-presets">${[1,2,5,10].map(n=>`<button type="button" data-value="${n}">${n}</button>`).join("")}</div>
   <div class="td-result">
     <span>${label("К зачислению","Hisobga tushadi")}</span>
     <output for="td-amount" aria-live="polite"></output>
     <small>${label("Заявка бесплатная. Баланс обновится после подтверждения администратором.","So‘rov bepul. Admin tasdiqlagach, balans yangilanadi.")}</small>
   </div>
   <div role="status" aria-live="polite"></div>
   <button type="submit" disabled>${label("Отправить заявку","So‘rov yuborish")}</button>
   <button type="button" data-refresh hidden>${label("Проверить статус","Holatni tekshirish")}</button>
 </form>
 ${sheet?"":`<div class="td-links"><a href="#/wallet/history">${label("История операций","Amaliyotlar tarixi")}</a><a href="#/friends">${label("Пригласить друзей","Do‘stlarni taklif qilish")}</a><a href="#/">${label("К играм","O‘yinlarga qaytish")}</a></div>`}`;
 root.replaceChildren(view);
 const el=s=>view.querySelector(s),form=el("form"),amount=el("input"),submit=el("[type=submit]"),refresh=el("[data-refresh]"),status=el("[role=status]");
 const presets=[...view.querySelectorAll("[data-value]")];
 const methods=[...view.querySelectorAll("[data-currency]")];
 const values={TON:[1,2,5,10],STARS:[50,100,250,500]};
 let currency="TON",rates={TON:{units:1,credit:1000,step:0.001,max:10000},STARS:{units:100,credit:1000,step:1,max:1000000}};
 let timer,busy=false,locked=false,enabled=false,pending;
 function units(){
   const raw=amount.value.trim().replace(",",".");
   if(!(currency==="TON"?/^\d+(?:\.\d{1,3})?$/:/^\d+$/).test(raw))return NaN;
   return Number(raw);
 }
 function update(){
   const n=units(),rate=rates[currency],ok=n>=rate.step&&n<=rate.max;
   const unit=currency==="TON"?"TON":"Stars";
   amount.inputMode=currency==="TON"?"decimal":"numeric";
   el(".td-row b").textContent=unit;
   el(".td-rate").textContent=locked&&(!pending.currency||Math.abs(pending.credit-n*rate.credit/rate.units)>1e-8)?label("Заявка по прежнему курсу","So‘rov avvalgi kursda yuborilgan"):rate.units+" "+unit+" = "+number.format(rate.credit)+" "+practice;
   const credit=locked?pending.credit:Math.round(n*rate.credit*1000/rate.units)/1000;
   amount.setAttribute("aria-invalid",String(!ok));
   el("output").toggleAttribute("data-invalid",!ok);
   el("output").textContent=ok?number.format(credit)+" "+practice:number.format(rate.step)+" – "+number.format(rate.max)+" "+unit;
   for(const btn of methods){
     btn.disabled=busy||locked;
     btn.setAttribute("aria-pressed",String(btn.dataset.currency===currency));
   }
   presets.forEach((btn,i)=>{btn.textContent=btn.dataset.value=String(values[currency][i])});
   submit.disabled=busy||locked||!ok||!enabled;
   refresh.disabled=busy;
   amount.disabled=busy||locked;
   for(const btn of presets){
     btn.disabled=busy||locked;btn.setAttribute("aria-pressed",String(Number(btn.dataset.value)===n));
   }
 }
 async function sync(action){
   if(busy)return;clearTimeout(timer);
   const initData=window.Telegram?.WebApp?.initData;
   if(!initData){status.textContent=label("Откройте Mini App в Telegram, чтобы отправить заявку.","So‘rov yuborish uchun Mini App’ni Telegram orqali oching.");update();return}
   busy=true;update();
   try{
     const result=await fetch("/bapi/training-deposit",{method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({initData,action,currency,units:units()}),signal:AbortSignal.timeout(12000)});
     if(!result.ok)throw Error();
     const data=await result.json(),req=data.request;
     rates=data.rates||rates;pending=req;enabled=data.enabled;locked=req?.status==="pending"||req?.status==="approved";
     if(locked){currency=req.currency||"TON";amount.value=req.units}
     if(req?.status==="approved"){
       const client=await import("../bonus-client.js?v=sync1");
       await client.claim();
       locked=false;req.status="claimed";
     }
     status.textContent=!enabled?label("Заявки временно недоступны.","Hozircha so‘rov yuborib bo‘lmaydi."):({
       pending:label("Заявка принята. Ожидаем решения администратора.","So‘rov qabul qilindi. Admin tasdig‘i kutilmoqda."),
       approved:label("Одобрено. Зачисляем на баланс…","Tasdiqlandi. Balans yangilanmoqda…"),
       declined:label("Последняя заявка отклонена. Можно отправить новую.","So‘rov rad etildi. Yangisini yuborishingiz mumkin."),
       claimed:label("Последнее пополнение","Oxirgi to‘ldirish")+" · "+number.format(req?.credit||0)+" "+practice
     }[req?.status]||"");
     refresh.hidden=enabled&&!locked;submit.hidden=locked;
   }catch{status.textContent=label("Проверьте статус заявки перед повторной отправкой.","Qayta yuborishdan oldin so‘rov holatini tekshiring.");enabled=false;refresh.hidden=false}
   finally{
     busy=false;update();
     if(locked)timer=setTimeout(()=>{if(view.isConnected)sync("status")},4500);
   }
 }
 for(const btn of methods)btn.onclick=()=>{
   if(currency===btn.dataset.currency)return;
   currency=btn.dataset.currency;amount.value=rates[currency].units;update();
 };
 for(const btn of presets)btn.onclick=()=>{amount.value=btn.dataset.value;update()};
 amount.oninput=update;
 form.onsubmit=e=>{e.preventDefault();if(!submit.disabled)sync("request")};
 refresh.onclick=()=>sync("status");
 update();sync("status");
}
