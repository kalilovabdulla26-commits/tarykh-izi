/* Тарых изи 2.0 — эстелик барагындагы баскычтар: тандалгандар, бөлүшүү, угуу */
{
const $=s=>document.querySelector(s);
const L=document.documentElement.lang||'ky';
try{localStorage.setItem('tarykh-lang',L)}catch(e){}
const get=()=>{try{return JSON.parse(localStorage.getItem('tarykh-fav')||'[]')}catch(e){return []}};
const toast=m=>{let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
const fb=$('[data-fav]');
const sync=()=>{if(!fb)return;const on=get().includes(fb.dataset.fav),s=fb.querySelector('span');fb.setAttribute('aria-pressed',on);s.textContent=on?s.dataset.on:s.dataset.off};
if(fb){sync();fb.addEventListener('click',()=>{const id=fb.dataset.fav;let f=get();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];try{localStorage.setItem('tarykh-fav',JSON.stringify(f))}catch(e){}sync()})}
const sh=$('[data-share]');
if(sh)sh.addEventListener('click',async()=>{const url=location.href.split('#')[0];try{if(navigator.share){await navigator.share({title:document.title,url});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);toast(sh.dataset.copied)}catch(e){prompt('',url)}});
const ls=$('[data-listen]');
if(ls){const lab=ls.querySelector('span'),idle=lab.textContent;let on=false;
 const stop=()=>{speechSynthesis.cancel();on=false;lab.textContent=idle};
 ls.addEventListener('click',()=>{if(!('speechSynthesis' in window)){toast(ls.dataset.novoice);return}if(on){stop();return}
  const vs=speechSynthesis.getVoices(),pref=L==='ky'?['ky','ru']:[L];let v=null,c=null;for(const p of pref){v=vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(p));if(v){c=p;break}}
  if(!v){toast(ls.dataset.novoice);return}if(c!==L)toast(ls.dataset.novoice);
  const txt=[$('h1').textContent,$('.olead').textContent,...[...document.querySelectorAll('[data-read]')].map(s=>s.innerText)].join('. ');
  const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;u.onend=u.onerror=stop;on=true;lab.textContent=ls.dataset.stop;speechSynthesis.speak(u)});
 addEventListener('pagehide',()=>{if(on)speechSynthesis.cancel()})}
}
