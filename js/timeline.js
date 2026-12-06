IE.Timeline=(()=>{const U=IE.U,$=U.$;let unit='month',page=0,rows=[],R;const PS=12;
function draw(){const cur=R.c.cur,f=v=>U.fmt(v,cur),pay=R.payout;
 $('#tl-head').innerHTML='<tr><th>Period</th><th>Opening balance</th><th>Interest earned</th>'+(pay?'<th>Paid out</th>':'')+'<th>Closing balance</th></tr>';
 const cols=pay?5:4,sl=rows.slice(page*PS,page*PS+PS);
 $('#tl-body').innerHTML=sl.length?sl.map(r=>`<tr><td>${r.label}</td><td>${f(r.open)}</td><td>${f(r.earned)}</td>${pay?`<td>${f(r.paid)}</td>`:''}<td>${f(r.close)}</td></tr>`).join(''):`<tr><td colspan="${cols}" style="text-align:center;color:var(--mut);padding:2rem">Nothing to show yet — enter a principal and a duration.</td></tr>`;
 const pages=Math.max(1,Math.ceil(rows.length/PS));$('#tl-page').textContent=`Page ${page+1} / ${pages} · ${rows.length} periods`;
 $('#tl-prev').disabled=page<=0;$('#tl-next').disabled=page>=pages-1}
function render(r){R=r;rows=IE.Fin.schedule(r,unit);page=Math.min(page,Math.max(0,Math.ceil(rows.length/PS)-1));draw()}
function init(){U.$$('#tl-unit button').forEach(b=>b.onclick=()=>{unit=b.dataset.tl;U.$$('#tl-unit button').forEach(x=>x.classList.toggle('on',x===b));page=0;render(R)});
 $('#tl-prev').onclick=()=>{page--;draw()};$('#tl-next').onclick=()=>{page++;draw()};
 $('#tl-csv').onclick=()=>{if(!rows.length)return U.toast('Nothing to export yet');const h=['Period','Opening balance','Interest earned','Paid out','Closing balance'];
  U.download([h.join(','),...rows.map(r=>[r.label,r.open,r.earned,r.paid,r.close].map(v=>typeof v==='number'?v.toFixed(6):v).join(','))].join('\n'),`interest-${unit}.csv`)}}
return{render,init}})();
