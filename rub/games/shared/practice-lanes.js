// Bridge for the supplied single-player road and door views. Local training credits only.
window.practiceLanes=function(kind,api){
 const original=api.createServer;
 api.createServer=function(options){
   const server=original(options),wallet=options.wallet;
   const key="rubup-practice-"+kind;
   const config=server.config();
   for(const m of config.modes){
     if(kind==="manor"){
       if(m.id==="bloodmoon"){m.id="nightmare";m.name="Кошмар"}
       const base={dusk:1.1,midnight:1.24,nightmare:1.55}[m.id]||1.2;
       m.ladder=Array.from({length:6},(_,i)=>Math.round(10000*base**(i+1)));
     }else m.ladder=m.ladder.map(x=>Math.round(x*10000));
     m.lanes=m.ladder.length;
   }
   server.handle=function(method,path,input={}){
    const state=JSON.parse(localStorage.getItem(key)||"{}");
    const respond=(body,status=200)=>({status,body});
    const invalid=error=>respond({error},400);
    if(path==="/state")return respond({...state,config,balance:wallet.get()});
    if(path==="/config")return respond(config);
    if(path==="/fair")return respond({demo:true});
    const r=state.round;
    if(path==="/start"){
      if(r)return respond({round:r});
      const mode=config.modes.find(m=>m.id===input.mode)||config.modes[0];
      const stake=Number(input.stake);
      if(!Number.isFinite(stake)||stake<=0||stake>1e6)return invalid("Проверьте сумму");
      if(!wallet.debit(stake))return respond({error:"Недостаточно средств"},402);
      state.round={id:Date.now(),mode:mode.id,stake,step:0,status:"active",lanes:mode.lanes,ladder:mode.ladder,mult_bps:10000,payout:stake,gift_plan:[]};
      delete state.closed;
      localStorage.setItem(key,JSON.stringify(state));
      return respond({round:state.round,balance:wallet.get()});
    }
    if(!r||input.round_id!==r.id)return invalid("Раунда нет");
    if(path==="/step"){
      if(input.lane!==r.step+1)return invalid("Обновите раунд");
      const bps=r.ladder[r.step];
      const rng=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
      r.hit=rng>=r.mult_bps/bps;
      r.step++;r.mult_bps=r.hit?0:bps;
      r.payout=Math.round(r.stake*r.mult_bps/10000);
      r.done=r.hit||r.step===r.lanes;
    }else if(path==="/cash"&&r.step>0)r.done=true;
    else return invalid("Сначала сделайте шаг");
    if(r.done){
       r.status=r.hit?"lost":"won";r.cash=r.payout;
       state.closed=r;state.round=null;
       if(r.payout)wallet.credit(r.payout);
    }
    localStorage.setItem(key,JSON.stringify(state));
    return respond({...r,balance:wallet.get()});
   };
   return server;
 };
};
