/* Pure financial engine — no DOM. Basis: actual/365; no intermediate rounding. */
window.IE=window.IE||{};
IE.Fin=(()=>{
const N={daily:365,weekly:52,monthly:12,quarterly:4,half:2,yearly:1},PF={monthly:12,quarterly:4,half:2,yearly:1};
const STEP={day:1/365,month:1/12,quarter:.25,half:.5,year:1},LBL={day:'Day ',month:'Month ',quarter:'Quarter ',half:'Half ',year:'Year '};
const cl=(v,a,b)=>Math.min(b,Math.max(a,isFinite(v)?v:a));
function endDate(s,y,m,d){const t=new Date(s.getFullYear(),s.getMonth()+y*12+m,1,12);const last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();t.setDate(Math.min(s.getDate(),last)+d);return t}
function calc(c,start=new Date()){
 const P=cl(+c.P,0,1e12),r=cl(+c.rate,0,1000)/100,y=cl(Math.floor(c.y),0,200),m=cl(Math.floor(c.m),0,2400),d=cl(Math.floor(c.d),0,73000);
 const s0=new Date(start.getFullYear(),start.getMonth(),start.getDate(),12);
 const days=Math.round((endDate(s0,y,m,d)-s0)/864e5),t=days/365;
 const payout=c.payout==='periodic',comp=c.mode==='compound'&&!payout;
 const n=c.mode==='compound'?(c.freq==='custom'?cl(Math.round(c.customN),1,1e5):N[c.freq]):1,pf=PF[c.payF]||12;
 const I=tt=>comp?P*(Math.pow(1+r/n,n*tt)-1):P*r*tt;   // cumulative interest at time tt (years)
 const interest=I(t),maturity=P+interest;
 return{c,P,r,n,pf,days,t,comp,payout,I,interest,maturity,capped:+c.P>1e12,
  eff:t>0&&P>0?Math.pow(maturity/P,1/t)-1:0,dailyAvg:days?interest/days:0,monthlyAvg:t?interest/(t*12):0,
  payEach:P*r/pf,payCount:Math.floor(t*pf+1e-9),ok:P>0&&days>0}}
function schedule(R,unit){const s=STEP[unit],rows=[];if(!R.ok)return rows;let prev=0;const K=Math.ceil(R.t/s-1e-9);
 for(let k=1;k<=K;k++){const cum=R.I(Math.min(R.t,k*s)),e=cum-prev,label=LBL[unit]+k;
  rows.push(R.payout?{label,open:R.P,earned:e,paid:e,close:R.P,cum}:{label,open:R.P+prev,earned:e,paid:0,close:R.P+cum,cum});prev=cum}
 return rows}
function samples(R,N=40,T=R.t){const out=[];for(let i=0;i<=N;i++){const t=T*i/N,int=R.I(Math.min(t,R.t));out.push({t,principal:R.P,interest:int,total:R.P+int})}return out}
return{calc,schedule,samples}})();
