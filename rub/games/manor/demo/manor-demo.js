
(function(){
  function mkStore(key){
    var k=key||'rubup-demo-manor';
    return { load:function(){ try{return JSON.parse(localStorage.getItem(k)||"null"); }catch(_){ return null; } },
             save:function(v){ try{localStorage.setItem(k, JSON.stringify(v)); }catch(_){ } },
             get:function(){ try{return JSON.parse(localStorage.getItem(k)||"null"); }catch(_){ return null; } },
             set:function(v){ try{localStorage.setItem(k, JSON.stringify(v)); }catch(_){ } } };
  }
  function clone(v){ try{return JSON.parse(JSON.stringify(v)); }catch(_){ return v; } }
  var DEFAULT_MODES=[
    {id:'dusk',name:'Сумерки',p_bps:8000, ladder:[50,100,200,400,800,1600]},
    {id:'midnight',name:'Полночь',p_bps:5000, ladder:[100,250,500,1000,2500,5000]},
    {id:'bloodmoon',name:'Кровавая луна',p_bps:2500, ladder:[250,750,1500,4000,8000,15000]}
  ];
  function createServer(opts){
    opts=opts||{}; var wallet=opts.wallet||window.RubupDemoWallet||{get:function(){return 0;},debit:function(){return true;},credit:function(){return 0;}};
    var store=opts.store||mkStore(opts.storageKey||'rubup-demo-manor');
    var state=(store&&store.load&&store.load())||{inventory:[],history:[],round:0};
    function persist(){ try{store&&store.save&&store.save(state);}catch(_){} }
    function config(){ return { ok:true, modes: clone(DEFAULT_MODES), rtp:97, demo:true, min_bet:1, max_bet:1000000 }; }
    function bet(userId, amount, mode){ amount=Number(amount)||0; if(wallet.debit && !wallet.debit(amount,'manor:bet')) return {ok:false,error:'INSUFFICIENT_FUNDS'}; state.current={userId:userId||'demo',amount:amount,mode:mode||'dusk',step:0,alive:true,startedAt:Date.now(),ladder:(DEFAULT_MODES.find(function(m){return m.id===(mode||'dusk');})||DEFAULT_MODES[0]).ladder.slice()}; state.round=(state.round||0)+1; persist(); return {ok:true,run:clone(state.current),state:clone(state),round:clone(state.current),config:config()}; }
    function step(userId){ var r=state.current; if(!r||!r.alive) return {ok:false,error:'NO_RUN',state:clone(state)}; r.step=(r.step||0)+1; var bomb=Math.random() < Math.min(0.08 + r.step*0.06, 0.5); if(bomb){ r.alive=false; r.bomb=true; persist(); return {ok:true,bomb:true,step:r.step,run:clone(r),round:clone(r),state:clone(state)}; } var mult=+(1+r.step*0.12).toFixed(2); persist(); return {ok:true,bomb:false,step:r.step,mult:mult,run:clone(r),round:clone(r),state:clone(state)}; }
    function cashout(userId){ var r=state.current; if(!r||!r.alive) return {ok:false,error:'NO_RUN',state:clone(state)}; r.alive=false; var mult=+(1+(r.step||0)*0.12).toFixed(2); var win=Math.max(0,Math.floor((Number(r.amount)||0)*mult)); if(wallet.credit) wallet.credit(win,'manor:win'); state.history=[{type:'cashout',amount:r.amount,mult:mult,win:win,ts:Date.now(),mode:r.mode||'dusk'}].concat(state.history||[]).slice(0,50); persist(); return {ok:true,win:win,mult:mult,run:clone(r),round:clone(r),state:clone(state)}; }
    function award(){ return null; }
    return { wallet:wallet, store:store, bet:bet, step:step, cashout:cashout, award:award, state:function(){return clone(state);}, getState:function(){return clone(state);}, config:config, modes:function(){return clone(DEFAULT_MODES);} };
  }
  var storageApi = { "локальное": function(key){ return mkStore(key||'rubup-demo-manor'); }, local:function(key){ return mkStore(key||'rubup-demo-manor'); } };
  var api = { createServer:createServer, "хранилища": storageApi, storage:storageApi, Storage:storageApi, config:function(){ return {ok:true, modes:JSON.parse(JSON.stringify(DEFAULT_MODES)), rtp:97, demo:true, min_bet:1, max_bet:1000000}; } };
  window.ManorDemo = api;
  window.RubupManorDemo = window.RubupManorDemo || api;
})();
window.practiceLanes("manor",window.ManorDemo);
