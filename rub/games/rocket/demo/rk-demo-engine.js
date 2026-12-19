/* Isolated non-financial visual demo shim for Rocket UI.
 * Provides window.RkDemo.DemoWallet and window.RkDemo.RocketEngine expected by game.js.
 * Goal: render Rocket UI/animations in local demo without real bets/balances/payouts.
 * Not an original production engine; no financial operations.
 */
(function(){
  'use strict';
  var KEY='rubup-demo-wallet';
  function r2(n){return Math.round((Number(n)||0)*100)/100;}
  function nowMs(){ return Date.now(); }
  function clamp(n,a,b){ return Math.max(a, Math.min(b,n)); }
  function read(storage){
    try{
      var raw=storage?storage.getItem(KEY):localStorage.getItem(KEY);
      if(raw==null||raw==='') return 0;
      var v=raw; try{v=JSON.parse(raw);}catch(_){ }
      if(typeof v==='number') return isFinite(v)?v:0;
      if(v&&typeof v==='object'){
        for(var i=0;i<4;i++){ var k=['rub','balance','rubles','amount'][i]; if(v[k]!=null && isFinite(Number(v[k]))) return Number(v[k]); }
      }
      var n=Number(v); return isFinite(n)?n:0;
    }catch(_){ return 0; }
  }
  function write(storage,val){
    var v=r2(Math.max(0,Number(val)||0));
    try{
      var obj={rub:v,balance:v,updated:Date.now(),currency:'RUB',v:1};
      (storage||localStorage).setItem(KEY, JSON.stringify(obj));
    }catch(_){ }
    return v;
  }

  function DemoWallet(opts){
    opts=opts||{}; this.storage=opts.storage||null; this.userId=opts.userId||'demo';
    this._onChange=typeof opts.onChange==='function'?opts.onChange:function(){};
    this._bal = read(this.storage); if(!(this._bal>=0)) this._bal=0; write(this.storage,this._bal);
  }
  DemoWallet.prototype.balance=function(){ this._bal=read(this.storage); return Math.floor(this._bal); };
  DemoWallet.prototype.debit=function(userId,amount){ amount=Number(amount)||0; if(!(amount>0)) return true; var b=read(this.storage); if(b+1e-9 < amount) return false; b=r2(b-amount); write(this.storage,b); this._bal=b; try{this._onChange(Math.floor(b),{type:'debit',amount:amount});}catch(_){ } return true; };
  DemoWallet.prototype.credit=function(userId,amount){ amount=Number(amount)||0; if(!(amount>0)) return this.balance(); var b=r2(read(this.storage)+amount); write(this.storage,b); this._bal=b; try{this._onChange(Math.floor(b),{type:'credit',amount:amount});}catch(_){ } return b; };
  DemoWallet.prototype.reset=function(){ write(this.storage,0); this._bal=0; try{this._onChange(0,{type:'reset'});}catch(_){} };

  function makeRound(id, betS, clock){
    var crashAt = 1.8 + Math.random()*6;
    var t=nowMs();
    return {
      id:id,
      phase:'waiting',
      bets:new Map(),
      order:[],
      giftRows:[],
      gift:null,
      startAt:t,
      betEndsAt:t + Math.max(1,betS||8)*1000,
      flight_s:Math.log(crashAt)/.15,
      crashAt: crashAt,
      crash: Math.round(crashAt*100),
      phase_started_at: clock.now(),
      crashedAt:null,
      serverNow:t
    };
  }

  function RocketEngine(opts){
    opts=opts||{};
    this.wallet=opts.wallet;
    this.clock=opts.clock||{now:function(){ return nowMs()/1000; }};
    this.userId=opts.userId||1;
    this.cfg = Object.assign({bet_s:8, crash_s:4.5, growth:0.15, min_bet:10, max_bet:100000}, opts.cfg||{});
    this.bet_s = Number(this.cfg.bet_s)||8;
    this.crash_s = Number(this.cfg.crash_s)||4.5;
    this.growth = Number(this.cfg.growth)||0.15;
    this.run_id = 'demo';
    this.version = 0;
    this.down = false;
    this.busy = false;
    this.authNeeded = false;
    this.seen = new Set();
    this._pending = [];
    this._settled = new Set();
    this._confirmedLabel = '';
    this._motionLabel = '';
    this._motionFrame = null;
    this._motionWait = null;
    this._snapshotAt = nowMs();
    this._round = makeRound(1, this.bet_s, this.clock);
    this._history = [];
    this._tickTimer = null;
    this._lastTick = nowMs();
    this._onPaid = typeof opts.onPaid==='function'?opts.onPaid:function(){};
    this._onSettled = typeof opts.onSettled==='function'?opts.onSettled:function(){};
    this._onBoom = typeof opts.onBoom==='function'?opts.onBoom:function(){};
    this._onBalance = typeof opts.onBalance==='function'?opts.onBalance:function(){};
    this._onError = typeof opts.onError==='function'?opts.onError:function(){};
    this._onUser = typeof opts.onUser==='function'?opts.onUser:function(){};
    this._ensureLoop();
    if(window.parent?.RUBUP_TRAINING&&parent.Telegram?.WebApp?.initData){
      this.network=parent.Telegram.WebApp.initData;
      this.broadcast();
      this.roomTimer=setInterval(()=>{if(!document.hidden)this.broadcast()},1300);
    }
  }

  RocketEngine.prototype.broadcast=async function(action="state",amount=0){
    if(!this.network)return;
    const sent=Date.now();
    try{
      const response=await fetch("/bapi/rocket",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({initData:this.network,action,amount,round:this._round.id}),signal:AbortSignal.timeout(4100)});
      if(!response.ok)return;
      const view=await response.json();
      if(view.now<(this.lastSeen||0))return;
      this.lastSeen=view.now;
      const delta=(Date.now()+sent)/2-view.now;
      let r=this._round;
      if(view.id!==r.id){
        if(r.bets.has(this.userId)&&r.phase!=="crashed")return;
        r=this._round=makeRound(view.id,this.bet_s,this.clock);
        r.crash=view.crash;r.crashAt=view.crash/100;r.flight_s=Math.log(r.crashAt)/this.growth;
        r.betEndsAt=r.startAt=view.launch+delta;
        r.roomEnd=view.end+delta;
        if(view.now>=view.boom){
          r.phase="crashed";r.phase_started_at=this.clock.now()-(view.now-view.boom)/1000;
        }else if(view.now>=view.launch){
          r.phase="flying";r.phase_started_at=this.clock.now()-(view.now-view.launch)/1000;
        }else{
          r.phase_started_at=this.clock.now()-(view.now-view.id)/1000;
          for(const pending of this._pending.splice(0)){
            try{this.placeBet(pending)}catch(e){this._onError(e)}
          }
        }
      }
      this.profilePhoto=view.avatar||parent.trainingPhoto||"";
      const mine=r.bets.get(this.userId);
      if(mine)mine.avatar=this.profilePhoto;
      for(const id of r.order)if(id!==this.userId)r.bets.delete(id);
      r.order=r.order.filter(id=>id===this.userId);
      for(const other of view.others){
        r.bets.set(other.user_id,{...other,stake:other.amount,bet_id:other.user_id});
        r.order.push(other.user_id);
      }
      this.version++;
    }catch{} // Disconnected users retain local practice.
  };

  RocketEngine.prototype._ensureLoop=function(){
    var self=this;
    if(this._tickTimer) return;
    this._tickTimer = setInterval(function(){ try{ self.tick(); }catch(_){ } }, 100);
  };

  RocketEngine.prototype._multiplierAtMs=function(ms){
    ms=Math.max(0, Number(ms)||0);
    var g = this.growth || 0.15;
    return Math.exp(g * (ms/1000));
  };

  RocketEngine.prototype._msForMultiplier=function(mult){
    mult = Math.max(1, Number(mult)||1);
    var g = this.growth || 0.15;
    return (Math.log(mult) / g) * 1000;
  };

  // game.js renders seconds on its pause-aware clock and integer hundredths.
  // The demo simulation uses milliseconds and unscaled multipliers internally.
  RocketEngine.prototype.multAt=function(seconds){
    return Math.floor(this._multiplierAtMs(seconds*1000)*100);
  };
  RocketEngine.prototype.timeOf=function(hundredths){
    return this._msForMultiplier(hundredths/100)/1000;
  };

  RocketEngine.prototype._syncRound=function(){
    var r=this._round;
    var t=nowMs();
    if(r.roomEnd&&t>r.roomEnd+6000&&r.phase==='crashed'){
      this._round=makeRound(1,this.bet_s,this.clock);
      this.version++;
      for(const item of this._pending.splice(0))try{this.placeBet(item)}catch{}
      return this._round;
    }
    if(r.phase==='waiting'){
      if(t >= r.betEndsAt){
        r.phase='flying';
        this.version++;
        r.phase_started_at = this.clock.now();
        r.startAt = r.roomEnd?r.betEndsAt:t;
        r.serverNow = t;
      }
    } else if(r.phase==='flying'){
      var m=this._multiplierAtMs(t - r.startAt);
      const auto=r.bets.get(this.userId)?.auto;
      if(auto>=110 && auto/100<r.crashAt && m>=auto/100 && r.bets.get(this.userId).cashed==null)this.cashOut(this.userId,auto/100);
      if(m >= r.crashAt){
        r.phase='crashed';
        this.version++;
        this._settled.clear();
        this._settled.add(r.id);
        r.phase_started_at = this.clock.now();
        r.crashedAt = r.startAt + this._msForMultiplier(r.crashAt);
        r.serverNow = r.crashedAt;
        this._pushHistory(r.crashAt);
        try{this._onSettled(r)}catch{}
        try{ this._onBoom({crash: Math.round(r.crashAt*100), bets:r.bets}); }catch(_){ }
        var self=this;
        setTimeout(function(){
          if(self._round!==r||r.roomEnd)return;
          var nextId = (self._round && self._round.id ? self._round.id+1 : 1);
          self._round = makeRound(nextId, self.bet_s, self.clock);
          self.version++;
          var pending=self._pending.splice(0);
          pending.forEach(function(item){try{self.placeBet(item)}catch(e){self._onError(e)}});
          self._snapshotAt = nowMs();
        }, Math.max(1200, (self.crash_s||4.5)*250));
      }
    }
    return r;
  };

  RocketEngine.prototype._pushHistory=function(mult){
    this._history.unshift({id:this._round.id, crash:this._round.crash, m: Number(mult)||1, at: Date.now()});
    if(this._history.length>60) this._history.length=60;
  };

  RocketEngine.prototype.tick=function(){
    this._lastTick=nowMs();
    this._syncRound();
    this._snapshotAt=this._lastTick;
    return {ok:true, now:this._lastTick, round:this._round};
  };

  RocketEngine.prototype.snapshot=function(){
    this._syncRound();
    return {round:this._round, now:nowMs(), bets:this._round.bets, pending:this._pending};
  };
  RocketEngine.prototype.sampleFrame=function(){ return {round:this._round, now:nowMs()}; };
  RocketEngine.prototype.displayNow=function(){ return nowMs(); };
  RocketEngine.prototype.historyForScreen=function(){
    return this._history.slice(0,30).map(function(x){ return {id:x.id, crash:x.crash, m:x.m, at:x.at}; });
  };
  RocketEngine.prototype.isStalled=function(){ return false; };
  RocketEngine.prototype.touch=function(){ this._lastTick=nowMs(); };
  RocketEngine.prototype.leave=function(){};
  RocketEngine.prototype.fastForward=function(){ if(this._round && this._round.phase==='waiting'){ this._round.betEndsAt = nowMs()+this.bet_s*1000; } return true; };
  RocketEngine.prototype.ready = Promise.resolve(true);

  RocketEngine.prototype.cashCapFor=function(amount){
    amount=Number(amount)||0;
    // visual-only cap placeholder
    return Math.max(amount*1.01, amount+1);
  };

  RocketEngine.prototype.placeBet=function(req){
    req=req||{};
    var amount = Math.floor(Number(req.stake||req.amount||0)||0);
    var uid = req.user_id!=null ? req.user_id : this.userId;
    var name = req.name || 'Вы';
    var auto = req.auto==null ? null : Number(req.auto);
    var r=this._round;
    if(!Number.isSafeInteger(amount)||amount<1||amount>200000000||amount>this.wallet.balance(uid))throw new Error("Недостаточно средств");
    const current=r.phase==="waiting"&&r.bets.get(uid);
    if(this._pending.some(p=>p.user_id===uid)||current&&(current.giftKey||req.gift))throw new Error("Ставка уже принята");
    if(current){
      if(!window.parent?.RUBUP_TRAINING)throw new Error("Ставка уже принята");
      if(nowMs()>=r.betEndsAt)throw new Error("Приём ставок завершён");
      if(!Number.isSafeInteger(amount)||amount+current.amount>200000000)throw new Error("Проверьте сумму");
      if(!this.wallet.debit(uid,amount,{game:"rocket-demo"}))throw new Error("Недостаточно средств");
      current.amount+=amount;
      current.stake=current.amount;
      this.version++;
      this.broadcast("play",current.amount);
      this._onBalance(this.wallet.balance(uid));
      return current;
    }
    if(r.phase!=='waiting') {
      var pending={user_id:uid,name:name,amount:amount,auto:auto,placedFor:r.id+1,id:'p'+Math.random().toString(36).slice(2)};
      this._pending.push(pending); this.version++;
      return pending;
    }
    if(!this.wallet || !this.wallet.debit(uid, amount, {game:'rocket-demo'})){
      var err=new Error('insufficient');
      err.code='INSUFFICIENT_FUNDS';
      throw err;
    }
    var bet={avatar:this.profilePhoto||'',bet_id:'b'+Math.random().toString(36).slice(2), user_id:uid, name:name, amount:amount, auto:auto, cashed:null, payout:0};
    bet.stake=amount;
    r.bets.set(uid, bet);this.version++;this.broadcast("play",amount);
    if(window.parent!==window)window.parent.postMessage({type:"training:round"},location.origin);
    r.order.push(uid);
    if(uid===this.userId) try{ this._onBalance(this.wallet.balance(uid)); }catch(_){ }
    return bet;
  };

  RocketEngine.prototype.cashOut=function(uid,automatic){
    var r=this._round;
    if(r.phase!=='flying') return {ok:false};
    var bet=r.bets.get(this.userId);
    if(!bet || bet.cashed!=null) return {ok:false};
    var m = automatic||this._multiplierAtMs(nowMs()-r.startAt);
    if(m>=r.crashAt)return {ok:false};
    bet.cashed = Math.round(m*100);this.version++;
    bet.payout = Math.round((bet.amount * m) * 100) / 100;
    try{ if(this.wallet) this.wallet.credit(this.userId, bet.payout, {game:'rocket-demo'}); }catch(_){ }
    try{ this._onCashout && this._onCashout({user_id:this.userId, amount:bet.amount, mult:m, payout:bet.payout}); }catch(_){ }
    try{ this._onBalance(this.wallet.balance(this.userId)); }catch(_){ }
    this.broadcast("stop");this._onPaid(r,bet);
    return {ok:true, mult:m, payout:bet.payout};
  };

  RocketEngine.prototype.cancelBet=function(){
    var r=this._round;
    this.version++;
    var queued=this._pending.length;
    this._pending = this._pending.filter(function(p){ return p.user_id !== this.userId; }.bind(this));
    if(queued!==this._pending.length)return {ok:true};
    if(r.phase==='waiting'){
      var bet=r.bets.get(this.userId);
      if(bet && bet.cashed==null){
        r.bets.delete(this.userId);this.broadcast("cancel");
        r.order = r.order.filter(function(id){ return id !== this.userId; }.bind(this));
        try{ if(this.wallet) this.wallet.credit(this.userId, bet.amount, {game:'rocket-demo-cancel'}); }catch(_){ }
        try{ this._onBalance(this.wallet.balance(this.userId)); }catch(_){ }
        return {ok:true};
      }
    }
    return {ok:false};
  };

  // compatibility aliases / fields some builds may touch
  RocketEngine.prototype.getBets=function(){ return Array.from(this._round.bets.values()); };
  RocketEngine.prototype.getBank=function(){ return {bets:this.getBets(), count:this._round.bets.size}; };
  RocketEngine.prototype.state=function(){ return {phase:this._round.phase, mult:this._multiplierAtMs(Math.max(0,nowMs()-this._round.startAt)), round:this._round}; };

  window.RkDemo = { DemoWallet: DemoWallet, RocketEngine: RocketEngine, WALLET_KEY: KEY };
})();
