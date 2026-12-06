window.IE=window.IE||{};
(()=>{const _c=matchMedia('(pointer:coarse)').matches;
IE.U={
 loc:{INR:'en-IN',USD:'en-US',EUR:'de-DE',GBP:'en-GB'},
 mob:()=>innerWidth<=820||_c,
 $:(s,r=document)=>r.querySelector(s),$$:(s,r=document)=>[...r.querySelectorAll(s)],
 fmt(v,c='INR',d=2){return new Intl.NumberFormat(this.loc[c],{style:'currency',currency:c,minimumFractionDigits:d,maximumFractionDigits:d}).format(isFinite(v)?v:0)},
 compact(v,c='INR'){return new Intl.NumberFormat(this.loc[c],{style:'currency',currency:c,notation:'compact',maximumFractionDigits:1}).format(isFinite(v)?v:0)},
 pct:(v,d=3)=>(isFinite(v)?v*100:0).toFixed(d)+'%',
 count(el,to,f){const from=el._v||0;el._v=to;cancelAnimationFrame(el._r);const t0=performance.now();
  const step=n=>{const k=Math.min(1,(n-t0)/450),e=1-Math.pow(1-k,3);el.textContent=f(from+(to-from)*e);if(k<1)el._r=requestAnimationFrame(step)};el._r=requestAnimationFrame(step)},
 download(text,name,type='text/csv'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)},
 toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)},
 async copy(txt){try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();document.execCommand('copy');a.remove()}this.toast('Copied to clipboard')}
};})();
