var t=Object.defineProperty;var e=(s,a)=>t(s,"name",{value:a,configurable:!0});export const STD_VERSION="2026-09-25",STAR_RUB=1.6,STD_GIFTS=[{key:"TgHeart",id:"5170145012310081615",emoji:"💝",name:"Сердце",nameEn:"Heart",stars:15,rub:24,img:{sm:"assets/nft/standard/sm/TgHeart.webp",md:"assets/nft/standard/md/TgHeart.webp"}},{key:"TgBear",id:"5170233102089322756",emoji:"🧸",name:"Мишка",nameEn:"Bear",stars:15,rub:24,img:{sm:"assets/nft/standard/sm/TgBear.webp",md:"assets/nft/standard/md/TgBear.webp"}},{key:"TgGift",id:"5170250947678437525",emoji:"🎁",name:"Подарок",nameEn:"Gift Box",stars:25,rub:40,img:{sm:"assets/nft/standard/sm/TgGift.webp",md:"assets/nft/standard/md/TgGift.webp"}},{key:"TgRose",id:"5168103777563050263",emoji:"🌹",name:"Роза",nameEn:"Rose",stars:25,rub:40,img:{sm:"assets/nft/standard/sm/TgRose.webp",md:"assets/nft/standard/md/TgRose.webp"}},{key:"TgCake",id:"5170144170496491616",emoji:"🎂",name:"Торт",nameEn:"Cake",stars:50,rub:80,img:{sm:"assets/nft/standard/sm/TgCake.webp",md:"assets/nft/standard/md/TgCake.webp"}},{key:"TgBouquet",id:"5170314324215857265",emoji:"💐",name:"Букет",nameEn:"Bouquet",stars:50,rub:80,img:{sm:"assets/nft/standard/sm/TgBouquet.webp",md:"assets/nft/standard/md/TgBouquet.webp"}},{key:"TgRocket",id:"5170564780938756245",emoji:"🚀",name:"Ракета",nameEn:"Rocket",stars:50,rub:80,img:{sm:"assets/nft/standard/sm/TgRocket.webp",md:"assets/nft/standard/md/TgRocket.webp"}},{key:"TgChampagne",id:"6028601630662853006",emoji:"🍾",name:"Шампанское",nameEn:"Champagne",stars:50,rub:80,img:{sm:"assets/nft/standard/sm/TgChampagne.webp",md:"assets/nft/standard/md/TgChampagne.webp"}},{key:"TgTrophy",id:"5168043875654172773",emoji:"🏆",name:"Кубок",nameEn:"Trophy",stars:100,rub:160,img:{sm:"assets/nft/standard/sm/TgTrophy.webp",md:"assets/nft/standard/md/TgTrophy.webp"}},{key:"TgRing",id:"5170690322832818290",emoji:"💍",name:"Кольцо",nameEn:"Ring",stars:100,rub:160,img:{sm:"assets/nft/standard/sm/TgRing.webp",md:"assets/nft/standard/md/TgRing.webp"}},{key:"TgDiamond",id:"5170521118301225164",emoji:"💎",name:"Алмаз",nameEn:"Diamond",stars:100,rub:160,img:{sm:"assets/nft/standard/sm/TgDiamond.webp",md:"assets/nft/standard/md/TgDiamond.webp"}}],STD_BY_KEY=Object.fromEntries(STD_GIFTS.map(s=>[s.key,s])),stdGift=e(s=>STD_BY_KEY[s]||null,"stdGift"),isStdKey=e(s=>!!STD_BY_KEY[s],"isStdKey");

let training=globalThis.RUBUP_TRAINING;
try{training ||= parent.RUBUP_TRAINING}catch{}
if(training){
  const market=await import("./nft-market.js");
  for(const gift of STD_GIFTS){
    gift.stars=market.trainingStars?.[gift.id]||gift.stars;
    gift.ton=Number((gift.stars*market.starQuote.tonPerStar).toFixed(9));
    gift.rub=Math.round(gift.ton*market.NFT_RATE.tonRub*100)/100;
    gift.priceAt=market.starQuote.asOf;
    gift.img.md=gift.img.sm;
  }
}
