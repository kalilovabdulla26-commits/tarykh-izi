/* Тарых изи 2.0 — 1-этап: издөө, тандалгандар, прогресс, меню, герой, маршруттар, облустарды салыштыруу */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TI=window.TI;if(!TI)throw new Error('TI API missing');
const esc=TI.esc,ico=TI.ico;
const L=()=>TI.L,X=()=>D2.ui[TI.L];
const RM=TI.RM;
const store={get(k,d){try{const v=localStorage.getItem('tarykh-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tarykh-'+k,JSON.stringify(v))}catch(e){}}};
const qs=()=>L()==='ky'?'':'?lang='+L();
const placeUrl=id=>`${L()==='ky'?'':'/'+L()}/jer/${id}/`;
const hav=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const gmaps=pts=>{const f=p=>p.join(',');if(pts.length===1)return `https://www.google.com/maps/dir/?api=1&destination=${f(pts[0])}`;const o=pts[0],d=pts[pts.length-1],w=pts.slice(1,-1).slice(0,8);return `https://www.google.com/maps/dir/?api=1&origin=${f(o)}&destination=${f(d)}${w.length?'&waypoints='+encodeURIComponent(w.map(f).join('|')):''}`};
window.TX={placeUrl,gmaps,hav,store,X};

/* ---------- favourites ---------- */
let fav=store.get('fav',[]);
const isFav=id=>fav.includes(id);
function toggleFav(id){fav=isFav(id)?fav.filter(x=>x!==id):[...fav,id];store.set('fav',fav);syncFav()}
function syncFav(){const n=fav.length;$('#favN').textContent=n||'';$('#favBtn').classList.toggle('has',n>0);
 $$('[data-fav]').forEach(b=>{const on=isFav(b.dataset.fav);b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?X().favDel:X().favAdd});if($('#favP').classList.contains('open'))renderFavP()}
window.TX.favBtn=id=>`<button class="favb" data-fav="${id}" aria-pressed="${isFav(id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg><span>${esc(isFav(id)?X().favDel:X().favAdd)}</span></button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b){e.preventDefault();toggleFav(b.dataset.fav)}});
function renderFavP(){const x=X(),list=fav.filter(id=>D2.ll[id]);
 $('#favL').innerHTML=list.length?list.map(id=>{const p=TI.S(id);return `<li><button class="fvi" data-open="${id}">${TI.pic(id,'',true,'','80px')}<span><b>${esc(TI.short(p.n))}</b><small>${esc(TI.regName(p.r))}, ${esc(p.d)}</small></span></button><button class="fvx" data-unfav="${id}" aria-label="${esc(x.favDel)}">${ico('x')}</button></li>`}).join(''):`<li class="fve">${esc(x.favEmpty)}</li>`;
 $('#favT').hidden=list.length<1;$('#favT').href=list.length?gmaps(list.map(id=>D2.ll[id])):'#';}
function openFavP(){renderFavP();$('#favP').classList.add('open');$('#favP').setAttribute('aria-hidden','false');setTimeout(()=>$('#favP .pclose').focus(),40)}
function closeFavP(){$('#favP').classList.remove('open');$('#favP').setAttribute('aria-hidden','true')}


/* ---------- burger menu ---------- */
const MTH={top:'hero',map:'tashrabat',regions:'sulaiman',history:'saimaluu',people:'manas',routes:'arstanbap',quiz:'cholpon',chest:'koshoy',unesco:'burana'};
{const b=$('#burger');b.innerHTML='<span class="bic" aria-hidden="true"><i></i><i></i><i></i></span><span class="bw"></span>';}
function buildMenu(){const x=X(),sub=x.menuSub,fill=t=>t.replace('{n}',TI.ORDER.length).replace('{e}',TI.T().eras.length).replace('{r}',Object.keys(TI.ITS).length);
 $('#burger .bw').textContent=x.menuWord;
 const item=([h,t],i)=>{const k=h.slice(1).replace('-sec',''),th=MTH[k],im=th&&IMG[th];
  return `<a href="${h}" class="mi" style="--i:${i}" data-sec="${h.slice(1)}"><span class="mth${im?'':' wave'}">${im?TI.pic(th,'',true,'','64px'):''}</span><span class="mtx"><b>${esc(t)}</b><small>${esc(fill(sub[k]||''))}</small></span><svg class="mar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></a>`};
 const main=x.menu.filter(ok),more=x.menuMore.filter(ok);
 $('#mlinks').innerHTML=`<div class="mtop"><button class="msr" data-msearch>${'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'}<span>${esc(x.searchPh)}</span></button></div>
 <p class="mgh">${esc(x.menuMain)}</p><div class="mgrid">${main.map(item).join('')}</div>
 ${more.length?`<p class="mgh">${esc(x.menuExtra)}</p><div class="mgrid more">${more.map((m,i)=>item(m,i+main.length)).join('')}</div>`:''}
 <div class="mfoot"><div class="mf"><span>${esc(x.menuLang)}</span><div class="lng" role="group">${['ky','ru','en'].map((l,i)=>`<button data-l="${l}" aria-pressed="${l===L()}">${['Кыргызча','Русский','English'][i]}</button>`).join('')}</div></div>
 <div class="mf"><button class="msnd" data-msnd><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>${esc(x.menuSound)}</button><button class="msnd" data-mfav>${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg>'}${esc(x.fav)}</button></div></div>`;
 markCur()}
