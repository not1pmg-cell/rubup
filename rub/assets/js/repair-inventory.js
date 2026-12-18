// Only repair Upgrade gifts still present or interrupted before settlement.
// A settled gift already used or sold must never reappear.
export function repairInventory(){
 const key="rubup-demo-inventory",history="training-upgrade-v1";
 const store=JSON.parse(localStorage.getItem(key)||"[]"),items=Array.isArray(store)?store:store.items;
 const rounds=JSON.parse(localStorage.getItem(history)||"[]");
 if(!Array.isArray(items)||!Array.isArray(rounds))return;
 let changed=false,finished=false;
 for(const round of rounds){
   if(!round?.win||round.settled||!round.got||!round.target?.key)continue;
   if(!items.some(item=>item.id===round.got)){
     items.unshift({...round.target,id:round.got,key:round.target.key.split("/")[0],source:"upgrade",at:round.at});
     changed=true;
   }
   round.settled=true;finished=true;
 }
 for(const item of items){
   if(item.source!=="upgrade"||item.kind!=="item")continue;
   if(item.model){
     item.kind=0;item.name=item.coll_name||item.name;
     item.img="assets/nft/models-sm/"+item.key+"/"+item.model+".webp";
   }else if(/^Tg[A-Za-z]+$/.test(item.key)){
     item.kind=1;item.img="assets/nft/standard/sm/"+item.key+".webp";
   }else continue;
   changed=true;
 }
 if(changed)localStorage.setItem(key,JSON.stringify(store));
 if(finished)localStorage.setItem(history,JSON.stringify(rounds));
}
