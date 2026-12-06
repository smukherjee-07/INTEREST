IE.Calc=(()=>{const U=IE.U,F=IE.Fin,$=U.$,$$=U.$$;
const DEF={P:40000,cur:'INR',rate:6,mode:'compound',freq:'daily',customN:4,y:1,m:0,d:0,payout:'cumulative',payF:'monthly',view:'growth'},NUM=['P','rate','customN','y','m','d'];
const EX={a:{P:40000,rate:6,mode:'compound',freq:'daily'},b:{P:20000,rate:7.25,mode:'compound',freq:'quarterly'},c:{P:60000,rate:6,mode:'simple'}};
const S={...DEF};let R;const FL={daily:'daily',weekly:'weekly',monthly:'monthly',quarterly:'quarterly',half:'half-yearly',yearly:'yearly'};
function sync(skip){$$('[data-k]').forEach(e=>{const k=e.dataset.k;if(e.matches('.seg'))$$('button',e).forEach(b=>b.classList.toggle('on',b.dataset.v==S[k]));else if(e!==skip)e.value=S[k]});
 $$('[data-show]').forEach(e=>{const[k,v]=e.dataset.show.split('=');e.classList.toggle('off',S[k]!==v)})}
function update(){R=F.calc(S);const cur=S.cur,f=v=>U.fmt(v,cur);
 $('#o-label').textContent=R.payout?'Total cash received':'Total maturity value';
 U.count($('#o-mat'),R.maturity,f);U.count($('#o-p'),R.P,f);U.count($('#o-int'),R.interest,f);U.count($('#o-day'),R.dailyAvg,f);U.count($('#o-mon'),R.monthlyAvg,f);
 $('#o-eff').textContent=U.pct(R.eff);$('#o-how').textContent=S.mode==='simple'?'Simple':R.payout?'Payout (no compounding)':`Compound · ${R.n}×/yr`;
 $('#o-meta').textContent=R.ok?`${S.y||0}y ${S.m||0}m ${S.d||0}d = ${R.days} days (calendar-aware, actual/365)`:'';
 $('#o-pay').textContent=R.payout?`Principal ${f(R.P)} is returned at maturity. Interest of ${f(R.payEach)} is paid every ${S.payF==='half'?'6 months':S.payF.replace('ly','')}, ${R.payCount} full payout(s) in total — never compounded. Total interest paid: ${f(R.interest)}.`:(S.mode==='simple'?'Simple interest is paid together with the principal at maturity.':'Interest is reinvested: the maturity value is received in one go.');
 const w=$('#warn');const msg=!R.ok?'Enter a principal above zero and a duration of at least one day to see your growth.':R.capped?'Principal capped at 1 trillion for precision.':'';w.hidden=!msg;w.textContent=msg;
 IE.Charts.draw($('#chart'),R,S.view);IE.Timeline.render(R)}
function text(){const f=v=>U.fmt(v,S.cur);return`INTEREST. calculation\nPrincipal: ${f(R.P)}\nRate: ${S.rate}% p.a. (${S.mode}${S.mode==='compound'&&!R.payout?', '+R.n+'×/yr':''})\nDuration: ${S.y||0}y ${S.m||0}m ${S.d||0}d (${R.days} days)\nPayout: ${S.payout}\n${R.payout?'Total cash':'Maturity'}: ${f(R.maturity)}\nInterest: ${f(R.interest)}\nEffective annual yield: ${U.pct(R.eff)}\nEstimate only — banks may use different conventions.`}
function link(){const q=new URLSearchParams();Object.keys(DEF).forEach(k=>q.set(k,S[k]));return location.origin+location.pathname+'?'+q}
function init(){const q=new URLSearchParams(location.search);Object.keys(DEF).forEach(k=>{if(q.has(k))S[k]=NUM.includes(k)?parseFloat(q.get(k))||0:q.get(k)});
 document.addEventListener('input',e=>{const t=e.target,k=t.dataset&&t.dataset.k;if(!k||t.matches('.seg'))return;S[k]=NUM.includes(k)?parseFloat(t.value):t.value;sync(t);update()});
 document.addEventListener('click',e=>{const b=e.target.closest('.seg[data-k] button');if(b){S[b.parentNode.dataset.k]=b.dataset.v;sync();update();return}
  const p=e.target.closest('[data-preset]');if(p){S.P=+p.dataset.preset;sync();update();return}
  const x=e.target.closest('[data-ex]');if(x){Object.assign(S,DEF,{y:1},EX[x.dataset.ex]);sync();update()}});
 $('#reset').onclick=()=>{Object.assign(S,DEF);sync();update()};
 $('#copy').onclick=()=>U.copy(text());$('#share').onclick=()=>U.copy(link());$('#report').onclick=()=>U.download(text(),'interest-report.txt','text/plain');
 IE.Timeline.init();sync();update()}
return{init,update,cfg:()=>({...S}),res:()=>R}})();
