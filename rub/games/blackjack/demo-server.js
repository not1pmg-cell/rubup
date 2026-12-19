(() => {
  const wallet=window.RubupDemoWallet;
  const key="rubup-practice-bj-v1";
  const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{"Content-Type":"application/json"}});
  const fail=message=>json({detail:{message}},400);
  const draw=()=>{
    const i=crypto.getRandomValues(new Uint32Array(1))[0]%52;
    const rank="A 2 3 4 5 6 7 8 9 10 J Q K".split(" ")[i%13];
    return {rank,suit:["hearts","diamonds","clubs","spades"][i%4],value:rank==="A"?11:Math.min(i%13+1,10),color:i%4<2?"red":"black"};
  };
  function total(cards){
    let n=cards.reduce((a,b)=>a+b.value,0);
    for(const c of cards)if(c.rank==="A"&&n>21)n-=10;
    return n;
  }
  function finish(s){
    const cards=s.dealer.cards;
    while(total(cards)<17)cards.push(draw());
    const dealer=total(cards),natural=dealer===21&&cards.length===2;
    let sum=0;
    for(const hand of s.hands){
      const n=total(hand.cards),bj=s.hands.length===1&&n===21&&hand.cards.length===2;
      hand.outcome=n>21?"bust":bj&&!natural?"blackjack":natural&&!bj?"lose":dealer>21||n>dealer?"win":n===dealer?"push":"lose";
      hand.payout=Math.floor(hand.bet*({blackjack:2.5,win:2,push:1}[hand.outcome]||0));
      sum+=hand.payout;
    }
    s.phase="settled";s.round.totalPayout=sum;s.round.net=sum-s.round.totalStake;
    if(s.funding==="gift")s.gift_payout=sum;
    else if(sum)wallet.credit(sum);
  }
  function reply(s){
    const h=s.hands[s.activeHandIndex],more=h?.cards.length===2&&s.funding!=="gift"&&wallet.get()>=h.bet;
    s.actions={canHit:true,canStand:true,canDouble:more,canSplit:more&&s.hands.length===1&&h.cards[0].value===h.cards[1].value};
    s.balance=wallet.get();
    localStorage.setItem(key,JSON.stringify(s));wallet.announce();
    if(s.phase==="playerTurn")return json({...s,dealer:{cards:[s.dealer.cards[0],{hidden:true}]}});
    return json(s);
  }
  window.RubupBjDemo={API_BASE:"/api/bj",async fetch(url,opts){
    const input=JSON.parse(opts.body||"{}"),path=url.split("/").pop();
    let s=JSON.parse(localStorage.getItem(key)||"null");
    if(path==="config")return json({min_bet:1,max_bet:1000000});
    if(path==="state"||path==="recover")return s?reply(s):json({balance:wallet.get(),phase:"idle",hands:[],dealer:{cards:[]}});
    if(input.request_id&&input.request_id===s?.op)return reply(s);
    if(path==="start"){
      if(s?.phase==="playerTurn")return reply(s);
      const w=input.wagers,bet=w?.main;
      if(!Number.isSafeInteger(bet)||bet<1||bet>1000000)return fail("Проверьте сумму");
      if(w.perfectPairs||w.twentyOnePlusThree)return fail("В тренировке доступна основная ставка");
      if(!input.gift&&!wallet.debit(bet))return fail("Недостаточно средств");
      s={roundId:Date.now(),phase:"playerTurn",activeHandIndex:0,hands:[{id:1,cards:[draw(),draw()],bet}],dealer:{cards:[draw(),draw()]},funding:input.gift?"gift":"balance",round:{wagers:w,totalStake:bet,sideBets:{},totalPayout:0}};
      if(total(s.hands[0].cards)===21||total(s.dealer.cards)===21)finish(s);
    }else if(path==="action"&&s?.phase==="playerTurn"&&s.roundId===input.round_id){
      const h=s.hands[s.activeHandIndex],a=input.action;
      if(a==="double"||a==="split"){
        if(!(a==="double"?s.actions.canDouble:s.actions.canSplit)||!wallet.debit(h.bet))return fail("Действие недоступно");
        s.round.totalStake+=h.bet;
        if(a==="split")s.hands.push({id:2,bet:h.bet,cards:[h.cards.pop(),draw()]});
        else {h.bet*=2;h.isDoubled=true}
      }else if(a!=="stand"&&a!=="hit")return fail("Действие недоступно");
      if(a!=="stand")h.cards.push(draw());
      if(a==="stand"||a==="double"||total(h.cards)>=21){
        if(s.activeHandIndex+1<s.hands.length)s.activeHandIndex++;
        else finish(s);
      }
    }else return fail("Обновите раунд");
    s.op=input.request_id;
    return reply(s);
  }};
})();
