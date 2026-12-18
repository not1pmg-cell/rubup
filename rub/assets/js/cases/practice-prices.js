// Value each prize in the same units as the training wallet. Preserve all ticket intervals.
export async function priceCases(cases,gifts,market,standard,hash,solver,invalidate){
 const result={changed:[],kept:0,failed:[],tolerated:[],pending:0,at:market.NFT_RATE.date};
 const rate=market.NFT_RATE.tonRub;
 const cents=value=>Math.round(value*100)/100;
 const values=new Map();
 for(const item of Object.values(gifts)){
   const std=standard[item.key];
   if(std){
     item.stars=std.stars;
     item.rub=std.rub;
     item.img={sm:std.img.sm,md:std.img.md,hero:std.img.md};
     values.set(item.key,item.rub);
   }else if(item.coll&&item.slug){
     const model=market.nftModel(item.coll,item.slug);
     // When there is no newer offer keep the case catalog's original TON quote.
     const price=model?.priceTon>0?model.priceTon:item.ton;
     if(!(price>0&&Number.isFinite(price)))continue;
     item.ton=price;
     item.rub=cents(price*rate);
     item.src=model?.priceTon>0?model.priceSrc:"archive";
     values.set(item.key,item.rub);
   }
 }
 await Promise.all(cases.map(async entry=>{
   if(entry.group!=="gifts"||!(entry.price>0)||!entry.items?.length)return;
   let before=0,after=0;
   const items=entry.items.map(row=>{
     const weight=row.to-row.from+1;
     const rub=values.get(row.key)||row.rub;
     before+=weight*row.rub;
     after+=weight*rub;
     return {...row,rub};
   });
   if(!(before>0&&after>0&&Number.isFinite(after))){result.kept++;return}
   // Retain each case's original expected return ratio instead of changing the odds.
   const price=cents(entry.price*after/before);
   if(!(price>0)){result.kept++;return}
   const digest=await hash(solver.canonicalTable(entry.id,price,items));
   entry.price=price;
   entry.items.splice(0,entry.items.length,...items);
   entry.table={id:solver.tableIdOf(digest),hash:digest,date:result.at,training:true};
   entry.rtp=Math.round(after/solver.TICKETS/price*1e6)/1e4;
   invalidate(entry);
   result.changed.push(entry.id);
 }));
 return result;
}
