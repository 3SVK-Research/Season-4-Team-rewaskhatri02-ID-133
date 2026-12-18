const {sample,run,parse}=require('./model'),assert=require('node:assert/strict');
for(const bad of ['','1,2','1 '.repeat(1441),'1 '.repeat(10)+'-2','1 '.repeat(10)+'1e4'])assert.throws(()=>parse(bad));
assert.equal(parse('0, '.repeat(9)+'0').length,10);
assert.ok(run(Array(10).fill(0),2,3,.12).every(r=>r.served===100));
assert.deepEqual(run([60,180,180,180],2,1,.12)[1].ready,[1,1,1,3]);
assert.equal(run([60,180,180,180],2,1,.12)[1].miss,240);
assert.equal(run(Array(60).fill(1),1,3,1)[0].cost,3);
const report=['trace,lag,policy,worker_minutes,usd,rejected,served_percent'];
for(const kind of ['Ramps','Step','Flash'])for(let d=1;d<=10;d++){
 const a=sample(kind),rows=run(a,d,3,.12);
 const alt=run(a.map((v,i)=>i>=48?999:v),d,3,.12);
 rows.forEach((r,k)=>{
  assert.deepEqual(r.ready.slice(0,48+d),alt[k].ready.slice(0,48+d));
  assert.equal(r.miss,r.lost.reduce((a,b)=>a+b));
  assert.ok(r.ready.every(v=>Number.isInteger(v)&&v>=1));
  assert.equal(a.reduce((s,v,i)=>s+Math.min(v,60*r.ready[i]),0)+r.miss,a.reduce((a,b)=>a+b));
  report.push([kind,d,r.name,r.units,r.cost.toFixed(3),r.miss,r.served.toFixed(3)].join(','));
 });
}
console.log(report.join('\n'));