function markCur(){let cur='top';$$('#mlinks .mi').forEach(a=>{const el=document.getElementById(a.dataset.sec);if(el&&el.getBoundingClientRect().top<innerHeight*.4)cur=a.dataset.sec});$$('#mlinks .mi').forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur))}
$('#burger').addEventListener('click',()=>{markCur();const s=$('#snd');$('#mnav').classList.toggle('snd-on',s&&s.getAttribute('aria-pressed')==='true')});
$('#mnav').addEventListener('click',e=>{
 if(e.target.closest('[data-msearch]')){$('#mclose').click();openSearch()}
 else if(e.target.closest('[data-mfav]')){$('#mclose').click();openFavP()}
 else if(e.target.closest('[data-msnd]')){$('#snd').click();setTimeout(()=>$('#mnav').classList.toggle('snd-on',$('#snd').getAttribute('aria-pressed')==='true'),50)}
 else if(e.target===$('#mnav'))$('#mclose').click()});

/* ---------- search ---------- */
let IDX=[];
function buildIndex(){const l=L(),li=TI.LX(),x=X();IDX=[];
 const add=(kind,name,sub,act,extra='')=>IDX.push({kind,name,sub,act,key:(name+' '+sub+' '+extra).toLowerCase()});
 TI.ORDER.forEach(id=>{const p=TI.S(id);add('site',TI.short(p.n),TI.regName(p.r)+', '+p.d,'site:'+id,p.t)});
 ['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek','oshc'].forEach(k=>{const t=TI.OT(k);add('region',t.n,t.c,'reg:'+k,t.d.join(' ')+' '+t.ct.join(' '));
  t.p.forEach((pp,i)=>add('person',pp[0],pp[1]+', '+t.n,'it:'+k+':p:'+i,pp[2]));
  t.l.forEach((n,i)=>add('lake',n,t.n,'it:'+k+':l:'+i))});
 WA.R.forEach(r=>add('river',r.n[li],r.len?TI.num(r.len)+' '+x.km:'','river:'+r.id,r.t[li]));
 WA.E.forEach(e=>add('hpp',e.n[li],TI.num(e.mw,e.mw%1?1:0)+' '+(TI.OU().mw||'MW'),'hpp:'+e.id,e.t[li]));
 TI.T().eras.forEach(([d,tt,xx],i)=>add('era',tt,d,'era:'+i,xx));
 (TI.T().people||[]).forEach(([n,y],i)=>add('person',n,y,'people:'+i));
 if(window.CUL)CUL.items.forEach(c=>add('culture',c.n[li],x.kinds.culture,'cul:'+c.id,c.t[li]))}
const norm=s=>s.toLowerCase().replace(/ё/g,'е');
function runSearch(q){const box=$('#srL'),x=X();q=norm(q.trim());
 if(q.length<2){box.innerHTML=`<li class="sre">${esc(x.searchHint)}</li>`;return}
 const words=q.split(/\s+/);const res=IDX.map(r=>{const n=norm(r.name);let sc=0;if(n.startsWith(q))sc=3;else if(n.includes(q))sc=2;else if(words.every(w=>norm(r.key).includes(w)))sc=1;return [sc,r]}).filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,24).map(a=>a[1]);
 box.innerHTML=res.length?res.map((r,i)=>`<li><button class="sri" data-act="${esc(r.act)}"${i===0?' data-first':''}><i class="srk ${r.kind}">${esc(x.kinds[r.kind])}</i><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></button></li>`).join(''):`<li class="sre">${esc(x.searchNone)}</li>`}
