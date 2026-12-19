"use strict";

// Divide the puck's reachable rectangle by stake weight. Extend each cut to the
// screen edge so narrow zones can still receive the centre of a full-size puck.
function clip(points,axis,cut,side){
 const distance=([x,y])=>side*(x*axis[0]+y*axis[1]-cut);
 const out=[];
 for(let i=0;i<points.length;i++){
   const a=points[i],b=points[(i+1)%points.length];
   const da=distance(a),db=distance(b);
   if(da<=0)out.push(a);
   if(da*db<0){
     const t=da/(da-db);
     out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
   }
 }
 return out;
}
function area(points){
 let sum=0;
 for(let i=1;i+1<points.length;i++){
   const [x,y]=points[0],[u,v]=points[i],[w,h]=points[i+1];
   sum+=(u-x)*(h-y)-(v-y)*(w-x);
 }
 return Math.abs(sum)/2;
}
function center(points){
 const xy=[0,0];
 let total=0;
 for(let i=1;i+1<points.length;i++){
   const triangle=[points[0],points[i],points[i+1]];
   const weight=area(triangle);
   for(const point of triangle)for(const dim of [0,1])xy[dim]+=point[dim]*weight/3;
   total+=weight;
 }
 return xy.map(n=>n/total);
}
function layout(players,{width,height,puck_r:r}){
 if(!players.length)return [];
 const rect=d=>[[d,d],[width-d,d],[width-d,height-d],[d,height-d]];
 const cells=[];
 function divide(group,inner,outer,depth){
   if(group.length===1){
     const [x,y]=center(outer);
     let radius=250;
     for(let i=0;i<outer.length;i++){
       const [a,b]=outer[i],[c,d]=outer[(i+1)%outer.length];
       const length=Math.hypot(c-a,d-b);
       if(length>0)radius=Math.min(radius,Math.abs((c-a)*(y-b)-(d-b)*(x-a))/length);
     }
     cells.push({polygon:outer,circle:[x,y,radius],landing:center(inner)});
     return;
   }
   const sum=group.reduce((s,p)=>s+p.amount,0);
   let left=group[0].amount,k=1;
   while(k<group.length-1&&Math.abs(left+group[k].amount-sum/2)<Math.abs(left-sum/2)){
     left+=group[k++].amount;
   }
   const extent=dim=>{
     const values=inner.map(p=>p[dim]);
     return Math.max(...values)-Math.min(...values);
   };
   const tilt=players.length===2?0:(cells.length+depth)%2?-.23:.19;
   // Mobile viewers see a near-square field, so divide wide strips across their height.
   const axis=extent(0)*height>=extent(1)*width?[1,tilt]:[tilt,1];
   const bounds=inner.map(([x,y])=>x*axis[0]+y*axis[1]);
   let lo=Math.min(...bounds),hi=Math.max(...bounds);
   const target=area(inner)*left/sum;
   for(let i=0;i<48;i++){
     const mid=(lo+hi)/2;
     if(area(clip(inner,axis,mid,1))<target)lo=mid;
     else hi=mid;
   }
   const cut=(lo+hi)/2;
   divide(group.slice(0,k),clip(inner,axis,cut,1),clip(outer,axis,cut,1),depth+1);
   divide(group.slice(k),clip(inner,axis,cut,-1),clip(outer,axis,cut,-1),depth+1);
 }
 divide(players,rect(r),rect(0),0);
 return cells;
}
module.exports={layout};
