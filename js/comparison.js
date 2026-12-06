IE.Comparison=(()=>{const U=IE.U,F=IE.Fin,COL=['#3ef0b0','#5ad1e6','#f5b94a'];let list=[];
const EX=[{P:20000,rate:6,mode:'compound',freq:'daily',y:1,m:0,d:0},{P:20000,rate:7.25,mode:'compound',freq:'quarterly',y:1,m:0,d:0},{P:20000,rate:6,mode:'simple',y:1,m:0,d:0}];
const base={cur:'INR',customN:4,payout:'cumulative',payF:'monthly'};
const desc=c=>`${U.compact(+c.P,c.cur)} · ${c.rate}% · ${c.mode==='simple'?'simple':(c.freq==='custom'?c.customN+'×/yr':c.freq)+' compounding'} · ${c.y||0}y ${c.m||0}m ${c.d||0}d${c.payout==='periodic'?' · payout':''}`;
function add(cfg){if(list.length>=3)return U.toast('Up to three scenarios — remove one first');list.push({...cfg});render()}
function render(){const Rs=list.map(c=>F.calc(c)),best=Math.max(...Rs.map(r=>r.maturity),0),mi=Math.max(...Rs.map(r=>r.interest),1e-9);
 U.$('#cmp-cards').innerHTML=Rs.length?Rs.map((r,i)=>{const cur=r.c.cur,f=v=>U.fmt(v,cur);
  return`<article class="card" style="--c:${COL[i]}"><h3>Scenario ${'ABC'[i]}<button data-rm="${i}" aria-label="Remove scenario ${'ABC'[i]}">×</button></h3><p>${desc(r.c)}</p><b>${f(r.maturity)}</b>
  <dl><div>Interest ${f(r.interest)}</div><div>Yield ${U.pct(r.eff)} p.a.</div><div>${r.maturity>=best-1e-9?'★ Highest maturity':'− '+f(best-r.maturity)+' vs best'}</div></dl><div class="bar"><i style="width:${(r.interest/mi*100).toFixed(1)}%"></i></div></article>`}).join(''):'<div class="empty">No scenarios yet. Add your current setup, or load the A / B / C example.</div>';
 IE.Charts.drawCompare(U.$('#cmp-chart'),Rs,COL)}
function init(){U.$('#cmp-add').onclick=()=>add(IE.Calc.cfg());U.$('#addcmp').onclick=()=>{add(IE.Calc.cfg());location.hash='#compare'};
 U.$('#cmp-ex').onclick=()=>{list=EX.map(e=>({...base,...e}));render()};U.$('#cmp-clear').onclick=()=>{list=[];render()};
 U.$('#cmp-cards').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){list.splice(+b.dataset.rm,1);render()}};list=EX.map(e=>({...base,...e}));render()}
return{init,render}})();
