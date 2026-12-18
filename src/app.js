'use strict';
const $=id=>document.getElementById(id),money=x=>'$'+x.toFixed(3);
let selected=2,data=Lab.sample('Ramps'),custom,results;
function plot(){
 const p=$('plot'),c=p.getContext('2d'),w=p.clientWidth,h=p.clientHeight,ratio=devicePixelRatio||1;
 p.width=w*ratio;p.height=h*ratio;c.scale(ratio,ratio);
 const row=results[selected],m=+$('minute').value;
 const max=Math.ceil(Math.max(...data,...results.flatMap(r=>r.ready.map(v=>v*60)))/120)*120;
 const x=t=>46+t*(w-53)/data.length,y=v=>h-25-v*(h-42)/max;
 c.font='11px monospace';c.fillStyle='#506361';c.textAlign='right';
 for(let i=0;i<=4;i++){let v=max*i/4;c.fillText(v,41,y(v)+4);c.fillStyle='#e1e7df';c.fillRect(46,y(v),w-53,1);c.fillStyle='#506361'}
 for(let i=0;i<5;i++){let t=Math.floor(i*(data.length-1)/4);c.fillText(t+'m',Math.min(w-1,x(t)+16),h-4)}
 row.lost.forEach((v,t)=>{if(v){c.fillStyle='#ffb58b';c.fillRect(x(t),y(data[t]),x(t+1)-x(t),y(data[t]-v)-y(data[t]))}});
 function line(series,color){c.beginPath();series.forEach((v,t)=>{c.lineTo(x(t),y(v));c.lineTo(x(t+1),y(v))});c.strokeStyle=color;c.lineWidth=2;c.stroke()}
 line(row.ready.map(v=>v*60),'#008574');line(data,'#172f31');
 c.fillStyle='#637373';c.fillRect(x(m+.5),10,1,h-35);
 $('point').textContent='Minute '+m+'   /   '+data[m]+' requests   /   '+row.ready[m]*60+' capacity   /   '+row.lost[m]+' rejected';
}
function update(){
 const d=+$('delay').value,n=+$('pool').value,r=+$('rate').value/100;
 $('lag').value=d+' min';$('size').value=n;$('price').value='$'+r.toFixed(2);
 $('minute').max=data.length-1;
 $('source').textContent=($('kind').value==='Custom'?'Local':'Synthetic')+' · '+data.length+' min';
 results=Lab.run(data,d,n,r);$('heading').textContent=results[selected].name+' · requests / min';
 $('rows').replaceChildren();
 results.forEach((v,i)=>{
  let tr=$('rows').insertRow(),b=document.createElement('button');b.textContent=v.name;
  if(selected===i)tr.className='active';
  b.setAttribute('aria-pressed',selected===i);b.onclick=()=>{selected=i;update();$('rows').rows[i].querySelector('button').focus({preventScroll:true})};
  tr.insertCell().append(b);for(let a of [v.units,money(v.cost),v.miss,v.served.toFixed(2)+'%'])tr.insertCell().textContent=a;
 });
 const best=results.slice().sort((a,b)=>a.miss-b.miss||a.units-b.units)[0],base=results[1],delta=best.miss-base.miss;
 $('summary').textContent=best.name+' minimizes rejections at the lowest cost among ties. '+(delta?(-delta)+' fewer rejections than Last sample, costing '+money(Math.abs(best.cost-base.cost))+(best.cost>base.cost?' more.':best.cost<base.cost?' less.':' extra.'):'It matches the rejection count of Last sample.');
 plot();
}
$('kind').onchange=()=>{data=$('kind').value==='Custom'?custom:Lab.sample($('kind').value);update()};
for(let k of ['delay','pool','rate'])$(k).oninput=update;
$('apply').onclick=()=>{try{custom=Lab.parse($('raw').value);if($('kind').options.length===3)$('kind').add(new Option('Custom'));$('kind').value='Custom';$('error').textContent='';data=custom;update()}catch(e){$('error').textContent=e.message}};
$('minute').oninput=plot;window.onresize=plot;
$('plot').onpointermove=e=>{$('minute').value=Math.max(0,Math.min(data.length-1,Math.floor((e.offsetX-46)*data.length/($('plot').clientWidth-53))));plot()};
$('export').onclick=()=>{
 const replay={version:1,trace:$('kind').value,requests:data,delay:+$('delay').value,pool:+$('pool').value,usdPerHour:+$('rate').value/100,results};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(replay,null,2)],{type:'application/json'}));a.download='headroom.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
update();
