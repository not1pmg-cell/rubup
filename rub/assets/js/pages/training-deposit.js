const number=new Intl.NumberFormat("ru-RU");
export function renderDeposit(root,ctx){
 const tab=ctx.params?.tab||ctx.query?.tab;
 const sheet=!!ctx.depositSheet;
 const view=document.createElement("section");
 view.className="practice-deposit";
 view.innerHTML=`<style>
 .practice-deposit{box-sizing:border-box;width:100%;max-width:520px;margin:auto;padding:18px 14px 30px;color:#f5f6ff;font:500 15px/1.45 system-ui}
 .ds-content .practice-deposit{padding:4px 0 14px}
 .practice-deposit h1{font:800 24px/1.2 system-ui;margin:0 0 16px}
 .practice-deposit p{margin:8px 0;color:#bac2de;font-size:14px}
 .practice-deposit form{display:grid;gap:14px;background:#212740;border:1px solid #353e60;padding:18px;border-radius:24px}
 .practice-deposit .td-head{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:700}
 .practice-deposit .td-rate{background:#3e4169;color:#dce0ff;padding:4px 12px;border-radius:18px}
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
 ${sheet?"":'<h1 id="page-title">Пополнить баланс</h1>'}
 ${tab==="withdraw"?'<p>Вывод недоступен в тренировочном режиме.</p>':""}
 <form>
   <div class="td-head"><strong>Тренировочный депозит</strong><span class="td-rate">×100</span></div>
   <div><label for="td-amount">Сумма для тренировки</label>
    <div class="td-row"><input id="td-amount" type="number" inputmode="numeric" step="1" min="1" max="10000" required value="1"><b>TON</b></div>
   </div>
   <div class="td-presets">${[1,2,5,10].map(n=>`<button type="button" data-value="${n}">${n}</button>`).join("")}</div>
   <div>К зачислению<br><output for="td-amount"></output>
   <p>Бесплатно. После одобрения администратором откройте приложение заново. Не отправляйте деньги. Вывод недоступен.</p></div>
   <div role="status" aria-live="polite"></div>
   <button type="submit" disabled>Отправить заявку</button>
   <button type="button" data-refresh hidden>Проверить статус</button>
 </form>
 ${sheet?"":'<div class="td-links"><a href="#/wallet/history">История операций</a><a href="#/friends">Пригласить друзей</a><a href="#/">К играм</a></div>'}`;
 root.replaceChildren(view);
 const el=s=>view.querySelector(s),form=el("form"),amount=el("input"),submit=el("[type=submit]"),refresh=el("[data-refresh]"),status=el("[role=status]");
 const presets=[...view.querySelectorAll("[data-value]")];
 let busy=false,locked=false,enabled=false;
 function update(){
   const n=amount.valueAsNumber,ok=Number.isSafeInteger(n)&&n>0&&n<=10000;
   el("output").textContent=ok?number.format(n*100)+" TON":"От 1 до 10 000 TON";
   submit.disabled=busy||locked||!ok||!enabled;
   refresh.disabled=busy;
   amount.disabled=busy||locked;
   for(const btn of presets){
     btn.disabled=busy||locked;btn.setAttribute("aria-pressed",String(Number(btn.dataset.value)===n));
   }
 }
 async function sync(action){
   if(busy)return;
   const initData=window.Telegram?.WebApp?.initData;
   if(!initData){status.textContent="Откройте Mini App в Telegram, чтобы отправить заявку.";update();return}
   busy=true;update();
   try{
     const result=await fetch("/bapi/training-deposit",{method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({initData,action,units:amount.valueAsNumber}),signal:AbortSignal.timeout(12000)});
     if(!result.ok)throw Error();
     const data=await result.json(),req=data.request;
     enabled=data.enabled;locked=req?.status==="pending"||req?.status==="approved";
     if(locked)amount.value=req.units;
     status.textContent=!enabled?"Заявки временно недоступны.":({
       pending:"Заявка принята. Ожидаем решения администратора.",
       approved:"Одобрено. Закройте Mini App и откройте снова для зачисления.",
       declined:"Последняя заявка отклонена. Можно отправить новую.",
       claimed:"Последнее пополнение · "+number.format(req?.credit||0)+" тренировочных TON"
     }[req?.status]||"");
     refresh.hidden=enabled&&!locked;submit.hidden=locked;
   }catch{status.textContent="Проверьте статус заявки перед повторной отправкой.";enabled=false;refresh.hidden=false}
   finally{busy=false;update()}
 }
 for(const btn of presets)btn.onclick=()=>{amount.value=btn.dataset.value;update()};
 amount.oninput=update;
 form.onsubmit=e=>{e.preventDefault();if(!submit.disabled)sync("request")};
 refresh.onclick=()=>sync("status");
 update();sync("status");
}
