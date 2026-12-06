/* Live FX: rates from open.er-api.com (daily-updated, ~160 currencies); 30-day trend from Frankfurter (ECB). Nothing is invented: if offline, last cached real rates are shown, else an error. */
IE.FX=(()=>{const U=IE.U,$=U.$,API='https://open.er-api.com/v6/latest/USD';
let rates=null,stamp='',next='',cached=false,from='USD',to='INR',cards=[],tok=0;
const mk=t=>{try{return new Intl.DisplayNames(['en'],{type:t})}catch(e){return null}},DN=mk('currency'),RN=mk('region');
const nm=c=>{try{return DN.of(c)}catch(e){return c}},rg=c=>{try{const r=RN.of(c.slice(0,2));return r===c.slice(0,2)?'':r}catch(e){return''}};
const sym=c=>{try{return new Intl.NumberFormat('en',{style:'currency',currency:c,currencyDisplay:'narrowSymbol'}).formatToParts(1).find(p=>p.type==='currency').value}catch(e){return c}};
const dec=c=>{try{return new Intl.NumberFormat('en',{style:'currency',currency:c}).resolvedOptions().maximumFractionDigits}catch(e){return 2}};
const money=(v,c)=>{try{return new Intl.NumberFormat(U.loc[c]||'en-US',{style:'currency',currency:c}).format(v)}catch(e){return v.toFixed(2)+' '+c}};
const nf=r=>r.toLocaleString('en',{maximumFractionDigits:r>=100?2:r>=1?4:6});
const rate=(a,b)=>rates[b]/rates[a];
async function load(){$('#fx-stamp').textContent='Fetching live rates…';cached=false;
 try{const j=await(await fetch(API,{cache:'no-store'})).json();if(j.result!=='success')throw 0;rates=j.rates;stamp=j.time_last_update_utc;next=j.time_next_update_utc;try{localStorage.setItem('ie-fx',JSON.stringify({rates,stamp,next}))}catch(e){}}
 catch(e){try{const c=JSON.parse(localStorage.getItem('ie-fx'));if(c){({rates,stamp,next}=c);cached=true}}catch(_){}}
 if(!rates){$('#fx-stamp').textContent='Live rates unavailable — check your connection, then press Refresh.';$('#fx-out').textContent='—';return}
 build();update();setTimeout(()=>go(to),400)}
function build(){const codes=Object.keys(rates).sort();
 if(!cards.length){const opt=codes.map(c=>`<option value="${c}">${c} — ${nm(c)}</option>`).join('');$('#fx-from').innerHTML=opt;$('#fx-to').innerHTML=opt;$('#fx-from').value=from;$('#fx-to').value=to;
  $('#fx-rail').innerHTML=codes.map(c=>{const cc=c.slice(0,2).toLowerCase(),em=String.fromCodePoint(...[...c.slice(0,2)].map(x=>127397+x.charCodeAt(0)));
   return`<article class="cc" data-c="${c}" tabindex="0" aria-label="${nm(c)}"><img class="fl" alt="" loading="lazy" src="https://flagcdn.com/w80/${cc}.png" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'fl',textContent:'${em}'}))"><h3>${c}</h3><p>${nm(c)}${rg(c)?' · '+rg(c):''}</p><dl><dt>Symbol</dt><dd>${sym(c)}</dd><dt>Decimals</dt><dd>${dec(c)}</dd></dl><b class="rt"></b></article>`}).join('');
  cards=U.$$('.cc');tilt()}}
function update(){if(!rates)return;const amt=Math.max(0,parseFloat($('#fx-amt').value)||0),r=rate(from,to);
 U.count($('#fx-out'),amt*r,v=>money(v,to));
 $('#fx-rate').textContent=`1 ${from} = ${nf(r)} ${to}  ·  1 ${to} = ${nf(1/r)} ${from}`;
 $('#fx-stamp').textContent=`${cached?'Offline — showing last saved rates from ':'Rates as of '}${stamp.replace(' +0000','')} UTC · next update ${next.replace(' +0000','').slice(5,22)} UTC`;
 $('#fx-sym').textContent=sym(to);
 cards.forEach(c=>{c.classList.toggle('sel',c.dataset.c===to);const k=c.dataset.c;c.querySelector('.rt').textContent=`1 ${from} = ${nf(rate(from,k))} ${k}`});spark()}
async function spark(){const t=++tok,s=$('#fx-spark');s.style.opacity=0;if(from===to)return;
 const d=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
 try{const j=await(await fetch(`https://api.frankfurter.dev/v1/${d(30)}..${d(0)}?base=${from}&symbols=${to}`)).json();if(t!==tok)return;
  const v=Object.values(j.rates).map(x=>x[to]);if(v.length<2)return;const lo=Math.min(...v),hi=Math.max(...v)||1,span=hi-lo||1;
  const pts=v.map((y,i)=>[i/(v.length-1)*300,56-(y-lo)/span*50]);const p=s.querySelector('path'),dd='M'+pts.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L');
  p.setAttribute('d',dd);const L=p.getTotalLength();p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1)';p.style.strokeDashoffset=0;
  $('#fx-trend').textContent=`30-day trend (ECB): ${((v.at(-1)/v[0]-1)*100).toFixed(2)}%`;s.style.opacity=1}catch(e){$('#fx-trend').textContent=''}}
function tilt(){if(U.mob()){cards.forEach(el=>{if(el.style.transform||el.style.opacity){el.style.transform='';el.style.opacity=''}});return}const rl=$('#fx-rail');if(!rl)return;const c=rl.scrollLeft+rl.clientWidth/2,W=rl.clientWidth;
 cards.forEach(el=>{if(el.hidden)return;const d=(el.offsetLeft+el.offsetWidth/2-c)/W,a=Math.min(1,Math.abs(d));el.style.transform=`perspective(900px) rotateY(${-d*40}deg) translateZ(${-a*140}px) scale(${1-a*.2})`;el.style.opacity=Math.max(.2,1-a*.7)})}
function go(c){const el=cards.find(x=>x.dataset.c===c),rl=$('#fx-rail');if(el)rl.scrollTo({left:el.offsetLeft+el.offsetWidth/2-rl.clientWidth/2,behavior:'smooth'})}
function set(f,t){if(f)from=f;if(t)to=t;$('#fx-from').value=from;$('#fx-to').value=to;update();go(to)}
function init(){const rl=$('#fx-rail');let q=0;rl.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(tilt)},{passive:true});addEventListener('resize',tilt);
 $('#fx-from').onchange=e=>set(e.target.value);$('#fx-to').onchange=e=>set(null,e.target.value);$('#fx-amt').oninput=update;
 $('#fx-swap').onclick=e=>{e.currentTarget.classList.toggle('spin');set(to,from)};$('#fx-refresh').onclick=load;
 $('#fx-use').onclick=()=>{const r=IE.Calc.res();if(!r||!rates)return;if(rates[r.c.cur])from=r.c.cur;$('#fx-amt').value=r.maturity.toFixed(2);set(from,from==='INR'?'USD':'INR')};
 rl.onclick=e=>{const c=e.target.closest('.cc');if(c)set(null,c.dataset.c)};rl.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.c)set(null,e.target.dataset.c)};
 $('#fx-q').oninput=e=>{const v=e.target.value.trim().toLowerCase();cards.forEach(c=>c.hidden=!!v&&!(c.dataset.c.toLowerCase().includes(v)||c.textContent.toLowerCase().includes(v)));rl.scrollLeft=0;tilt()};
 $('#rl-prev').onclick=()=>rl.scrollBy({left:-720,behavior:'smooth'});$('#rl-next').onclick=()=>rl.scrollBy({left:720,behavior:'smooth'});
 const cv=$('#conv');if(!U.mob()){cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();cv.style.transform=`perspective(1200px) rotateX(${-((e.clientY-r.top)/r.height-.5)*5}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg)`});cv.addEventListener('pointerleave',()=>cv.style.transform='')}
 load();setInterval(load,30*60*1000)}
return{init}})();
