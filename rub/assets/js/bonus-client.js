import { me } from "./data/mock.js";
import { useTrainingRate, setBalance } from "./store.js";
import * as acc from "./demo-account.js";
import { trainingSync, detachGuest } from "./training-sync.js?v=1";

const tg = globalThis.Telegram?.WebApp;
const start = tg?.initDataUnsafe?.start_param || new URLSearchParams(location.search).get("tgWebAppStartParam") || "";
const toast = (message,type="info") => import("./ui.js").then(ui=>{
  ui.toast(message,{type,timeout:5000});
}).catch(()=>{});

export async function post(endpoint,params) {
  if (!tg?.initData) throw Error("Telegram required");
  const response = await fetch("/bapi/"+endpoint,{
    method:"POST", cache:"no-store", keepalive:true,
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({...params,initData:tg.initData}),
    signal:AbortSignal.timeout(12000)
  });
  if (!response.ok) throw Object.assign(Error("Request failed"),{status:response.status});
  return response.json();
}

const sync = trainingSync({wallet:acc.wallet,post,rate:useTrainingRate,notice:toast});
export const refreshWallet = sync.refresh;

export async function claim() {
  const credits = await sync.claim(start);
  for (const item of credits) {
    const plus = item.ton>0;
    acc.recordTrainingCredit(item);
    toast((plus?"Начислено ":"Списано ")+Math.abs(item.ton)+" тренировочных TON",plus?"success":"info");
  }
}

export async function startWallet() {
  if (!tg?.initData) {
    detachGuest(acc.wallet);
    const response = await fetch("/bapi/config",{cache:"no-store"});
    if (response.ok) {
      const settings = await response.json();
      if (settings.bot) me.bot_username = settings.bot;
      useTrainingRate(settings.ton_rate);
    }
    return;
  }
  await acc.load();
  await claim();
  setBalance(acc.wallet.get());
  sync.watch(acc.on,claim);
}
