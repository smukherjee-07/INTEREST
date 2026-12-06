(()=>{const U=IE.U,$=U.$,F=IE.Fin,root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=U.mob();
const safe=fn=>{try{fn()}catch(e){console.error(e)}};
try{root.dataset.theme=localStorage.getItem('ie-theme')||'dark'}catch(e){}
let acCol='#3ef0b0';const readCol=()=>{try{acCol=getComputedStyle(root).getPropertyValue('--ac').trim()||'#3ef0b0'}catch(e){acCol='#3ef0b0'}};readCol();
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('ie-theme',t)}catch(e){}readCol();safe(()=>IE.Calc.update());safe(()=>IE.Comparison.render())};
safe(()=>IE.Calc.init());safe(()=>IE.Comparison.init());safe(()=>IE.FX.init());
const base={cur:'INR',mode:'compound',freq:'daily',payout:'cumulative',payF:'monthly',y:1,m:0,d:0,customN:4};
safe(()=>{const h=F.calc({...base,P:40000,rate:6});$('#h-p').textContent=U.fmt(h.P,'INR',0);$('#h-i').textContent='+'+U.fmt(h.interest,'INR',0);$('#h-m').textContent=U.fmt(h.maturity,'INR',0)});
safe(()=>{[['s5',5],['s10',10],['s20',20]].forEach(([id,y])=>$('#'+id).textContent=U.fmt(F.calc({...base,P:10000,rate:7,freq:'monthly',y}).maturity,'INR',0))});
const rvs=U.$$('.rv'),showAll=()=>rvs.forEach(e=>e.classList.add('in'));
try{
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),mob?{threshold:.01,rootMargin:'0px 0px 80px 0px'}:{threshold:.12});
  rvs.forEach(e=>io.observe(e));
  const sweep=()=>{let left=0;const m=U.mob();rvs.forEach(e=>{if(!e.classList.contains('in')){const r=e.getBoundingClientRect(),hit=m?(r.top<innerHeight*1.05&&r.bottom>-50):(r.bottom<innerHeight*.5);if(hit){e.classList.add('in');io.unobserve(e)}else left++}});if(!left)removeEventListener('scroll',sweep)};
  addEventListener('scroll',sweep,{passive:true});setTimeout(sweep,200);
 }else showAll();
}catch(e){showAll()}
window.__ieOk=true;
/* Warp field: glyphs fly toward the camera as you scroll */
const wc=$('#warp'),x=wc&&wc.getContext?wc.getContext('2d'):null,G=['₹','%','$','€','£','1','2','5','7','0','+'],pts=[];let W=0,H=0,P=0,mx=0,my=0,cleared=false;
for(let i=0,n=mob?28:80;i<n;i++)pts.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random(),g:G[i%G.length]});
const rs=()=>{if(!wc)return;const s=U.mob()?Math.min(1,720/Math.max(innerWidth,innerHeight)):1;W=wc.width=Math.max(1,Math.round(innerWidth*s));H=wc.height=Math.max(1,Math.round(innerHeight*s));cleared=false};
rs();addEventListener('resize',rs);
if(!mob)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function warp(n){try{if(!x)return;if(P<.97){cleared=false;x.clearRect(0,0,W,H);const cam=P*1.3+n/90000;x.fillStyle=acCol;x.textAlign='center';
 pts.forEach(o=>{const z=(((o.z-cam)%1)+1)%1,k=1/(z+.12),a=Math.min(1,(1-z)*1.6)*Math.min(1,z*6)*.8;
  x.globalAlpha=a;x.font=`600 ${9*k*(W/innerWidth)}px JetBrains Mono,monospace`;x.fillText(o.g,W/2+(o.x-mx*.5)*W*.32*k,H/2+(o.y-my*.5)*H*.32*k)});x.globalAlpha=1}
 else if(!cleared){x.clearRect(0,0,W,H);cleared=true}}catch(e){return}
 if(!rm)requestAnimationFrame(warp)}
if(x)requestAnimationFrame(warp);
/* Parallax + zoom */
const hero=$('.hero'),path=$('#gpath'),L=path?path.getTotalLength():0,dot=$('#gdot'),area=$('#garea'),chips=U.$$('.chip'),zs=U.$$('[data-zoom]'),
 lGrid=$('#l-grid'),lOrb=$('#l-orb'),lCurve=$('#l-curve'),lCopy=$('#l-copy'),lHint=$('#l-hint'),po=$('#portal');
