export async function trainingAccess(){
 const tg=window.Telegram?.WebApp;
 const initData=tg?.initData;
 const guestNotice="Это тренировка. Нельзя вывести TON, деньги или получить настоящие NFT и подарки. Не отправляйте деньги.\n\nBu trening rejimi. Pul, NFT va sovg‘alarni chiqarib bo‘lmaydi. To‘liq o‘qib chiqdingizmi?";
 async function request(accept=false){
   if(!initData){
     try{
       const settings=await (await fetch("/bapi/config",{cache:"no-store"})).json();
       if(settings.requiresTelegram)return {error:"expired"};
     }catch{return {error:"server"}}
     return accept||sessionStorage.trainingAccepted?{ok:true}:{error:"consent",notice:guestNotice};
   }
   try{
     const response=await fetch("/bapi/access",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData,accept,refresh:true}),signal:AbortSignal.timeout(16000)});
     if(response.status===401)return {error:"expired"};
     return await response.json();
   }catch{return {error:"server"}}
 }
 const dialog=document.createElement("dialog");
 dialog.id="training-access";
 dialog.style.cssText="margin:auto;width:min(90vw,410px);max-height:85dvh;overflow:auto;border:1px solid #454963;padding:24px;border-radius:24px;color:#fff;background:#1c1f32;font:15px/1.5 system-ui";
 dialog.addEventListener("cancel",e=>e.preventDefault());
 document.body.append(dialog);
 let gate=await request();
 while(!gate.ok){
   dialog.replaceChildren();
   const h=document.createElement("h2"),p=document.createElement("p");
   h.textContent="RubUP · Training";
   p.style.cssText="white-space:pre-line;margin:16px 0;color:#d6d9ef";
   p.textContent=gate.notice||(gate.missing?"Подпишитесь на каналы и нажмите «Проверить».":gate.error==="expired"?"Откройте Mini App заново через Telegram.":"Не удалось проверить доступ. Попробуйте ещё раз.");
   dialog.append(h,p);
   for(const name of gate.missing||[]){
     const a=document.createElement("a"); a.href="https://t.me/"+name;a.textContent="@"+name;
     a.target="_blank";a.rel="noopener";a.style.cssText="display:block;color:#adbaff;padding:9px";
     if(tg?.openTelegramLink)a.onclick=e=>{e.preventDefault();tg.openTelegramLink(a.href)};
     dialog.append(a);
   }
   const btn=document.createElement("button");
   btn.textContent=gate.notice?"Ha, o‘qidim / Да, прочитал":"Tekshirish / Проверить";
   btn.style.cssText="font:inherit;width:100%;color:white;background:#6764fa;border:0;border-radius:22px;padding:13px;margin-top:12px";
   dialog.append(btn);
   if(!dialog.open)dialog.showModal();
   await new Promise(resolve=>btn.onclick=resolve);
   btn.disabled=true;
   if(!initData)sessionStorage.trainingAccepted="yes";
   gate=await request(gate.error==="consent");
 }
 dialog.close();dialog.remove();
}
