// One acknowledgement per Mini App launch, independent of past /start messages.
export async function trainingAccess(){
 const tg=window.Telegram?.WebApp;
 const initData=tg?.initData;
 const uz=tg?.initDataUnsafe?.user?.language_code==="uz"||navigator.language.startsWith("uz");
 const dialog=document.createElement("dialog");
 dialog.id="training-access";
 dialog.setAttribute("aria-labelledby","training-title");
 dialog.style.cssText="margin:auto;width:min(90vw,400px);max-height:84dvh;overflow:auto;box-sizing:border-box;border:1px solid #454963;padding:24px;border-radius:26px;color:#fff;background:linear-gradient(165deg,#2b3157,#1c1f32 58%);font:15px/1.5 system-ui";
 dialog.addEventListener("cancel",e=>e.preventDefault());
 document.body.append(dialog);
 const copy=uz?[
   "Muhim shartlar","Balans va sovg‘alar faqat o‘yin ichida ishlaydi. Depozit (TON yoki Telegram Stars) balansga tushadi, lekin uni yechib olish, pulga, haqiqiy NFT yoki Telegram sovg‘asiga almashtirish mumkin emas.",
   "O‘yindagi faolligingiz, qisqartirilgan ismingiz va mavjud Telegram profil rasmingiz boshqa ishtirokchilarga ko‘rinadi.",
   "To‘liq o‘qib chiqdingizmi?","Ha, o‘qidim"
 ]:[
   "Важные условия","Баланс и подарки существуют только внутри игры. Пополнение (TON или Telegram Stars) зачисляется на баланс, но вывести его, обменять на деньги, настоящие NFT или подарки Telegram нельзя.",
   "Другие участники видят вашу активность, сокращённое имя и доступное фото профиля Telegram.",
   "Вы прочитали условия?","Да, прочитал"
 ];
 async function request(){
   try{
     if(!initData){
       const response=await fetch("/bapi/config",{cache:"no-store",signal:AbortSignal.timeout(10000)});
       if(!response.ok)throw Error();
       return (await response.json()).requiresTelegram?{error:"expired"}:{ok:true};
     }
     const response=await fetch("/bapi/access",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData,accept:true,photos:true,refresh:true}),signal:AbortSignal.timeout(20000)});
     if(response.status===401)return {error:"expired"};
     return await response.json();
   }catch{return {error:"server"}}
 }
 let gate={error:"consent"};
 while(!gate.ok){
   const intro=gate.error==="consent";
   dialog.replaceChildren();
   function line(tag,text,css){
     const el=document.createElement(tag);el.textContent=text;el.style.cssText=css;
     dialog.append(el);return el;
   }
   line("div","RubUP","color:#ffda66;font-weight:900;font-size:17px");
   line("h2",copy[0],"font-size:22px;line-height:1.2;margin:10px 0 16px").id="training-title";
   if(intro){
     line("p",copy[1],"color:#eef0ff;margin:0 0 12px");
     line("p",copy[2],"color:#c7cde6;margin:0 0 16px");
     line("strong",copy[3],"display:block");
   }else{
     const message=gate.missing?(uz?"Kanallarga obuna bo‘ling.":"Подпишитесь на каналы и нажмите «Проверить»."):
       gate.error==="expired"?(uz?"Ilovani Telegram orqali qayta oching.":"Откройте приложение заново через Telegram."):
       (uz?"Tekshirib bo‘lmadi. Qayta urinib ko‘ring.":"Не удалось проверить доступ. Попробуйте ещё раз.");
     line("p",message,"margin:8px 0");
   }
   for(const name of gate.missing||[]){
     const a=line("a","@"+name,"display:block;color:#adbaff;padding:9px");
     a.href="https://t.me/"+name;a.target="_blank";a.rel="noopener";
     if(tg?.openTelegramLink)a.onclick=e=>{e.preventDefault();tg.openTelegramLink(a.href)};
   }
   const btn=line("button",intro?copy[4]:(uz?"Tekshirish":"Проверить"),"font:inherit;font-weight:700;width:100%;color:white;background:linear-gradient(125deg,#537bff,#8658fa);border:0;border-radius:22px;padding:13px;margin-top:15px;cursor:pointer");
   if(!dialog.open)dialog.showModal();
   await new Promise(resolve=>btn.onclick=resolve);
   btn.disabled=true;btn.textContent=uz?"Tekshirilmoqda…":"Проверяем…";
   gate=await request();
 }
 if(/^\/bapi\/avatar\/[a-f0-9]{36}$/.test(gate.avatar)){
   const {me}=await import("./data/mock.js");
   me.photo_url=gate.avatar;
   globalThis.trainingPhoto=gate.avatar;
 }
 dialog.close();dialog.remove();
}
