// Local games share a RUB wallet. Store the last confirmed server value separately
// so a second device opening the app never uploads its cached total.
const key = "rubup.training.sync.v1";
const legacy = "rubup.training.before-sync";
function read() {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function exclusive(run) {
  return navigator.locks?.request ? navigator.locks.request(key,run) : run();
}

export function trainingSync({wallet, post, rate, notice}) {
  let owner, applying = false, queue = Promise.resolve(), timer, active = false;
  const cents = () => Math.round(wallet.get()*100);
  function install(state, local = state.cents) {
    const amount = Math.max(0,local);
    applying = true;
    try {
      localStorage.setItem(key, JSON.stringify(state));
      if (amount !== cents()) (wallet.restore || wallet.set).call(wallet,amount/100);
    } finally { applying = false; }
  }
  function verify(data) {
    const w = data.wallet;
    if (!w || !/^\d+$/.test(w.owner) || !Number.isSafeInteger(w.cents) || w.cents<0 ||
        !Number.isSafeInteger(w.version) || (owner && w.owner!==owner)) throw Error("Invalid wallet");
    rate(data.ton_rate);
    return w;
  }

  async function reconcile(initial) {
    let state = read();
    if (!owner || state?.owner !== owner) throw Error("Account changed");
    for (let attempt=0; attempt<5; attempt++) {
      const delta = cents() - state.cents;
      if (!state.op && delta) {
        // Save the ID before sending. Reloads and lost replies reuse this ID.
        state.op = {owner,delta,version:state.version,id:crypto.randomUUID()};
        localStorage.setItem(key,JSON.stringify(state));
      }
      const op = state.op;
      const data = op || !initial ? await post("training-wallet",{op}) : initial;
      initial = null;
      const next = verify(data);
      if (read()?.owner !== owner) throw Error("Account changed");
      if (data.result === "stale" && next.version > op.version && next.version - op.version < 128) {
        // Rebase only this device's change, retaining the same operation ID.
        op.version = next.version;
        localStorage.setItem(key,JSON.stringify(state));
        continue;
      }
      // Include further plays that completed while this response was in flight.
      const remaining = cents() - state.cents - (op?.delta || 0);
      install(next,next.cents + remaining);
      if (data.result === "rejected" || data.result === "stale") {
        notice("Счёт изменился на другом устройстве. Баланс обновлён с сервера.");
      }
      if (!remaining || cents() === next.cents) return data.pending;
      state = next;
    }
    throw Error("Busy wallet");
  }

  function enqueue(run) {
    const work = queue.then(()=>exclusive(run));
    queue = work.catch(()=>{});
    return work;
  }
  const refresh = () => enqueue(()=>reconcile());
  const claim = start => enqueue(async()=>{
    const data = await post("claim",{start});
    const next = verify(data);
    const state = read();
    owner = next.owner;
    if (state?.owner !== owner || localStorage.getItem(wallet.KEY) === null) {
      // Legacy balances have no signed owner. Back up the local value, never
      // add it to the account or copy a previous Telegram user's credits.
      if (!state && !localStorage.getItem(legacy) && cents()>0) {
        localStorage.setItem(legacy,localStorage.getItem(wallet.KEY));
      }
      install(next);
    } else await reconcile(data);
    return data.credits || [];
  });

  function watch(on, claimPending) {
    if (active) return;
    active = true;
    let warned=false, polling=false, again=false;
    const poll=()=>{
      clearTimeout(timer);
      if (polling) { again=true; return; }
      polling=true;
      refresh().then(pending=>pending && claimPending()).then(()=>{warned=false},()=>{
        if (!warned) notice("Нет синхронизации баланса. Повторим при подключении.");
        warned=true;
      }).finally(()=>{
        polling=false;
        if (again) { again=false; poll(); }
      });
    };
    on("wallet",()=>{
      if (applying) return;
      clearTimeout(timer);
      timer=setTimeout(poll,90);
    });
    for(const event of ["online","focus","pageshow","pagehide"]) window.addEventListener(event,poll);
    document.addEventListener("visibilitychange",poll);
    setInterval(()=>{if (!document.hidden) poll()},4000);
  }
  return {claim,refresh,watch};
}

export function detachGuest(wallet) {
  if (read()?.owner) {
    localStorage.removeItem(key);
    wallet.set(0);
  }
}
