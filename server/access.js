"use strict";

const notice = "Bu trening rejimi. Balans va sovg‘alar faqat mashq uchun. Pul yoki TON chiqarib, haqiqiy NFT yoki Telegram Gift olib bo‘lmaydi. Haqiqiy pul yubormang. O‘yin faolligingiz boshqa ishtirokchilarga qisqartirilgan ism bilan ko‘rinadi.\n\nЭто тренировка. Реальные выплаты, NFT и подарки недоступны. Не отправляйте деньги. Активность видна под сокращённым именем.\n\nTo‘liq o‘qib chiqdingizmi?";
const channels = settings => settings.channels || [];
const member = row => ["creator","administrator","member"].includes(row?.status) || (row?.status==="restricted" && row.is_member===true);
const checks = new Map();
async function access(db, user, tg, refresh=false) {
  const u=db.users[user.id];
  if(!u?.acceptedAt) return {error:"consent", notice};
  const required=channels(db.settings);
  if(!required.length) return null;
  const now=Date.now();
  const cached=checks.get(user.id);
  if(!refresh && cached?.channels===required && cached.until>now) return null;
  const missing=[];
  for(const name of required){
    try {
      const answer=await tg("getChatMember",{chat_id:"@"+name,user_id:user.id});
      if(!answer.ok)return {error:"check_failed"};
      if(!member(answer.result))missing.push(name);
    }catch{return {error:"check_failed"}}
  }
  if(missing.length) {checks.delete(user.id);return {error:"subscription",missing}}
  if(checks.size>5000)checks.clear();
  checks.set(user.id,{channels:required,until:now+60000});
  return null;
}
function prompt(gate){
  if(gate.error==="consent")return [notice,{inline_keyboard:[[{text:"✅ Ha, o‘qidim / Да, прочитал",callback_data:"entry:accept"}]]}];
  const buttons=(gate.missing||[]).map(name=>[{text:"@"+name,url:"https://t.me/"+name}]);
  buttons.push([{text:"🔄 Tekshirish / Проверить",callback_data:"entry:check"}]);
  return [gate.missing?"Davom etish uchun kanallarga obuna bo‘ling.\nПодпишитесь на каналы и нажмите «Проверить».":"Obunani tekshirib bo‘lmadi. Qayta urinib ko‘ring.",{inline_keyboard:buttons}];
}
module.exports={notice,access,prompt,channels};