function openSearch(){buildIndex();const p=$('#srP');p.classList.add('open');p.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';const i=$('#srI');i.value='';runSearch('');setTimeout(()=>i.focus(),30)}
function closeSearch(){const p=$('#srP');if(!p.classList.contains('open'))return;p.classList.remove('open');p.setAttribute('aria-hidden','true');document.documentElement.style.overflow=''}
function doAct(a){closeSearch();closeFavP();const [k,id,...rest]=a.split(':');
 if(k==='site')TI.burstThen(()=>TI.openDr(TI.siteDr(id)));
 else if(k==='reg'){TI.selObl(id,true)}
 else if(k==='river')TI.burstThen(()=>TI.openDr(TI.riverCard(id)));
 else if(k==='hpp')TI.burstThen(()=>TI.openDr(TI.hpCard(id)));
 else if(k==='it'){TI.selObl(id,false);TI.burstThen(()=>TI.openDr(TI.itemCard(id,rest[0],+rest[1])))}
 else if(k==='era'){const el=$$('#eras .er')[+id];if(el)el.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}
 else if(k==='people'){$('#people').scrollIntoView({behavior:RM?'auto':'smooth'})}
 else if(k==='cul'&&window.CULopen)CULopen(id)}
document.addEventListener('click',e=>{const s=e.target.closest('[data-act]');if(s){doAct(s.dataset.act);return}
 const o=e.target.closest('#favL [data-open]');if(o){closeFavP();TI.burstThen(()=>TI.openDr(TI.siteDr(o.dataset.open)));return}
 const u=e.target.closest('[data-unfav]');if(u){toggleFav(u.dataset.unfav);return}});
document.addEventListener('keydown',e=>{if((e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName))||(e.key==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();openSearch()}
 if(e.key==='Escape'){closeSearch();closeFavP()}
 if(e.key==='Enter'&&document.activeElement===$('#srI')){const f=$('#srL [data-first]');if(f)f.click()}});

/* ---------- header: menu, tools, progress ---------- */
const ok=([h])=>!!document.getElementById(h.slice(1));
function buildChrome(){const x=X();
 const tools=$('#htools');tools.querySelector('#srBtn').setAttribute('aria-label',x.search);tools.querySelector('#favBtn').setAttribute('aria-label',x.fav);
 $('#menu').innerHTML=x.menu.filter(ok).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('');
 buildMenu();
 $('#flinks').innerHTML=[...x.menu,...x.menuMore].filter(ok).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('');
 $('#srP h2').textContent=x.search;$('#srI').placeholder=x.searchPh;$('#srI').setAttribute('aria-label',x.search);
 $('#favP h2').textContent=x.fav;$('#favT span').textContent=x.tripMake;$('#favN2').textContent=x.tripNote;$$('.pclose').forEach(b=>b.setAttribute('aria-label',x.close));
 $('#prog2').setAttribute('aria-label',x.progress);
 // hero: ТЗ title + three actions on the first screen, the same actions after the fly-through
 const btns=`<a class="tbtn red" href="#ring"><span>${esc(x.heroB1)}</span>${ico('arrow')}</a><a class="tbtn ghost" href="#map-sec"><span>${esc(x.heroB2)}</span></a><a class="tbtn ghost" href="#history"><span>${esc(x.heroB3)}</span></a>`;
 const tag=$('.hpre .htag');if(tag){tag.textContent=x.heroTitle;let b=$('.hpre .hbtns');if(!b){b=document.createElement('div');b.className='hbtns';tag.after(b)}b.innerHTML=btns}
 const hp=$('.hpost');if(hp){let b=hp.querySelector('.hbtns');if(!b){b=document.createElement('div');b.className='hbtns';const t=hp.querySelector(':scope>.tbtn');if(t)t.replaceWith(b);else hp.appendChild(b)}b.innerHTML=btns}
 const sk=$('#hskip');if(sk)sk.textContent=x.skip;
 syncFav();renderCompare();}
const hdrTools=`<div id="htools" class="htools"><button id="srBtn" class="hico">${'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.6"/></svg>'}</button><button id="favBtn" class="hico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><i id="favN"></i></button></div>`;
$('.hctl').insertAdjacentHTML('afterbegin',hdrTools);
$('#hdr').insertAdjacentHTML('beforeend','<div id="prog2" class="prog2" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>');
document.body.insertAdjacentHTML('beforeend',`
<div id="srP" class="panel sr" aria-hidden="true" role="dialog" aria-modal="true"><div class="pin"><div class="phd"><h2></h2><button class="pclose" data-pclose>${ico('x')}</button></div><input id="srI" type="search" autocomplete="off"><ol id="srL" class="srl"></ol></div></div>
<div id="favP" class="panel fv" aria-hidden="true" role="dialog" aria-modal="true"><div class="pin"><div class="phd"><h2></h2><button class="pclose" data-pclose>${ico('x')}</button></div><ol id="favL" class="fvl"></ol><p id="favN2" class="fvn"></p><a id="favT" class="tbtn red" target="_blank" rel="noopener" href="#"><span></span>${ico('out')}</a></div></div>`);
$('#srBtn').addEventListener('click',openSearch);$('#favBtn').addEventListener('click',openFavP);
$$('[data-pclose]').forEach(b=>b.addEventListener('click',()=>{closeSearch();closeFavP()}));
$$('.panel').forEach(p=>p.addEventListener('click',e=>{if(e.target===p){closeSearch();closeFavP()}}));
$('#srI').addEventListener('input',e=>runSearch(e.target.value));
let pt=false;addEventListener('scroll',()=>{if(pt)return;pt=true;requestAnimationFrame(()=>{pt=false;const h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h:0;$('#prog2 i').style.transform=`scaleX(${p.toFixed(4)})`;$('#prog2').setAttribute('aria-valuenow',Math.round(p*100))})},{passive:true});

/* ---------- hero: skip, gold outline, moving panorama, mountains in the intro ---------- */
$('.hstick').insertAdjacentHTML('beforeend','<button id="hskip" class="hskip"></button>');
$('#hskip').addEventListener('click',()=>{const h=$('#top');scrollTo({top:h.offsetTop+h.offsetHeight-innerHeight+2,behavior:'auto'})});
{const sv=$('#hmask');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='hline';sv.appendChild(g);
 const sync=()=>{const t=$('#hmt'),mg=$('#hmg');if(!t||!mg)return;g.setAttribute('transform',mg.getAttribute('transform')||'');g.innerHTML=`<text class="hgold" x="${t.getAttribute('x')}" y="${t.getAttribute('y')}" font-size="${t.getAttribute('font-size')}">${esc(t.textContent)}</text>`;const c=$('#hcover');g.style.opacity=c?c.style.opacity||1:1};
 new MutationObserver(sync).observe($('#hmg'),{attributes:true});new MutationObserver(sync).observe($('#hmt'),{attributes:true,childList:true,characterData:true,subtree:true});
 new MutationObserver(sync).observe($('#hcover'),{attributes:true,attributeFilter:['style']});sync();}
$('#intro').insertAdjacentHTML('afterbegin',`<svg class="imnt" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"><path class="m1" d="M0 400V250l90-40 70 30 110-120 80 70 60-40 120 110 90-60 130-140 110 120 70-30 140 130 90-70 100 60 70-40 110 90V400z"/><path class="m2" d="M0 400V300l140-60 120 50 160-90 120 80 150-70 130 60 170-100 140 90 130-40 180 80V400z"/></svg><div class="icloud c1"></div><div class="icloud c2"></div>`);

/* ---------- site card: actions, coordinates, nearby, sources ---------- */
const toast=m=>{let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
const absUrl=id=>new URL(placeUrl(id),location.href).href;
const nearOf=id=>{const a=D2.ll[id];return Object.keys(D2.ll).filter(k=>k!==id).map(k=>[k,hav(a,D2.ll[k])]).sort((x,y)=>x[1]-y[1]).slice(0,4)};
const UNESCO={sulaiman:'https://whc.unesco.org/en/list/1230/',burana:'https://whc.unesco.org/en/list/1442/',akbeshim:'https://whc.unesco.org/en/list/1442/',nevaket:'https://whc.unesco.org/en/list/1442/'};
window.TX.near=nearOf;window.TX.UNESCO=UNESCO;
window.TX.wikiLinks=name=>[['ky','Википедия (кырг.)'],['ru','Википедия (рус.)'],['en','Wikipedia (EN)']].map(([l,t])=>[t,`https://${l}.wikipedia.org/w/index.php?search=${encodeURIComponent(name)}`]);
window.TX.siteActs=id=>{const x=X(),ll=D2.ll[id];
 return `<div class="dacts">${window.TX.favBtn(id)}<button class="favb" data-listen="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/></svg><span>${esc(x.listen)}</span></button><button class="favb" data-share="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg><span>${esc(x.share)}</span></button>${ll?`<a class="favb" href="${gmaps([ll])}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg><span>${esc(x.route)}</span></a>`:''}</div>`};
window.TX.siteTail=id=>{const x=X(),p=TI.S(id),ll=D2.ll[id],nm=TI.short(p.n);
 const src=[...window.TX.wikiLinks(nm)];if(UNESCO[id])src.unshift(['UNESCO World Heritage Centre',UNESCO[id]]);
 return `${ll?`<div class="dsec"><h4>${esc(x.coords)}</h4><p>${ll[0].toFixed(3)}° N, ${ll[1].toFixed(3)}° E <span class="dll">(${esc(x.approx)})</span></p></div>`:''}
 <div class="dsec"><h4>${esc(x.near)}</h4><ul class="near">${nearOf(id).map(([k,d])=>`<li><button data-act="site:${k}"><b>${esc(TI.short(TI.S(k).n))}</b><small>~${TI.num(Math.round(d))} ${esc(x.km)}</small></button></li>`).join('')}</ul></div>
 <div class="dsec dsrc"><h4>${esc(x.sources)}</h4><ul>${src.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>
 <p class="dsrc"><a class="tbtn red" href="${placeUrl(id)}"><span>${esc(x.more)}</span>${ico('arrow')}</a> <button class="tlink" data-go="${id}"><span>${esc(x.onMap)}</span></button></p>`};
document.addEventListener('click',async e=>{const s=e.target.closest('[data-share]');if(!s)return;const id=s.dataset.share,url=absUrl(id),title=TI.short(TI.S(id).n)+' — Тарых изи';
 try{if(navigator.share){await navigator.share({title,url});return}}catch(err){if(err&&err.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);toast(X().copied)}catch(err){prompt('',url)}});
/* audio guide via the browser's speech synthesis */
const VL={ky:['ky','ru'],ru:['ru'],en:['en']};let speaking=null;
function voiceFor(l){const vs=speechSynthesis.getVoices();for(const c of VL[l]){const v=vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(c));if(v)return [v,c]}return [null,null]}
function stopSpeak(){if('speechSynthesis' in window)speechSynthesis.cancel();if(speaking){const b=document.querySelector(`[data-listen="${speaking}"] span`);if(b)b.textContent=X().listen}speaking=null}
document.addEventListener('click',e=>{const b=e.target.closest('[data-listen]');if(!b)return;const id=b.dataset.listen;
 if(!('speechSynthesis' in window)){toast(X().noVoice);return}
 if(speaking===id){stopSpeak();return}stopSpeak();
 const [v,c]=voiceFor(L());if(!v||(L()==='ky'&&c!=='ky')){toast(X().noVoice);if(!v)return}
 const p=TI.S(id),txt=[TI.short(p.n),p.d+'. '+p.loc,p.h,...(p.f||[])].join('. ');
 const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;u.rate=.98;u.onend=u.onerror=()=>{if(speaking===id)stopSpeak()};
 speaking=id;b.querySelector('span').textContent=X().stop;speechSynthesis.speak(u)});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))stopSpeak()});