if(path&&L)path.style.strokeDasharray=L;let intro=rm?1:0,cp=0,sx=0,sy=0;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function frame(){const m=U.mob(),span=Math.max(1,hero.offsetHeight-innerHeight),tp=rm?0:clamp(-hero.getBoundingClientRect().top/span);
 cp+=(tp-cp)*(rm?1:.08);sx+=(mx-sx)*.06;sy+=(my-sy)*.06;if(!rm)intro=clamp(intro+.009);const p=isFinite(cp)?cp:0;P=p;
 if(path&&L){const draw=clamp(intro*.55+p*.9),pt=path.getPointAtLength(L*draw);path.style.strokeDashoffset=L*(1-draw);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);area.style.opacity=draw}
 if(m){
  lGrid.style.transform=`translate3d(0,${-p*70}px,0)`;lGrid.style.opacity=clamp(1-p*.55);
  lOrb.style.transform=`scale(${1+p*.45})`;lOrb.style.opacity=1-p*.7;
  lCurve.style.transform=`translate3d(0,${-p*30}px,0)`;lCurve.style.opacity=clamp(1-Math.max(0,p-.65)*2.5);
  lCopy.style.transform=`translate3d(0,${-p*48}px,0)`;lCopy.style.opacity=clamp(1.15-p*1.5);
  chips.forEach(c=>{c.style.transform=`translate3d(0,${-p*c.dataset.s*.45}px,0)`;c.style.opacity=clamp(1.15-p*1.5)});
  po.style.left='';po.style.top='';po.style.transform='';po.style.opacity=clamp((p-.68)*3.2);
 }else{
  lGrid.style.transform=`translate3d(${-sx*50}px,${-p*140-sy*36}px,0) scale(${1+p*1.1})`;lGrid.style.opacity='';
  lOrb.style.transform=`scale(${1+p*3.2})`;lOrb.style.opacity=1-p*.7;
  lCurve.style.transform=`scale(${1+p*1.5})`;lCurve.style.opacity='';
  lCopy.style.transform=`translate3d(${sx*14}px,${-p*80+sy*8}px,0) scale(${1+p*.55})`;lCopy.style.opacity=clamp(1.15-p*1.5);
  chips.forEach(c=>{c.style.transform=`translate3d(${-sx*c.dataset.s/5}px,${-p*c.dataset.s-sy*c.dataset.s/7}px,0) scale(${1+p*.5})`;c.style.opacity=''});
  const r=dot.getBoundingClientRect();po.style.opacity='';po.style.left=r.left+r.width/2+'px';po.style.top=r.top+r.height/2+'px';po.style.transform=`scale(${clamp((p-.55)*2.3)*95})`;
 }
 lHint.style.opacity=clamp(1-p*6);
 if(!rm){const rects=zs.map(z=>z.getBoundingClientRect());
  zs.forEach((z,i)=>{const r=rects[i],mid=(r.top+r.height/2)/innerHeight,d=clamp(Math.abs(mid-.5)*2);
   if(m){const ty=(mid-.5)*20,to=Math.max(.25,1-d*.75);z._y=z._y===undefined?ty:z._y+(ty-z._y)*.18;z._o=z._o===undefined?to:z._o+(to-z._o)*.18;z.style.transform=`translate3d(0,${z._y}px,0)`;z.style.opacity=z._o}
   else{const ts=mid>.5?1+d*.7:1-d*.25,to=1-d*.95;z._s=z._s===undefined?ts:z._s+(ts-z._s)*.15;z._o=z._o===undefined?to:z._o+(to-z._o)*.15;z.style.transform=`scale(${z._s})`;z.style.opacity=z._o}})}}
const L2=()=>{try{frame();if(!rm)requestAnimationFrame(L2)}catch(e){console.error(e);if(lCopy){lCopy.style.opacity=1;lCopy.style.transform=''}chips.forEach(c=>{c.style.opacity=1;c.style.transform=''});zs.forEach(z=>{z.style.opacity=1;z.style.transform=''});if(po){po.style.opacity=0;po.style.transform='scale(0)'}}};
L2();
})();
