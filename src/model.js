'use strict';
const Lab=(()=>{
 const names=['Fixed pool','Last sample','Trend reserve'];
 function sample(kind){
  return Array.from({length:120},(_,t)=>{
   const wave=48+8*Math.sin(t*.24)+6*Math.sin(t*1.72);
   const hill=(mid,w,h)=>h*Math.max(0,1-Math.abs(t-mid)/w);
   return Math.round(wave+(kind==='Step'?(t>=35&&t<78?224:0):kind==='Flash'?(t%28<3?310:0):hill(38,21,231)+hill(88,14,298)));
  });
 }
 function parse(raw){
  const a=raw.trim().split(/[,\s]+/);
  if(a.length<10||a.length>1440||a.some(x=>!/^\d+$/.test(x)||+x>100000))
   throw Error('Use 10–1,440 integer request counts from 0 to 100,000, separated by commas or spaces.');
  return a.map(Number);
 }
 function run(trace,delay,pool,rate){
  if(!Number.isInteger(delay)||delay<1||delay>10||!Number.isInteger(pool)||pool<1||pool>20||!Number.isFinite(rate)||rate<=0)throw Error('Invalid settings');
  return names.map((name,k)=>{
   const ready=[],lost=[],orders=[];
   let units=0,miss=0;
   for(let t=0;t<trace.length;t++){
    // An order placed after minute t cannot affect that minute.
    const n=t<delay?pool:orders[t-delay];
    const d=trace[t],prev=trace[Math.max(0,t-3)];
    const slope=Math.max(0,(d-prev)/Math.min(3,t||1));
    const target=k===2?d+delay*slope:d;
    orders.push(k===0?pool:Math.max(1,Math.ceil(target/60)));
    ready.push(n);units+=n;
    const dropped=Math.max(0,d-60*n);
    lost.push(dropped);miss+=dropped;
   }
   const total=trace.reduce((a,b)=>a+b,0);
   return {name,ready,lost,units,miss,cost:units*rate/60,served:total?100*(1-miss/total):100};
  });
 }
 return {sample,parse,run};
})();
if(typeof module!=='undefined')module.exports=Lab;
