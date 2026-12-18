"use strict";
const crypto = require("node:crypto");
const games = new Set(["upgrade","giftstorm","rocket","cases","case-battle","cow","reys","manor","mines","blackjack","plinko","merge","arena"]);
const sessions = new Map();
const ttl = 22000;
// The roster stores only short-lived opaque handles and a masked first name.
// An open game counts as a viewer. Only activity is listed under LIVE.
function presence(user, body, now = Date.now()) {
  for (const [key,row] of sessions) if (now-row.seen >= ttl) sessions.delete(key);
  const id = String(user.id);
  if (body.hidden) { sessions.delete(id); return {online:0,counts:{},players:[]}; }
  const game = games.has(body.game) ? body.game : "";
  const old = sessions.get(id);
  const name = Array.from(String(user.first_name || "").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim());
  const row = {key:old?.key || crypto.randomBytes(12).toString("hex"),name:name.length ? name[0]+(name.length>1?"•••":"") : "•",game,seen:now,
    action:old?.game===game?old.action:0};
  if (body.action === true && game) row.action = now;
  sessions.set(id,row);
  const counts = Object.create(null), players = [];
  for (const member of sessions.values()) {
    if(!member.game||!member.action||now-member.action>=ttl) continue;
    const key = member.game === "case-battle" ? "cases" : member.game;
    counts[key]=(counts[key]||0)+1;
    if (member.action && now-member.action < ttl) players.push({key:member.key, name:member.name, game:member.game, me:member.key===row.key, at:member.action});
  }
  players.sort((a,b)=>b.at-a.at);
  return {online:sessions.size, counts, players:players.slice(0,60)};
}
module.exports = {presence};
