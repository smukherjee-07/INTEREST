(()=>{const U=IE.U,$=U.$,F=IE.Fin,root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{root.dataset.theme=localStorage.getItem('ie-theme')||'dark'}catch(e){}
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('ie-theme',t)}catch(e){}IE.Calc.update();IE.Comparison.render()};
IE.Calc.init();IE.Comparison.init();IE.FX.init();
const base={cur:'INR',mode:'compound',freq:'daily',payout:'cumulative',payF:'monthly',y:1,m:0,d:0,customN:4},h=F.calc({...base,P:40000,rate:6});
$('#h-p').textContent=U.fmt(h.P,'INR',0);$('#h-i').textContent='+'+U.fmt(h.interest,'INR',0);$('#h-m').textContent=U.fmt(h.maturity,'INR',0);
[['s5',5],['s10',10],['s20',20]].forEach(([id,y])=>$('#'+id).textContent=U.fmt(F.calc({...base,P:10000,rate:7,freq:'monthly',y}).maturity,'INR',0));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.12});U.$$('.rv').forEach(e=>io.observe(e));
/* Warp field: glyphs fly toward the camera as you scroll */
const wc=$('#warp'),x=wc.getContext('2d'),G=['₹','%','$','€','£','1','2','5','7','0','+'],pts=[];let W,H,P=0,mx=0,my=0;
for(let i=0;i<80;i++)pts.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random(),g:G[i%G.length]});
const rs=()=>{W=wc.width=innerWidth;H=wc.height=innerHeight};rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function warp(n){x.clearRect(0,0,W,H);if(P<.97){const cam=P*1.3+n/90000,col=getComputedStyle(root).getPropertyValue('--ac').trim();x.fillStyle=col;x.textAlign='center';
 pts.forEach(o=>{const z=(((o.z-cam)%1)+1)%1,k=1/(z+.12),a=Math.min(1,(1-z)*1.6)*Math.min(1,z*6)*.8;
  x.globalAlpha=a;x.font=`600 ${9*k}px JetBrains Mono,monospace`;x.fillText(o.g,W/2+(o.x-mx*.5)*W*.32*k,H/2+(o.y-my*.5)*H*.32*k)});x.globalAlpha=1}
 if(!rm)requestAnimationFrame(warp)}
requestAnimationFrame(warp);
/* Parallax + zoom */
const hero=$('.hero'),path=$('#gpath'),L=path.getTotalLength(),dot=$('#gdot'),area=$('#garea'),chips=U.$$('.chip'),zs=U.$$('[data-zoom]');
path.style.strokeDasharray=L;let intro=rm?1:0,cp=0,sx=0,sy=0;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function frame(){const span=hero.offsetHeight-innerHeight,tp=rm?0:clamp(-hero.getBoundingClientRect().top/span);cp+=(tp-cp)*(rm?1:.08);sx+=(mx-sx)*.06;sy+=(my-sy)*.06;if(!rm)intro=clamp(intro+.009);const p=cp;
 P=p;const draw=clamp(intro*.55+p*.9),pt=path.getPointAtLength(L*draw);
 path.style.strokeDashoffset=L*(1-draw);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);area.style.opacity=draw;
 $('#l-grid').style.transform=`translate3d(${-sx*50}px,${-p*140-sy*36}px,0) scale(${1+p*1.1})`;
 $('#l-orb').style.transform=`scale(${1+p*3.2})`;$('#l-orb').style.opacity=1-p*.7;
 $('#l-curve').style.transform=`scale(${1+p*1.5})`;
 $('#l-copy').style.transform=`translate3d(${sx*14}px,${-p*80+sy*8}px,0) scale(${1+p*.55})`;$('#l-copy').style.opacity=clamp(1.15-p*1.5);
 chips.forEach(c=>c.style.transform=`translate3d(${-sx*c.dataset.s/5}px,${-p*c.dataset.s-sy*c.dataset.s/7}px,0) scale(${1+p*.5})`);
 {const r=dot.getBoundingClientRect(),po=$('#portal');po.style.left=r.left+r.width/2+'px';po.style.top=r.top+r.height/2+'px';po.style.transform=`scale(${clamp((p-.55)*2.3)*95})`}
 $('#l-hint').style.opacity=clamp(1-p*6);
 if(!rm)zs.forEach(z=>{const r=z.getBoundingClientRect(),m=(r.top+r.height/2)/innerHeight,d=clamp(Math.abs(m-.5)*2);
  const ts=m>.5?1+d*.7:1-d*.25,to=1-d*.95;z._s=z._s===undefined?ts:z._s+(ts-z._s)*.15;z._o=z._o===undefined?to:z._o+(to-z._o)*.15;z.style.transform=`scale(${z._s})`;z.style.opacity=z._o})}
const L2=()=>{frame();requestAnimationFrame(L2)};L2();
})();
