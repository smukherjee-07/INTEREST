IE.Charts=(()=>{const U=IE.U;let ch,key,cc;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function label(days,t){const d=t*365;return days<=90?'Day '+Math.round(d):days/365<=3?'Mo '+ +(t*12).toFixed(1):'Yr '+ +t.toFixed(1)}
function opts(cur,stack){return{responsive:true,maintainAspectRatio:false,...(U.mob()?{devicePixelRatio:Math.min(devicePixelRatio||1,2)}:null),animation:{duration:450},interaction:{mode:'index',intersect:false},
 plugins:{legend:{labels:{color:css('--mut'),boxWidth:10}},tooltip:{callbacks:{label:c=>c.dataset.label+': '+U.fmt(c.parsed.y,cur)}}},
 scales:{x:{stacked:stack,ticks:{color:css('--mut'),maxTicksLimit:8},grid:{color:css('--line')}},y:{stacked:stack,ticks:{color:css('--mut'),callback:v=>U.compact(v,cur)},grid:{color:css('--line')}}}}}
function gopts(cur,R,S){const o=opts(cur,false),hi=S[S.length-1].total-R.P;o.scales.y.min=Math.max(0,R.P-hi*.8);o.scales.y2={position:'right',grid:{drawOnChartArea:false},ticks:{color:css('--ac2'),callback:v=>U.compact(v,cur)},title:{display:true,text:'Interest',color:css('--ac2')}};return o}
function make(canvas,k,type,data,o){if(typeof Chart==='undefined')return;if(ch&&key===k&&canvas===cc){ch.data=data;ch.update()}else{ch&&ch.destroy();cc=canvas;key=k;ch=new Chart(canvas,{type,data,options:o})}}
function draw(canvas,R,view){const cur=R.c.cur,S=IE.Fin.samples(R),L=S.map(s=>label(R.days,s.t)),a=css('--ac'),b=css('--ac2'),g=css('--mut');
 const k=[view,cur,document.documentElement.dataset.theme].join();
 if(view==='growth')make(canvas,k,'line',{labels:L,datasets:[{label:'Total value',data:S.map(s=>s.total),borderColor:a,backgroundColor:a+'22',fill:true,tension:.3,pointRadius:0,borderWidth:3},{label:'Accumulated interest',data:S.map(s=>s.interest),borderColor:b,yAxisID:'y2',tension:.3,pointRadius:0,borderWidth:2},{label:'Principal',data:S.map(s=>s.principal),borderColor:g,borderDash:[6,5],pointRadius:0,borderWidth:2}]},gopts(cur,R,S));
 else if(view==='split')make(canvas,k,'bar',{labels:L,datasets:[{label:'Principal',data:S.map(s=>s.principal),backgroundColor:g+'99'},{label:'Interest',data:S.map(s=>s.interest),backgroundColor:a}]},opts(cur,true));
 else make(canvas,k,'bar',{labels:L.slice(1),datasets:[{label:R.payout?'Interest paid out':'Interest earned',data:S.slice(1).map((s,i)=>s.interest-S[i].interest),backgroundColor:b}]},opts(cur,false))}
let cch;function drawCompare(canvas,Rs,cols){if(typeof Chart==='undefined')return;cch&&cch.destroy();if(!Rs.length)return;
 const T=Math.max(...Rs.map(r=>r.t)),days=T*365,cur=Rs[0].c.cur,S=Rs.map(r=>IE.Fin.samples(r,40,T));
 cch=new Chart(canvas,{type:'line',data:{labels:S[0].map(s=>label(days,s.t)),datasets:Rs.map((r,i)=>({label:'Scenario '+'ABC'[i],data:S[i].map(s=>s.total),borderColor:cols[i],pointRadius:0,tension:.3,borderWidth:3}))},options:opts(cur,false)})}
return{draw,drawCompare}})();
