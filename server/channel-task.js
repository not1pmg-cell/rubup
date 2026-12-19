"use strict";
const {member} = require("./access");

const channelId = -1005639556324;
const url = "https://t.me/+ukOI_nQmJEI5NDJi";
const reward = 100;

// Both tabs share this claim. Re-read the marker after awaiting Telegram,
// then change the wallet and the marker without another asynchronous step.
async function channelTask(u, action, tg, grant) {
  const info = {reward, url, claimed:!!u.channelRewardAt};
  if (action === "status" || info.claimed) return info;
  if (action !== "check") return {...info, error:"bad_action"};
  let result;
  try {
    result = await tg("getChatMember", {chat_id:channelId, user_id:Number(u.id)});
  } catch {}
  if (!result?.ok) return {...info, error:"check_failed"};
  if (!member(result.result)) return {...info, error:"not_subscribed"};
  if (u.channelRewardAt) return {...info, claimed:true};
  grant(reward);
  u.channelRewardAt = Date.now();
  return {...info, claimed:true, credited:reward};
}
module.exports = {channelTask};