/* ---------- route details: distance, season, difficulty, transport, navigator, save ---------- */
let savedR=store.get('routes',[]);
window.TX.routeMeta=k=>{const m=D2.routeMeta[k],x=X();if(!m)return '';const ids=TI.ITS[k],pts=[D2.start[m.from],...ids.map(id=>D2.ll[id])];let d=0;for(let i=1;i<pts.length;i++)d+=hav(pts[i-1],pts[i]);
 const sv=savedR.includes(k);
 return `<dl class="rmeta"><div><dt>${esc(x.dist)}</dt><dd>~${TI.num(Math.round(d/10)*10)} ${esc(x.km)}<small>${esc(x.distNote)}</small></dd></div><div><dt>${esc(x.season)}</dt><dd>${esc(x.seasons[m.season])}</dd></div><div><dt>${esc(x.diff)}</dt><dd><span class="dots d${m.diff}"><i></i><i></i><i></i></span>${esc(x.diffs[m.diff])}</dd></div><div><dt>${esc(x.transport)}</dt><dd>${esc(x.trs[m.tr])}</dd></div></dl>
 <p class="ract"><a class="tbtn red" href="${gmaps(pts)}" target="_blank" rel="noopener"><span>${esc(x.openNav)}</span>${ico('out')}</a><button class="tlink" data-saver="${k}"><span>${esc(sv?x.saved:x.save)}</span></button></p>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-saver]');if(!b)return;const k=b.dataset.saver;savedR=savedR.includes(k)?savedR.filter(x=>x!==k):[...savedR,k];store.set('routes',savedR);b.querySelector('span').textContent=savedR.includes(k)?X().saved:X().save});

/* ---------- regions: animated counters + compare ---------- */
const animNum=el=>{if(RM||el._done)return;const t=el.textContent.trim(),m=t.match(/^(~?)(\d+(?:[ \u00a0\u202f]\d{3})*(?:[.,]\d+)?)(\D*)$/);if(!m)return;const raw=m[2].replace(/[\s\u202f]/g,'');const dec=(raw.match(/[.,](\d+)$/)||[,''])[1].length;const v=parseFloat(raw.replace(',','.'));if(!isFinite(v))return;el._done=1;const t0=performance.now(),dur=900;const f=n=>{const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=m[1]+(v*e).toLocaleString(L()==='en'?'en-US':'ru-RU',{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[3];if(k<1)requestAnimationFrame(f);else el.textContent=t};requestAnimationFrame(f)};
new MutationObserver(()=>$$('#rgbody .rgstats b, #krst b, #wstats b').forEach(b=>{if(b.getBoundingClientRect().top<innerHeight)animNum(b)})).observe($('#rgbody'),{childList:true});
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('b',e.target).forEach(animNum)}),{threshold:.3});
function armCounters(){['#krst','#wstats','#rgbody .rgstats'].forEach(s=>{const el=$(s);if(el)cio.observe(el)})}
let cmp=['chuy','osh'];
function renderCompare(){const box=$('#rgcmp');if(!box)return;const x=X(),u=TI.OU(),K=['chuy','issyk','naryn','talas','jalal','osh','batken'];
 const opt=v=>K.map(k=>`<option value="${k}"${k===v?' selected':''}>${esc(TI.OT(k).n)}</option>`).join('');
 const A=OB.C[cmp[0]],B=OB.C[cmp[1]];const rows=[[u.area,'area',0],[u.popL,'pop',1],[u.distL,'dist',0],[u.vilL,'vil',0]];
 box.innerHTML=`<h3>${esc(x.compare)}</h3><div class="cmpsel"><select id="cmpA" aria-label="1">${opt(cmp[0])}</select><span>${esc(x.vs)}</span><select id="cmpB" aria-label="2">${opt(cmp[1])}</select></div>
 <div class="cmpt">${rows.map(([lab,f,d])=>{const a=A[f]||0,b=B[f]||0,mx=Math.max(a,b)||1;return `<div class="cmpr"><span class="cl">${esc(lab)}</span><div class="cb"><i style="width:${(a/mx*100).toFixed(1)}%"></i><b>${TI.num(a,d)}</b></div><div class="cb b2"><i style="width:${(b/mx*100).toFixed(1)}%"></i><b>${TI.num(b,d)}</b></div></div>`}).join('')}</div>
 <p class="cmpn">${esc(x.statSrc)}: ${esc(u.popNote)}</p>`;
 box.querySelector('#cmpA').onchange=e=>{cmp[0]=e.target.value;store.set('cmp',cmp);renderCompare()};box.querySelector('#cmpB').onchange=e=>{cmp[1]=e.target.value;store.set('cmp',cmp);renderCompare()}}
cmp=store.get('cmp',cmp);
$('#regions .rgnote').insertAdjacentHTML('beforebegin','<div class="w"><div id="rgcmp" class="rgcmp"></div></div>');

document.addEventListener('ti:render',()=>{buildChrome();armCounters()});
buildChrome();armCounters();
}
