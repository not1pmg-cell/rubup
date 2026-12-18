window.trainingArena=async function(action,stake,pool,gift=false){
 const tg=parent.Telegram?.WebApp, wallet=window.RubupDemoWallet;
 if(!tg?.initData)throw Error("Для Арены откройте приложение через Telegram");
 const key="arena-training:"+tg.initDataUnsafe?.user?.id;
 const saved=JSON.parse(localStorage.getItem(key)||"{}");
 if(action==="bet"&&!gift&&stake>wallet.balance())throw Error("Недостаточно средств");
 if(action==="bet"&&pool===saved.pool)throw Error("Вы уже участвуете");
 const op=saved.op||crypto.randomUUID();
 if(action==="bet")localStorage.setItem(key,JSON.stringify({...saved,op,stake,gift,target:pool}));
 const r=await fetch("/bapi/arena",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData:tg.initData,op,stake,pool,action,ack:saved.ack}),signal:AbortSignal.timeout(6000)});
 const data=await r.json();
 if(!r.ok||data.error)throw Error(data.error||"Перезапустите приложение");
 const local=JSON.parse(localStorage.getItem(key)||"{}");
 if(data.me.amount>0&&local.target===data.pool.id&&local.pool!==data.pool.id){
    local.pool=data.pool.id;
    if(!local.gift)wallet.debit(data.me.amount);
    parent.postMessage({type:"training:round"},location.origin);
 }
 if(data.payment&&local.ack!==data.payment.id){
   if(!local.gift&&local.pool===data.payment.id)wallet.credit(data.payment.amount);
   local.ack=data.payment.id;
 }
 localStorage.setItem(key,JSON.stringify(local));
 return data;
};
