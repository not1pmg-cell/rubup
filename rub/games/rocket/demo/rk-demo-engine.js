/* Isolated non-financial visual demo shim for Rocket UI.
 * Provides window.RkDemo.DemoWallet and window.RkDemo.RocketEngine expected by game.js.
 * No real bets/balances/payouts. Demo-only local simulation for UI rendering/testing. */
(function(){
  'use strict';
  var KEY='rubup-demo-wallet';
  function r2(n){return Math.round((Number(n)||0)*100)/100;}
  function read(storage){
    try{
      var raw=storage?storage.getItem(KEY):localStorage.getItem(KEY);
      if(raw==null||raw==='') return 100000;
      var v=raw; try{v=JSON.parse(raw);}catch(_){ }
      if(typeof v==='number') return isFinite(v)?v:100000;
      if(v&&typeof v==='object'){
        for(var k of ['rub','balance','rubles','amount']){ if(v[k]!=null && isFinite(Number(v[k]))) return Number(v[k]); }
      }
      var n=Number(v); return isFinite(n)?n:100000;
    }catch(_){ return 100000; }
  }
  function write(storage,val){
    try{
      var v=r2(Math.max(0,Number(val)||0));
      var obj={rub:v,balance:v,updated:Date.now(),currency:'RUB',v:1};
      (storage||localStorage).setItem(KEY, JSON.stringify(obj));
      return v;
    }catch(_){ return r2(Math.max(0,Number(val)||0)); }
  }

  function DemoWallet(opts){
    opts=opts||{};
    this.storage=opts.storage||null;
    this.userId=opts.userId||'demo';
    this._onChange=typeof opts.onChange==='function'?opts.onChange:function(){};
    this._bal = read(this.storage);
    if(!(this._bal>=0)) this._bal=100000;
    write(this.storage,this._bal);
  }
  DemoWallet.prototype.balance=function(userId){
    var b=read(this.storage);
    if(!isFinite(b)||b<0) b=0;
    this._bal=b;
    return Math.floor(b);
  };
  DemoWallet.prototype.debit=function(userId,amount,meta){
    amount=Number(amount)||0;
    if(!(amount>0)) return true;
    var b=read(this.storage);
    if(b + 1e-9 < amount) return false;
    b = r2(b-amount);
    write(this.storage,b);
    this._bal=b;
    try{ this._onChange(Math.floor(b), {type:'debit',amount:amount,meta:meta}); }catch(_){ }
    return true;
  };
  DemoWallet.prototype.credit=function(userId,amount,meta){
    amount=Number(amount)||0;
    if(!(amount>0)) return this.balance(userId);
    var b=r2(read(this.storage)+amount);
    write(this.storage,b);
    this._bal=b;
    try{ this._onChange(Math.floor(b), {type:'credit',amount:amount,meta:meta}); }catch(_){ }
    return b;
  };
  DemoWallet.prototype.reset=function(){ write(this.storage,100000); this._bal=100000; try{this._onChange(100000,{type:'reset'});}catch(_){} };

  function now(){ return Date.now(); }
  function rnd(){ return Math.random(); }
  function clamp(n,a,b){ return Math.max(a, Math.min(b,n)); }

  function RocketEngine(opts){
    opts=opts||{};
    this.wallet=opts.wallet;
    this.clock=opts.clock||{now:now};
    this.userId=opts.userId||'demo';
    this.cfg=Object.assign({min_bet:10,max_bet:100000,max_payout:1000000,rtp_bps:9700,boom_bps:0,boom_mult:0,bet_s:8,crash_s:4.5}, opts.cfg||{});
    this.onBank=opts.onBank||function(){};
    this.onPhase=opts.onPhase||function(){};
    this.onBets=opts.onBets||function(){};
    this.onYouBet=opts.onYouBet||function(){};
    this.onCrash=opts.onCrash||function(){};
    this.onCashout=opts.onCashout||function(){};
    this.onBalance=opts.onBalance||function(){};
    this._bets=[];
    this._you=null;
    this._phase='betting';
    this._mult=1;
    this._start=now();
    this._betEnds=this._start + (this.cfg.bet_s||8)*1000;
    this._crashAt=this._pickCrash();
    this._running=false;
    this._timer=null;
  }
  RocketEngine.prototype._pickCrash=function(){
    // simple demo curve; no real RTP/money logic
    var r=Math.random();
    var m = 1.01 + Math.pow(r, 2.2) * 8; // mostly low multipliers
    if(Math.random()<0.08) m = 8 + Math.random()*25;
    return Math.max(1.01, Math.min(50, m));
  };
  RocketEngine.prototype.start=function(){ if(this._running) return; this._running=true; this._loop(); };
  RocketEngine.prototype._emitBank=function(){
    try{ this.onBank({bets:this._bets.slice(), count:this._bets.length}); }catch(_){ }
  };
  RocketEngine.prototype._emitPhase=function(){
    try{ this.onPhase({phase:this._phase, mult:this._mult, crashAt:this._crashAt, betEnds:this._betEnds, start:this._start}); }catch(_){ }
  };
  RocketEngine.prototype._loop=function(){
    var self=this;
    clearTimeout(this._timer);
    function tick(){
      if(!self._running) return;
      var t=now();
      if(self._phase==='betting'){
        if(t >= self._betEnds){
          self._phase='flying';
          self._start=t;
          self._mult=1;
          self._emitPhase();
        }
      } else if(self._phase==='flying'){
        var dt=(t-self._start)/1000;
        self._mult = Math.max(1, Math.exp(dt*0.22));
        if(self._mult >= self._crashAt){
          self._mult = self._crashAt;
          self._phase='crash';
          try{ self.onCrash({mult:self._crashAt}); }catch(_){ }
          self._emitPhase();
          self._timer=setTimeout(function(){
            self._bets=[]; self._you=null; self._mult=1; self._phase='betting'; self._start=now(); self._betEnds=self._start + (self.cfg.bet_s||8)*1000; self._crashAt=self._pickCrash();
            self._emitBank(); self._emitPhase(); self._timer=setTimeout(tick, 100);
          }, 2500);
          return;
        }
        self._emitPhase();
      }
      self._timer=setTimeout(tick, 100);
    }
    this._emitPhase(); this._emitBank(); tick();
  };
  RocketEngine.prototype.bet=function(userId, amount){
    amount=Math.floor(Number(amount)||0);
    if(this._phase!=='betting') return {ok:false,error:'round'};
    if(!(amount>= (this.cfg.min_bet||10))) return {ok:false,error:'min'};
    if(amount > (this.cfg.max_bet||100000)) return {ok:false,error:'max'};
    if(!this.wallet || !this.wallet.debit(userId, amount, {game:'rocket'})) return {ok:false,error:'funds'};
    var bet={userId:userId, amount:amount, cashed:false, cashout:null, profit:0, name:'Вы'};
    this._bets.push(bet);
    if(userId===this.userId) { this._you=bet; try{ this.onYouBet(bet);}catch(_){ } }
    this._emitBank();
    try{ this.onBalance(this.wallet.balance(userId)); }catch(_){ }
    return {ok:true, bet:bet};
  };
  RocketEngine.prototype.cashout=function(userId){
    if(this._phase!=='flying') return {ok:false,error:'phase'};
    var bet=null;
    for(var i=0;i<this._bets.length;i++){ if(this._bets[i].userId===userId && !this._bets[i].cashed){ bet=this._bets[i]; break; } }
    if(!bet) return {ok:false,error:'nobet'};
    bet.cashed=true;
    bet.cashout=this._mult;
    bet.profit=r2(bet.amount * this._mult);
    try{ this.wallet.credit(userId, bet.profit, {game:'rocket',mult:this._mult}); }catch(_){ }
    try{ this.onCashout({userId:userId, amount:bet.amount, mult:this._mult, payout:bet.profit}); }catch(_){ }
    try{ this.onBalance(this.wallet.balance(userId)); }catch(_){ }
    this._emitBank();
    return {ok:true, mult:this._mult, payout:bet.profit};
  };
  RocketEngine.prototype.state=function(){
    return {phase:this._phase, mult:this._mult, bets:this._bets.slice(), you:this._you, crashAt:this._crashAt, betEnds:this._betEnds};
  };
  RocketEngine.prototype.fastForward=function(ms){
    // demo-only visual shim: no financial effect
    try{ if(this._phase==='betting') this._betEnds = Date.now() - 1; return true; }catch(_){ return false; }
  };
  RocketEngine.prototype.reset=function(){
    this._bets=[]; this._you=null; this._mult=1; this._phase='betting'; this._start=Date.now(); this._betEnds=this._start + (this.cfg.bet_s||8)*1000; this._crashAt=this._pickCrash(); this._emitBank(); this._emitPhase();
  };
  RocketEngine.prototype.tick=function(dt){
    // demo-only visual shim; main loop uses internal timer, but game may call tick().
    try{
      if(!this._running) this.start();
      // return current state shape defensively
      return this.state();
    }catch(_){ return {phase:this._phase||'betting', mult:this._mult||1, bets:this._bets||[], you:this._you||null}; }
  };
  RocketEngine.prototype.getBets=function(){ return (this._bets||[]).slice(); };
  RocketEngine.prototype.getBank=function(){ return {bets:(this._bets||[]).slice(), count:(this._bets||[]).length}; };
  RocketEngine.prototype.getState=function(){ return this.state(); };
  RocketEngine.prototype.bank=function(){ return this.getBank(); };
  Object.defineProperty(RocketEngine.prototype,'bets',{get:function(){ return this._bets||[]; }});

  window.RkDemo={DemoWallet:DemoWallet, RocketEngine:RocketEngine};
})();



