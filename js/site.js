/* Тарых изи — бардык барактардын скрипти. Барак <body data-page="..."> аркылуу аныкталат. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,PAGE=document.body.dataset.page||'home';
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={
 arrow:'<path d="M4 12h15M13 6l6 6-6 6"/>',left:'<path d="M20 12H5M11 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',out:'<path d="M9 6h9v9M18 6L6 18"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',menu:'<path d="M4 8h16M4 16h16"/>',heart:'<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/>',
 pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',play:'<path d="M8 5.5v13l10-6.5z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
 snd:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9.5l4 5M21 9.5l-4 5"/>'};
const ico=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- data and language ---------- */
const ORDER=M.order,C=D.common,NUM=Object.fromEntries(ORDER.map((id,i)=>[id,i+1]));
const ITS={chuy:['museum','atabeyit','nevaket','akbeshim','burana'],issyk:['cholpon','przh','dungan','santash'],naryn:['koshoy','tashrabat'],south:['kanigut','sulaiman','kurmanjan','uzgen','arstanbap','shahfazil','saimaluu'],talas:['manas']};
const RCOV={chuy:'burana',issyk:'cholpon',naryn:'tashrabat',south:'uzgen',talas:'manas'};
const REL=[['saimaluu','cholpon','sulaiman'],['cholpon','santash'],[],[],['akbeshim','nevaket'],[],['burana','uzgen','koshoy','shahfazil','arstanbap','kanigut'],['burana','akbeshim'],['manas','tashrabat'],['kurmanjan'],['przh','kurmanjan'],['atabeyit'],['atabeyit','museum'],[],[]];
const EPH={0:'saimaluu',1:'santash',2:'hero',3:'cholpon',4:'akbeshim',5:'manas',6:'uzgen',7:'burana',8:'tashrabat',9:'kurmanjan',10:'przh',11:'atabeyit',12:'museum'};
const HC={'kg-gb':'bishkek','kg-ba':'batken','kg-834':'chuy','kg-yk':'issyk','kg-na':'naryn','kg-tl':'talas','kg-os':'osh','kg-da':'jalal'};
const OFF={museum:[528,40],nevaket:[586,30],akbeshim:[640,36],burana:[680,74],atabeyit:[532,130],przh:[898,70],dungan:[960,146]};
const OK=['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek','oshc'];
const RK=['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek'];
let L='ky';try{const s=localStorage.getItem('tarykh-lang');if(D.tx[s])L=s}catch(e){}
try{const q=new URLSearchParams(location.search).get('lang');if(D.tx[q])L=q}catch(e){}
const STATIC=!!document.body.dataset.static;if(STATIC&&D.tx[root.lang])L=root.lang;
const XC={};const X=()=>XC[L]||(XC[L]=(()=>{const a=D2.ui[L],b=typeof D3!=='undefined'?D3.ui[L]:{pages:{},sub:{}};return {...a,...b,pages:{...a.pages,...b.pages},sub:{...a.sub,...b.sub}}})());
const T=()=>D.tx[L],U=()=>D.tx[L].ui,OU=()=>OB.UI[L],OT=k=>OB.tx[L][k],WU=()=>WA.UI[L],LX=()=>({ky:0,ru:1,en:2})[L];
const S=id=>({...C[id],...D.tx[L].sites[id]});
const short=n=>String(n).replace(/ \(.*\)$/,'');
const md=v=>String(v).replace(/ · /g,', ');
const regName=k=>U().regions[k];
const loc=()=>L==='en'?'en-US':'ru-RU';
const num=(v,d=0)=>v==null?'':Number(v).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d});
const nrange=v=>String(v).split('–').map(x=>num(+x,(x.split('.')[1]||'').length)).join('–');
const href=(p,h)=>p+(L==='ky'?'':`?lang=${L}`)+(h?'#'+h:'');
const placeUrl=id=>`${L==='ky'?'':'/'+L}/jer/${id}/`;
const regUrl=k=>`${L==='ky'?'':'/'+L}/oblus/${k}/`;
const wiki=q=>`https://${U().lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`;
const store={get(k,d){try{const v=localStorage.getItem('tarykh-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tarykh-'+k,JSON.stringify(v))}catch(e){}}};
const hav=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const gmaps=pts=>{const f=p=>p.join(',');if(pts.length===1)return `https://www.google.com/maps/dir/?api=1&destination=${f(pts[0])}`;const w=pts.slice(1,-1).slice(0,8);return `https://www.google.com/maps/dir/?api=1&origin=${f(pts[0])}&destination=${f(pts[pts.length-1])}${w.length?'&waypoints='+encodeURIComponent(w.map(f).join('|')):''}`};
const objW=n=>{if(L==='ru'){const a=n%10,b=n%100;return a===1&&b!==11?'объект':a>=2&&a<=4&&(b<12||b>14)?'объекта':'объектов'}if(L==='en')return n===1?'site':'sites';return U().objects};

/* images: webp 480/1200 */
const wv=(i,w)=>i.src.replace(/^img\/(.+)\.jpg$/,`/img/w/$1-${w}.webp`);
const pic=(key,alt='',sz='(max-width: 760px) 100vw, 33vw',eager=false)=>{const i=IMG[key];if(!i)return '';const j=/^img\/.+\.jpg$/.test(i.src);
 return `<img ${j?`src="${wv(i,1200)}" srcset="${wv(i,480)} 480w, ${wv(i,1200)} 1200w" sizes="${sz}"`:`src="/${esc(i.src)}"`} alt="${esc(alt)}"${eager?' fetchpriority="high"':' loading="lazy" decoding="async"'}${i.pos?` style="object-position:${esc(i.pos)}"`:''}>`};
const aiTag=key=>IMG[key]&&IMG[key].ai?`<span class="ai">${esc(X().aiNote)}</span>`:'';
const fig=(key,alt,cls='',sz)=>IMG[key]?`<figure class="ph ${cls}">${pic(key,alt,sz)}${aiTag(key)}</figure>`:'';

/* ---------- header, menu, footer ---------- */
const GROUP={home:'home',history:'history',people:'history',quiz:'history',geography:'geo',regions:'geo',map:'geo',culture:'culture',places:'travel',routes:'travel',place:'travel',region:'geo',tours:'travel',thennow:'travel',passport:'travel',voice:'culture',guess:'history',numbers:'history',sanjyra:'culture',modern:'history'};
const grp=()=>PAGE==='people'&&document.referrer.includes('/culture/')?'culture':GROUP[PAGE];
function header(){const x=X(),g=grp();
 $('#hdr').innerHTML=`<div class="hin"><a class="logo" href="${href('/')}">Тарых изи</a>
 <nav class="nav" aria-label="${esc(x.menu)}">${x.nav.map(([p,t,k])=>`<a href="${href(p)}"${k===g?' aria-current="page"':''}>${esc(t)}</a>`).join('')}</nav>
 <div class="tools"><button class="tb" id="srBtn" aria-label="${esc(x.search)}">${ico('search')}</button>
 <div class="lng" role="group" aria-label="${esc(x.lang)}">${['ky','ru','en'].map(l=>`<button data-l="${l}" aria-pressed="${l===L}">${{ky:'Кыр',ru:'Рус',en:'Eng'}[l]}</button>`).join('')}</div>
 <button class="tb snd" id="sndBtn" aria-pressed="false" aria-label="${esc(x.sndOn)}" title="${esc(x.sndOn)}">${ico('mute','off')}${ico('snd','on')}</button>
 <button class="tb" id="mBtn" aria-expanded="false" aria-controls="mp" aria-label="${esc(x.menu)}">${ico('menu')}<i class="fdot" hidden></i></button></div></div>
 ${x.sub[g]?`<nav class="subnav" aria-label="${esc(x.nav.find(n=>n[2]===g)[1])}"><div class="w">${x.sub[g].map(([p,t])=>`<a href="${href(p)}"${p===location.pathname||(p==='/places/'&&PAGE==='places')?' aria-current="page"':''}>${esc(t)}</a>`).join('')}</div></nav>`:''}`;
 syncSnd();syncFavDot()}
function footer(){const x=X(),u=U();
 $('#ftr').innerHTML=`<div class="w fgrid"><div class="fab"><a class="logo" href="${href('/')}">Тарых изи</a><p>${esc(x.footAbout)}</p><p class="fs">${esc(x.photoNote)}</p><p class="fs">${esc(u.tune)}</p></div>
 <nav class="fcol" aria-label="${esc(x.footNav)}"><p>${esc(x.footNav)}</p>${x.nav.map(([p,t])=>`<a href="${href(p)}">${esc(t)}</a>`).join('')}</nav>
 <nav class="fcol" aria-label="${esc(x.footMore)}"><p>${esc(x.footMore)}</p>${['sanjyra','modern','tours','voice','guess','passport'].map(k=>`<a href="${href('/'+k+'/')}">${esc(x.pages[k])}</a>`).join('')}</nav>
 <div class="fcol"><p>${esc(x.lang)}</p><div class="lng">${['ky','ru','en'].map(l=>`<button data-l="${l}" aria-pressed="${l===L}">${{ky:'Кыргызча',ru:'Русский',en:'English'}[l]}</button>`).join('')}</div></div></div>
 <div class="w fbot"><span>© ${new Date().getFullYear()} Тарых изи</span><a href="#top">${esc(x.toTop)}</a></div>`}
function menuPanel(){const x=X(),fav=store.get('fav',[]).filter(id=>C[id]);
 const pages=[['/','home'],['/history/','history'],['/modern/','modern'],['/numbers/','numbers'],['/people/','people'],['/geography/','geography'],['/regions/','regions'],['/map/','map'],['/culture/','culture'],['/sanjyra/','sanjyra'],['/voice/','voice'],['/places/','places'],['/tours/','tours'],['/thennow/','thennow'],['/routes/','routes'],['/quiz/','quiz'],['/guess/','guess'],['/passport/','passport']];
 $('#mp .pin').innerHTML=`<div class="phd"><p class="pt">${esc(x.allPages)}</p><button class="tb pclose" aria-label="${esc(x.close)}">${ico('x')}</button></div>
 <nav class="mlist">${pages.map(([p,k])=>`<a href="${href(p)}"${p===location.pathname?' aria-current="page"':''}>${esc(k==='home'?x.nav[0][1]:x.pages[k])}</a>`).join('')}</nav>
 <div class="mfav"><p class="pt">${esc(x.fav)}${fav.length?` <span>${fav.length}</span>`:''}</p>${fav.length?`<ul>${fav.map(id=>`<li><a href="${placeUrl(id)}">${pic(id,'','80px')}<span>${esc(short(S(id).n))}<small>${esc(regName(C[id].r))}</small></span></a><button class="tb" data-unfav="${id}" aria-label="${esc(x.close)}">${ico('x')}</button></li>`).join('')}</ul><a class="btn sm" target="_blank" rel="noopener" href="${gmaps(fav.map(id=>D2.ll[id]))}">${esc(x.tripMake)}${ico('out')}</a>`:`<p class="mut">${esc(x.favEmpty)}</p>`}</div>
 <div class="mrow"><div class="lng">${['ky','ru','en'].map(l=>`<button data-l="${l}" aria-pressed="${l===L}">${{ky:'Кыргызча',ru:'Русский',en:'English'}[l]}</button>`).join('')}</div></div>`}
const syncFavDot=()=>{const d=$('#mBtn .fdot');if(d)d.hidden=!store.get('fav',[]).length};
let lastFocus=null;
function openPanel(id){lastFocus=document.activeElement;const p=$('#'+id);p.hidden=false;requestAnimationFrame(()=>p.classList.add('open'));root.classList.add('lock');if(id==='mp'){menuPanel();$('#mBtn').setAttribute('aria-expanded','true')}setTimeout(()=>{const f=p.querySelector('input,.pclose');if(f)f.focus()},40)}
function closePanels(){$$('.panel.open').forEach(p=>{p.classList.remove('open');setTimeout(()=>{if(!p.classList.contains('open'))p.hidden=true},260)});root.classList.remove('lock');const b=$('#mBtn');if(b)b.setAttribute('aria-expanded','false');if(lastFocus)try{lastFocus.focus({preventScroll:true})}catch(e){}}

/* ---------- search ---------- */
let IDX=[];
function buildIndex(){const li=LX(),x=X();IDX=[];
 const add=(kind,name,sub,url,extra='')=>IDX.push({kind,name,sub,url,key:(name+' '+sub+' '+extra).toLowerCase()});
 Object.entries(x.pages).forEach(([k,t])=>add('page',t,'',href('/'+k+'/')));
 ORDER.forEach(id=>{const p=S(id);add('site',short(p.n),regName(p.r)+', '+p.d,placeUrl(id),p.t)});
 OK.forEach(k=>{const t=OT(k);add('region',t.n,t.c,regUrl(k),t.d.join(' ')+' '+t.ct.join(' '));t.p.forEach(pp=>add('person',pp[0],pp[1]+', '+t.n,regUrl(k),pp[2]));t.l.forEach(n=>add('lake',n,t.n,regUrl(k)))});
 WA.R.forEach(r=>add('river',r.n[li],r.len?num(r.len)+' '+x.km:'',href('/geography/','r-'+r.id),r.t[li]));
 WA.E.forEach(e=>add('hpp',e.n[li],num(e.mw,e.mw%1?1:0)+' '+OU().mw,href('/geography/','e-'+e.id),e.t[li]));
 T().eras.forEach(([d,tt,xx],i)=>add('era',tt,d,href('/history/','era-'+i),xx));
 T().people.forEach(([n,y,t])=>add('person',n,y,href('/people/'),t));
 if(typeof PERSONS!=='undefined')PERSONS.forEach(p=>add('person',p.n[li],p.y,href('/people/','p-'+p.id),p.t[li]));
 D2.culture.forEach(c=>add('culture',c.n[li],c.y,href('/culture/','c-'+c.id),c.t[li]))}
const norm=s=>String(s).toLowerCase().replace(/ё/g,'е');
function runSearch(q){const box=$('#srL'),x=X();q=norm(q.trim());
 if(q.length<2){box.innerHTML=`<li class="mut">${esc(x.searchHint)}</li>`;return}
 const w=q.split(/\s+/);const res=IDX.map(r=>{const n=norm(r.name);return [n.startsWith(q)?3:n.includes(q)?2:w.every(z=>norm(r.key).includes(z))?1:0,r]}).filter(a=>a[0]).sort((a,b)=>b[0]-a[0]).slice(0,24).map(a=>a[1]);
 box.innerHTML=res.length?res.map(r=>`<li><a href="${r.url}"><span class="sk">${esc(x.kinds[r.kind])}</span><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></a></li>`).join(''):`<li class="mut">${esc(x.searchNone)}</li>`}

/* ---------- sound (off by default) ---------- */
const audio=new Audio();audio.preload='none';audio.loop=true;
function syncSnd(){const on=!audio.paused,x=X();$$('#sndBtn,[data-play]').forEach(b=>{b.setAttribute('aria-pressed',on)});const b=$('#sndBtn');if(b){const l=on?x.sndOff:x.sndOn;b.setAttribute('aria-label',l);b.title=l}
 $$('[data-play] span').forEach(s=>s.textContent=on?x.pause:x.play);$$('[data-play] .pi').forEach(s=>s.innerHTML=on?IC.pause:IC.play)}
function toggleSnd(){if(audio.paused){if(!audio.getAttribute('src'))audio.src='/'+SY.src;audio.volume=0;audio.play().then(()=>{const t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/1200);audio.volume=.8*k;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);store.set('snd',1)}).catch(()=>{})}else{audio.pause();store.set('snd',0)}}
audio.addEventListener('play',syncSnd);audio.addEventListener('pause',syncSnd);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!audio.paused){audio.pause();audio._auto=1}else if(!document.hidden&&audio._auto){audio._auto=0;audio.play().catch(()=>{})}});

/* ---------- drawer ---------- */
function openDr(html){lastFocus=document.activeElement;const d=$('#dr');$('#drc').innerHTML=html;d.hidden=false;requestAnimationFrame(()=>d.classList.add('open'));root.classList.add('lock');$('#drc').scrollTop=0;setTimeout(()=>$('#dr .dx').focus(),60)}
function closeDr(){const d=$('#dr');if(!d||d.hidden)return;d.classList.remove('open');setTimeout(()=>{if(!d.classList.contains('open'))d.hidden=true},280);root.classList.remove('lock');if(lastFocus)try{lastFocus.focus({preventScroll:true})}catch(e){}}
const rows=r=>`<dl class="rows">${r.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

/* ---------- shared blocks ---------- */
const head=(h,p,a)=>`<div class="shd"><div><h2>${esc(h)}</h2>${p?`<p class="lead">${esc(p)}</p>`:''}</div>${a||''}</div>`;
const pageHead=(h,p)=>`<header class="phead w"><h1>${esc(h)}</h1>${p?`<p class="lead">${esc(p)}</p>`:''}</header>`;
const card=id=>{const p=S(id);return `<a class="card" href="${placeUrl(id)}">${fig(id,'','','(max-width: 760px) 100vw, 30vw')}<div class="cb"><p class="meta">${esc(regName(p.r))} · ${esc(p.d)}${p.u?' · UNESCO':''}</p><h3>${esc(short(p.n))}</h3><p>${esc(p.t)}</p></div></a>`};

/* ---------- interactive map ---------- */
const mst={cur:'burana',era:'all',reg:'all',it:null};
const pts=a=>a.map(p=>p.join(',')).join(' ');
const mpos=id=>OFF[id]||M.sites[id];
const visible=id=>{const p=C[id];return (mst.era==='all'||p.era===mst.era)&&(mst.reg==='all'||p.r===mst.reg)&&(!mst.it||ITS[mst.it].includes(id))};
const pinK=sv=>Math.max(.85,Math.min(1.9,M.W/(sv.clientWidth||M.W)));
function mapSvg(){const u=U();return `<svg id="map" viewBox="0 0 ${M.W} ${M.H}" role="group" aria-label="${esc(u.mapH)}">${M.regions.map(r=>`<path class="rg" data-reg="${HC[r.id]}" d="${r.d}"><title>${esc(regName(HC[r.id]))}</title></path>`).join('')}<path class="lake" d="${M.lake}"/>${Object.values(M.routes).map(r=>`<polyline class="rt" points="${pts(r)}"/>`).join('')}<g id="itl"></g>
 ${[['Бишкек',-10,4,'end'],['Каракол',10,4,'start']].map(([n,dx,dy,a])=>{const [x,y]=M.cities[n];return `<g class="ct"><rect x="${x-3}" y="${y-3}" width="6" height="6"/><text x="${x+dx}" y="${y+dy}" text-anchor="${a}">${esc(u.cities[n])}</text></g>`}).join('')}
 ${ORDER.filter(id=>OFF[id]).map(id=>{const [a,b]=M.sites[id],[c,d]=OFF[id];return `<line class="ld" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/><circle class="ldot" cx="${a}" cy="${b}" r="2"/>`}).join('')}
 <g id="pins">${ORDER.map(id=>`<g class="pin" data-id="${id}" tabindex="0" role="button" aria-label="${NUM[id]}. ${esc(short(S(id).n))}"><circle class="hit" r="16"/><circle class="dot" r="9"/><text y="3.6">${NUM[id]}</text></g>`).join('')}</g><g id="plabel"></g></svg>`}
function drawMap(){const sv=$('#map');if(!sv)return;const k=pinK(sv);
 $$('.pin',sv).forEach(g=>{const id=g.dataset.id,[x,y]=mpos(id),on=id===mst.cur;g.setAttribute('transform',`translate(${x} ${y}) scale(${k.toFixed(2)})`);g.classList.toggle('on',on);g.classList.toggle('dim',!visible(id));g.setAttribute('aria-pressed',on)});
 const a=$(`.pin[data-id="${mst.cur}"]`,sv);if(a)a.parentNode.appendChild(a);
 const [x,y]=mpos(mst.cur),left=x>M.W*.62;$('#plabel').innerHTML=`<text class="plab" x="${x+(left?-1:1)*18*k}" y="${y+5*k}" text-anchor="${left?'end':'start'}" style="font-size:${(14*k).toFixed(1)}px">${esc(short(S(mst.cur).n))}</text>`;
 $$('.rg',sv).forEach(g=>{g.classList.toggle('on',mst.reg!=='all'&&g.dataset.reg===mst.reg);g.classList.toggle('off',mst.reg!=='all'&&g.dataset.reg!==mst.reg)});
 $('#itl').innerHTML=mst.it&&ITS[mst.it].length>1?`<polyline class="it" points="${pts(ITS[mst.it].map(mpos))}"/>`:'';
 $$('#mindex button').forEach(b=>{b.setAttribute('aria-current',b.dataset.id===mst.cur);b.classList.toggle('dim',!visible(b.dataset.id))});
 const c=$('#mcount');if(c)c.textContent=`${ORDER.filter(visible).length} / ${ORDER.length} ${X().shown}`}
function siteInfo(){const p=S(mst.cur),x=X();return `${fig(p.id,short(p.n),'','(max-width: 760px) 100vw, 400px')}<div class="mib"><p class="meta">${NUM[p.id]} / ${ORDER.length} · ${esc(regName(p.r))}${p.u?' · UNESCO':''}</p><h3>${esc(short(p.n))}</h3><p class="mut">${esc(p.d)}</p><p>${esc(p.t)}</p>
 <div class="acts"><a class="btn" href="${placeUrl(p.id)}">${esc(x.more)}${ico('arrow')}</a><span class="step"><button class="tb" data-step="-1" aria-label="${esc(x.prev)}">${ico('left')}</button><button class="tb" data-step="1" aria-label="${esc(x.next)}">${ico('arrow')}</button></span></div></div>`}
function selectSite(id){if(!C[id])return;mst.cur=id;const b=$('#minfo');if(b){b.classList.add('swap');setTimeout(()=>{b.innerHTML=siteInfo();b.classList.remove('swap')},RM?0:160)}drawMap();
 const sc=$('#mscroll');if(sc&&sc.scrollWidth>sc.clientWidth)sc.scrollTo({left:mpos(id)[0]*($('#map').clientWidth/M.W)-sc.clientWidth/2,behavior:RM?'auto':'smooth'});
 if(PAGE==='map')try{history.replaceState(null,'','#'+id)}catch(e){}}
function mapBlock(full){const u=U(),x=X();
 const filt=full?`<div class="mfil"><div class="chips" role="group" aria-label="${esc(x.era)}">${[['all',x.all],['anc',u.eraAnc],['mid',u.eraMid],['new',u.eraNew]].map(([v,l])=>`<button data-era="${v}" aria-pressed="${mst.era===v}">${esc(l)}</button>`).join('')}</div>
 <label class="sel"><span class="vh">${esc(x.region)}</span><select id="mreg"><option value="all">${esc(x.regAll)}</option>${RK.map(k=>`<option value="${k}"${mst.reg===k?' selected':''}>${esc(regName(k))}</option>`).join('')}</select></label>
 <label class="sel"><span class="vh">${esc(x.pages.routes)}</span><select id="mit"><option value="">${esc(x.pages.routes)}: ${esc(x.all)}</option>${Object.keys(ITS).map(k=>`<option value="${k}"${mst.it===k?' selected':''}>${esc(T().routes[k][0])}</option>`).join('')}</select></label><span id="mcount" class="mut"></span></div>`:'';
 return `${filt}<div class="mwrap"><div class="mbox"><div id="mscroll">${mapSvg()}</div><p class="mhint mut">${esc(u.mapSwipe||u.hint)}</p></div><div id="minfo" class="minfo" aria-live="polite">${siteInfo()}</div></div>
 ${full?`<div id="mindex" class="mindex">${ORDER.map(id=>`<button data-id="${id}"><b>${NUM[id]}</b>${esc(short(S(id).n))}</button>`).join('')}</div><p class="fs mut">${esc(u.mapCredit)}</p>`:''}`}
function armMap(){const sv=$('#map');if(!sv)return;drawMap();
 sv.addEventListener('click',e=>{const p=e.target.closest('.pin');if(p){selectSite(p.dataset.id);return}const r=e.target.closest('.rg');if(r&&PAGE==='map'){mst.reg=mst.reg===r.dataset.reg?'all':r.dataset.reg;$('#mreg').value=mst.reg;drawMap();const f=ORDER.find(visible);if(f&&!visible(mst.cur))selectSite(f)}});
 sv.addEventListener('keydown',e=>{const p=e.target.closest('.pin');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectSite(p.dataset.id)}});
 $('#minfo').addEventListener('click',e=>{const s=e.target.closest('[data-step]');if(!s)return;const v=ORDER.filter(visible),list=v.length?v:ORDER,i=list.indexOf(mst.cur);selectSite(list[(i+ +s.dataset.step+list.length)%list.length])});
 const mi=$('#mindex');if(mi)mi.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)selectSite(b.dataset.id)});
 $$('[data-era]').forEach(b=>b.addEventListener('click',()=>{mst.era=b.dataset.era;$$('[data-era]').forEach(z=>z.setAttribute('aria-pressed',z===b));drawMap();const f=ORDER.find(visible);if(f&&!visible(mst.cur))selectSite(f)}));
 const r=$('#mreg');if(r)r.addEventListener('change',()=>{mst.reg=r.value;drawMap();const f=ORDER.find(visible);if(f&&!visible(mst.cur))selectSite(f)});
 const it=$('#mit');if(it)it.addEventListener('change',()=>{mst.it=it.value||null;mst.era='all';mst.reg='all';$('#mreg').value='all';$$('[data-era]').forEach(z=>z.setAttribute('aria-pressed',z.dataset.era==='all'));drawMap();if(mst.it)selectSite(ITS[mst.it][0])});
 if(window.ResizeObserver)new ResizeObserver(()=>drawMap()).observe(sv)}

/* ---------- pages ---------- */
const P={};
P.home=()=>{const x=X(),u=U();
 return `<section class="hero" id="top"><div class="hbg">${pic('hero','', '100vw',true)}</div><div class="hsh"></div>
 <div class="w hin2"><h1>${esc(x.heroK)}</h1><p class="hk">${esc(x.heroT)}</p><a class="btn light" href="${href('/places/')}">${esc(x.heroB)}${ico('arrow')}</a></div><p class="hcap">${esc(u.heroCap)}</p></section>
 <section class="sec w rv">${head(x.dirH)}<div class="dirs">${x.dir.map(([p,t,d,im])=>`<a class="dir" href="${href(p)}">${fig(im,'','','(max-width: 760px) 50vw, 25vw')}<h3>${esc(t)}${ico('arrow')}</h3><p>${esc(d)}</p></a>`).join('')}</div></section>
 <section class="sec alt"><div class="w rv">${head(x.mapHomeH,x.mapHomeP,`<a class="lnk" href="${href('/map/')}">${esc(x.mapFull)}${ico('arrow')}</a>`)}${mapBlock(false)}</div></section>
 <section class="sec w rv">${head(x.popH,'',`<a class="lnk" href="${href('/places/')}">${esc(x.popAll)}${ico('arrow')}</a>`)}<div class="grid3">${['burana','sulaiman','tashrabat'].map(card).join('')}</div></section>
 <section class="w qband rv"><div><h2>${esc(x.quizBandH)}</h2><p>${esc(x.quizBandP)}</p></div><a class="btn light" href="${href('/quiz/')}">${esc(x.quizBandB)}${ico('arrow')}</a></section>`};
P.history=()=>{const u=U(),x=X(),tx=T();
 return `${pageHead(u.historyH,u.historyP7)}<section class="w eras">${tx.eras.map(([d,tt,t],i)=>{const ph=EPH[i],rel=REL[i]||[];
  return `${i===5?'':''}<article class="era rv" id="era-${i}"><p class="ed">${esc(d)}</p><div class="et"><h2>${esc(tt)}</h2><p>${esc(t)}</p>${rel.length?`<p class="tags">${rel.map(id=>`<a href="${placeUrl(id)}">${esc(short(S(id).n))}</a>`).join('')}</p>`:''}${i===5?`<figure class="kmap"><img src="/img/kaganat-${L}.svg" alt="${esc(X().kagAlt)}" loading="lazy" width="1000" height="640"><figcaption class="fs mut">${esc(X().kagCap)}</figcaption></figure>`:''}</div>${ph?fig(ph,ph==='hero'?u.heroCap:short(S(ph).n),'','(max-width: 760px) 100vw, 25vw'):'<div></div>'}</article>`}).join('')}</section>
 <section class="w nextw rv"><a class="next" href="${href('/modern/')}"><span class="mut">${esc(x.pages.modern)}</span><b>${esc(MODERN.ui[L][0])}</b>${ico('arrow')}</a><a class="next" href="${href('/people/')}"><span class="mut">${esc(x.pages.people)}</span><b>${esc(u.peopleH)}</b>${ico('arrow')}</a></section>`};
P.people=()=>{const u=U(),x=X(),Pp=T().people;
 const pItem=(i)=>{const [n,y,t]=Pp[i],ph=i===3?'kurmanjan_p':i===0?'jusup':null;return `<article class="person rv">${ph?`<figure class="ph">${pic(ph,n,'(max-width: 760px) 100vw, 30vw')}<figcaption>${esc(i===3?u.kmCap:md(u.recon))}</figcaption></figure>`:''}<p class="meta">${esc(y)}</p><h3>${esc(n)}</h3><p>${esc(t)}</p><a class="lnk" href="${wiki(n)}" target="_blank" rel="noopener">${esc(u.bio)}${ico('out')}</a></article>`};
 return `${pageHead(u.peopleH,u.peopleP)}<section class="w people">${pItem(3)}${pItem(0)}${[1,2,4,5].map(pItem).join('')}</section>
 <section class="sec alt" id="gallery"><div class="w">${head(PH[L][0],PH[L][1])}<div class="chips pfil" role="group">${Object.entries(PCAT[L]).map(([k,v])=>`<button data-pc="${k}" aria-pressed="${k==='all'}">${esc(v)} <span class="mut">${k==='all'?PERSONS.length:PERSONS.filter(p=>p.cat===k).length}</span></button>`).join('')}</div>
 <div class="states">${PERSONS.map(p=>`<article class="stm" id="p-${p.id}" data-cat="${p.cat}"><p class="meta">${esc(p.y)} · ${esc(PCAT[L][p.cat])}${p.reg?` · <a href="${regUrl(p.reg)}">${esc(OT(p.reg).n)}</a>`:''}</p><h3>${esc(p.n[LX()])}</h3><p>${esc(p.t[LX()])}</p><p class="fs mut">${esc(x.srcL)}: ${['ky','ru','en'].map((l2,i)=>`<a href="https://${l2}.wikipedia.org/w/index.php?search=${encodeURIComponent(p.n[i])}" target="_blank" rel="noopener">Wikipedia (${l2})</a>`).join(', ')}</p></article>`).join('')}</div></div></section>
 <section class="sec w">${head(x.fromReg,x.peopleP2)}<div class="rppl">${OK.filter(k=>OT(k).p.length).map(k=>`<div class="rv"><h3><a href="${regUrl(k)}">${esc(OT(k).n)}</a></h3><ul>${OT(k).p.map(([n,y,t])=>`<li><b>${esc(n)}</b> <span class="mut">${esc(y)}</span><p>${esc(t)}</p></li>`).join('')}</ul></div>`).join('')}</div></section>`};
P.geography=()=>{const x=X(),o=OU(),w=WU();
 return `${pageHead(x.pages.geography,x.geoP)}<section class="w"><div class="stats">${o.kr.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div><p class="fs mut">${esc(o.krNote)}</p></section>
 <section class="sec w rv">${head(o.oblH,'',`<a class="lnk" href="${href('/regions/')}">${esc(x.pages.regions)}${ico('arrow')}</a>`)}<div class="rgrid">${OK.map(k=>{const c=OB.C[k],t=OT(k);return `<a class="rcard" href="${regUrl(k)}">${regMap(k)}<b>${esc(t.n)}</b><span class="mut">${[c.area?num(c.area)+' '+o.km+'²':'',c.pop?num(c.pop,1)+' '+(L==='en'?'k':L==='ru'?'тыс.':'миң'):''].filter(Boolean).join(' · ')}</span></a>`}).join('')}</div></section>
 <section class="sec alt" id="water"><div class="w">${head(w.waterH,w.waterP)}<div class="stats">${w.wk.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
 <div class="tabs" role="tablist"><button role="tab" data-wt="r" aria-selected="true">${esc(w.tabR)}</button><button role="tab" data-wt="e" aria-selected="false">${esc(w.tabE)}</button></div>
 <div class="wwrap"><div><svg id="wmap" viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true"></svg><div id="wleg" class="wleg"></div><p class="fs mut">${esc(w.mapNote)}</p></div><div><div id="wfil" class="chips"></div><ul id="wlist" class="wlist"></ul></div></div></div></section>`};
P.regions=()=>{const x=X(),o=OU();return `${pageHead(o.oblH,o.oblP)}<section class="w"><div class="tabs scroll" id="rgtabs" role="tablist">${OK.map(k=>`<button role="tab" data-obl="${k}" aria-selected="${k===rst.k}">${esc(OT(k).n)}</button>`).join('')}</div><div id="rgbody" class="rgbody"></div><p class="fs mut">${esc(o.popNote)}</p></section>
 <section class="sec w"><div id="cmp" class="cmp"></div></section>`};
P.culture=()=>{const x=X(),u=U(),li=LX();
 return `${pageHead(x.pages.culture,x.cultureP)}<section class="w"><div class="notes">${u.notes.map(([a,b])=>`<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></section>
 <section class="sec w"><div class="cult">${[...D2.culture].sort((a,b)=>!!b.img-!!a.img).map(c=>`<article class="ci rv${c.img?' wp':''}" id="c-${c.id}">${c.img?fig(c.img,c.n[li],'','(max-width: 760px) 100vw, 40vw'):''}<div><p class="meta">UNESCO · ${esc(c.y)}</p><h2>${esc(c.n[li])}</h2><p>${esc(c.t[li])}</p></div></article>`).join('')}</div>
 <p class="fs"><a class="lnk" href="${D2.cultureSrc}" target="_blank" rel="noopener">${esc(x.ichSrc)}${ico('out')}</a></p></section>
 <section class="sec alt"><div class="w music"><div><h2>${esc(x.musicH)}</h2><p>${esc(x.musicP)}</p><p class="fs mut">${esc(u.tune)}</p></div><button class="btn" data-play aria-pressed="false"><svg class="i pi" viewBox="0 0 24 24" aria-hidden="true">${IC.play}</svg><span>${esc(x.play)}</span></button></div></section>
 <section class="sec w">${head(x.cultPlaces,'',`<a class="lnk" href="${href('/people/')}">${esc(x.pages.people)}${ico('arrow')}</a>`)}<div class="grid3">${['manas','sulaiman','museum'].map(card).join('')}</div></section>`};
const pst={era:'all',reg:'all',view:'grid',rot:0};
P.places=()=>{const x=X(),u=U(),UN=u.une;
 return `${pageHead(x.pages.places,x.placesP)}<section class="w"><div class="pbar"><div class="chips" role="group" aria-label="${esc(x.era)}">${[['all',x.all],['anc',u.eraAnc],['mid',u.eraMid],['new',u.eraNew]].map(([v,l])=>`<button data-pera="${v}" aria-pressed="${v==='all'}">${esc(l)}</button>`).join('')}</div>
 <label class="sel"><span class="vh">${esc(x.region)}</span><select id="preg"><option value="all">${esc(x.regAll)}</option>${RK.map(k=>`<option value="${k}">${esc(regName(k))}</option>`).join('')}</select></label>
 <div class="seg" role="group"><button data-view="grid" aria-pressed="true">${esc(x.grid)}</button><button data-view="ring" aria-pressed="false">${esc(x.ring)}</button></div></div>
 <div id="pgrid" class="grid3"></div><div id="pring" class="pring" hidden></div></section>
 <section class="sec alt" id="unesco"><div class="w">${head(x.unescoH,u.unescoP)}<div class="unesco">${UN.map(([a,b,c],i)=>{const id=['sulaiman','burana','akbeshim','nevaket',null][i];return `<${id?'a href="'+placeUrl(id)+'"':'div'} class="un">${id?fig(id,b,'','(max-width: 760px) 100vw, 20vw'):''}<p class="meta">${esc(md(a))}</p><h3>${esc(b)}</h3><p class="mut">${esc(c)}</p></${id?'a':'div'}>`}).join('')}</div><p class="fs mut">${esc(u.uneNote)}</p></div></section>`};
P.routes=()=>{const x=X(),u=U(),tx=T();
 return `${pageHead(u.routesH,u.routesP)}<section class="w routes">${Object.keys(ITS).map(k=>{const [n,d,t]=tx.routes[k],ids=ITS[k],m=D2.routeMeta[k],pp=[D2.start[m.from],...ids.map(id=>D2.ll[id])];let dist=0;for(let i=1;i<pp.length;i++)dist+=hav(pp[i-1],pp[i]);
  return `<article class="route rv" id="r-${k}">${fig(RCOV[k],n,'','(max-width: 760px) 100vw, 40vw')}<div class="rb"><p class="meta">${esc(d)} · ${ids.length} ${esc(objW(ids.length))}</p><h2>${esc(n)}</h2><p>${esc(t)}</p>
  ${rows([[x.dist,`~${num(Math.round(dist/10)*10)} ${esc(x.km)} <small class="mut">(${esc(x.distNote)})</small>`],[x.season,esc(x.seasons[m.season])],[x.diff,esc(x.diffs[m.diff])],[x.transport,esc(x.trs[m.tr])]])}
  <details><summary>${esc(x.routeStops)} (${ids.length})</summary><ol class="stops">${ids.map(id=>{const p=S(id);return `<li><a href="${placeUrl(id)}"><b>${esc(short(p.n))}</b><span class="mut">${esc(p.d)}. ${esc(p.loc)}</span></a></li>`}).join('')}</ol></details>
  <div class="acts"><a class="btn" href="${gmaps(pp)}" target="_blank" rel="noopener">${esc(x.openNav)}${ico('out')}</a><a class="lnk" href="${href('/map/')}" data-route="${k}">${esc(u.showMap)}${ico('arrow')}</a></div></div></article>`}).join('')}</section>
 <section class="sec alt"><div class="w">${head(u.tipsH)}<ul class="tips">${u.tips.map(([h,p])=>`<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul></div></section>`};
P.quiz=()=>{const u=U(),x=X();return `${pageHead(u.quizH,u.quizP)}<section class="w quiz"><div class="qtop"><div id="qprog" class="qprog"></div><span id="qs" class="mut"></span></div><div id="qbox" class="qbox" aria-live="polite"></div></section>
 <section class="sec alt"><div class="w chest">${head(x.chestH,x.chestP)}<div class="cwrap"><div class="c3" id="c3" aria-hidden="true"></div><div id="cfact" class="cfact"></div></div>
 <div class="acts"><button class="btn" id="copen">${esc(x.chestOpen)}</button><button class="lnk" id="cnext" hidden>${esc(x.chestNext)}${ico('arrow')}</button></div></div></section>`};
P.map=()=>{const u=U(),x=X();return `${pageHead(x.pages.map,u.mapP7)}<section class="w mapw">${mapBlock(true)}</section>`};

/* ---------- regions ---------- */
const rst={k:'chuy'};
function regMap(k){const c=OB.C[k];return `<svg class="rmap" viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true">${M.regions.map(r=>`<path d="${r.d}" class="${HC[r.id]===c.map?'on':''}"/>`).join('')}<path class="lk" d="${M.lake}"/></svg>`}
const chipsI=(a,ty)=>a&&a.length?`<ul class="tagl">${a.map((v,i)=>`<li><button data-it="${ty}:${i}">${esc(v)}</button></li>`).join('')}</ul>`:'';
function regBody(){const k=rst.k,c=OB.C[k],t=OT(k),u=OU(),x=X();
 const st=[[u.area,c.area?num(c.area):null],[u.popL,c.pop?num(c.pop,1):(k==='oshc'?u.oshPop:null)],[u.distL,c.dist],[u.vilL,c.vil?num(c.vil):null]].filter(v=>v[1]!=null);
 const blk=(h,b)=>b?`<div class="rgb"><h3>${esc(h)}</h3>${b}</div>`:'';
 const RPH={batken:'kanigut',jalal:'arstanbap',issyk:'cholpon',naryn:'tashrabat',osh:'uzgen',talas:'manas',chuy:'burana',bishkek:'museum',oshc:'sulaiman'};
 return `<div class="rgtop">${fig(RPH[k],short(S(RPH[k]).n),'','(max-width: 760px) 100vw, 50vw')}<div><h2>${esc(t.n)}</h2>${rows([[u.center,esc(t.c)],[u.founded,esc(t.f)]])}<div class="stats sm">${st.map(([a,b])=>`<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join('')}</div><a class="lnk" href="${regUrl(k)}">${esc(x.regOpen)}${ico('arrow')}</a></div></div>
 <p class="rgh">${esc(t.h)}</p>
 <div class="rggrid">${blk(u.districts+(t.d.length?` (${t.d.length})`:''),chipsI(t.d,'d'))}${blk(u.cities,chipsI(t.ct,'ct'))}${blk(u.rivers,chipsI(t.r,'r'))}${blk(u.lakes,chipsI(t.l,'l'))}${blk(u.hes,chipsI(t.e,'e'))}${blk(u.sitesL,c.sites.length?`<ul class="tagl">${c.sites.map(id=>`<li><a href="${placeUrl(id)}">${esc(short(S(id).n))}</a></li>`).join('')}</ul>`:'')}</div>
 ${t.p.length?`<div class="rgb"><h3>${esc(u.people)}</h3><div class="rgp">${t.p.map(([n,y,v],i)=>`<button data-it="p:${i}"><span class="meta">${esc(y)}</span><b>${esc(n)}</b><span>${esc(v)}</span></button>`).join('')}</div></div>`:''}`}
function itemCard(k,ty,i){const u=OU(),t=OT(k),I=OB.INFO,r=[];let name,kind,text='',q;const row=(a,b)=>{if(b!=null&&b!=='')r.push([a,esc(b)])};
 if(ty==='d'){name=t.d[i];kind=u.tD;const d=(I.D[k]||[])[i];if(d){const [seat,area,pop]=d;row(u.seat,seat?(L==='en'?I.SEAT[seat]||seat:seat):null);row(u.areaK,area?num(area)+' '+u.km+'²':null);row(u.popY,pop?`${num(pop)} ${u.ppl} (2009, ${u.cen})`:null)}
  q=k==='bishkek'?`${name} ${L==='en'?'District, Bishkek':L==='ru'?'район Бишкек':'району Бишкек'}`:`${name} ${L==='en'?'District':L==='ru'?'район':'району'}`}
 else if(ty==='ct'){name=t.ct[i];kind=u.tC;const d=(I.CT[k]||[])[i];if(d){row(u.popY,`${num(d[0])} ${u.ppl} (${d[1]})`);row(u.city,d[2])}q=short(name)}
 else if(ty==='r'){name=t.r[i];kind=u.tR;const d=(I.R[k]||[])[i];if(d){row(u.lenT,d[0]?num(d[0])+' '+u.km:null);row(u.lenK,d[1]?num(d[1])+' '+u.km:null);row(u.into,I.INTO[d[2]][LX()])}q=short(name)+(L==='en'?' river':L==='ru'?' река':' дарыясы')}
 else if(ty==='l'){name=t.l[i];kind=u.tL;text=((I.L[L]||{})[k]||[])[i]||'';q=name}
 else if(ty==='e'){name=t.e[i];kind=u.tE;const d=(I.E[k]||[])[i];if(d){row(u.cap,d[0]!=null?num(d[0],d[0]%1?1:0)+' '+u.mw:null);row(u.built,d[1]||u.plan);row(u.river,d[2]?(L==='en'?I.RIVEN[d[2]]||d[2]:d[2]):null)}q=short(name)}
 else if(ty==='p'){const [n,y,v]=t.p[i];name=n;kind=u.tP;row(u.bioK,y);text=v;q=n}
 row(u.inOb,t.n);
 return `<p class="meta">${esc(kind)}</p><h2>${esc(name)}</h2>${regMap(k)}${text?`<p class="lead">${esc(text)}</p>`:''}${rows(r)}${r.length<2&&!text?`<p class="mut">${esc(u.noData)}</p>`:''}<a class="btn" href="${wiki(q)}" target="_blank" rel="noopener">${esc(u.more)}${ico('out')}</a>`}
function renderCompare(){const box=$('#cmp');if(!box)return;const x=X(),u=OU(),K=RK.filter(k=>k!=='bishkek');let cmp=store.get('cmp',['chuy','osh']);
 const opt=v=>K.map(k=>`<option value="${k}"${k===v?' selected':''}>${esc(OT(k).n)}</option>`).join('');const A=OB.C[cmp[0]],B=OB.C[cmp[1]];
 box.innerHTML=`<h2>${esc(x.compare)}</h2><div class="cmpsel"><label class="sel"><span class="vh">1</span><select data-c="0">${opt(cmp[0])}</select></label><span class="mut">${esc(x.vs)}</span><label class="sel"><span class="vh">2</span><select data-c="1">${opt(cmp[1])}</select></label></div>
 ${[[u.area,'area',0],[u.popL,'pop',1],[u.distL,'dist',0],[u.vilL,'vil',0]].map(([lab,f,d])=>{const a=A[f]||0,b=B[f]||0,m=Math.max(a,b)||1;return `<div class="cmpr"><span class="mut">${esc(lab)}</span><div class="bar"><i style="width:${(a/m*100).toFixed(1)}%"></i><b>${num(a,d)}</b></div><div class="bar b2"><i style="width:${(b/m*100).toFixed(1)}%"></i><b>${num(b,d)}</b></div></div>`}).join('')}<p class="fs mut">${esc(x.src)}: ${esc(u.popNote)}</p>`;
 $$('select[data-c]',box).forEach(s=>s.onchange=()=>{cmp[+s.dataset.c]=s.value;store.set('cmp',cmp);renderCompare()})}
function armRegions(){const h=location.hash.slice(1);if(OB.C[h])rst.k=h;$$('#rgtabs [data-obl]').forEach(b=>b.setAttribute('aria-selected',b.dataset.obl===rst.k));$('#rgbody').innerHTML=regBody();renderCompare();
 $('#rgtabs').addEventListener('click',e=>{const b=e.target.closest('[data-obl]');if(!b)return;rst.k=b.dataset.obl;$$('#rgtabs [data-obl]').forEach(z=>z.setAttribute('aria-selected',z===b));const body=$('#rgbody');body.classList.add('swap');setTimeout(()=>{body.innerHTML=regBody();body.classList.remove('swap')},RM?0:150);try{history.replaceState(null,'','#'+rst.k)}catch(err){}});
 $('#rgbody').addEventListener('click',e=>{const it=e.target.closest('[data-it]');if(it){const [ty,i]=it.dataset.it.split(':');openDr(itemCard(rst.k,ty,+i))}})}

/* ---------- water ---------- */
const wst={tab:'r',f:'all',hl:null};
const RV=id=>WA.R.find(r=>r.id===id),HP=id=>WA.E.find(e=>e.id===id);
const STL=s=>({op:WU().stOp,con:WU().stCon,plan:WU().stPlan})[s];
const intoTxt=k=>{const a=(OB.INFO.INTO[k]||WA.INTO2[k]);return a?a[LX()]:''};
const oblShort=k=>OT(k).n.replace(/ (облусу|область|Region)$/,'').replace(/^Город /,'г. ');
function wBase(sel){return `${M.regions.map(r=>`<path class="wrg" d="${r.d}"/>`).join('')}<path class="wlk" d="${M.lake}"/>`+WA.R.map(r=>`<path class="wrv${sel&&sel.r===r.id?' on':''}" data-r="${r.id}" d="${WA.geo.rp[r.id]}"/>`).join('')}
function wPins(sel,all){return WA.E.map(e=>{const [x,y]=WA.geo.ep[e.id],k=Math.max(5,Math.min(13,Math.sqrt(e.mw)*.55+4));return (all||sel&&sel.e===e.id)?`<g class="wpin ${e.st}${sel&&sel.e===e.id?' on':''}${wst.tab==='e'&&wst.f!=='all'&&e.st!==wst.f?' dim':''}" data-e="${e.id}" transform="translate(${x} ${y})"><rect x="${-k/2}" y="${-k/2}" width="${k}" height="${k}" transform="rotate(45)"/></g>`:''}).join('')}
function drawW(){const sv=$('#wmap');sv.innerHTML=wBase(wst.hl&&wst.hl.r?{r:wst.hl.r}:null)+`<g>${wPins(wst.hl,true)}</g>`;sv.classList.toggle('etab',wst.tab==='e')}
function renderWater(){const w=WU(),l=LX(),o=OU();
 $$('[data-wt]').forEach(b=>b.setAttribute('aria-selected',b.dataset.wt===wst.tab));
 $('#wfil').innerHTML=wst.tab==='e'?[['all',w.all],['op',w.stOp],['con',w.stCon],['plan',w.stPlan]].map(([k,t])=>`<button data-wf="${k}" aria-pressed="${wst.f===k}">${esc(t)} <span class="mut">${k==='all'?WA.E.length:WA.E.filter(e=>e.st===k).length}</span></button>`).join(''):'';
 $('#wlist').innerHTML=(wst.tab==='r'?[...WA.R].sort((a,b)=>(b.len||0)-(a.len||0)).map(r=>`<li><button data-wr="${r.id}"><b>${esc(r.n[l])}</b><span>${r.len?num(r.len)+' '+o.km:'—'}</span><small class="mut">${esc(r.obl.map(oblShort).join(', '))}</small></button></li>`)
  :WA.E.filter(e=>wst.f==='all'||e.st===wst.f).sort((a,b)=>b.mw-a.mw).map(e=>`<li><button data-we="${e.id}"><b>${esc(e.n[l])}</b><span>${num(e.mw,e.mw%1?1:0)} ${esc(o.mw)}</span><small class="mut"><i class="sd ${e.st}"></i>${esc(STL(e.st))}${e.y?', '+esc(e.y):''}</small></button></li>`)).join('');
 $('#wleg').innerHTML=wst.tab==='e'?['op','con','plan'].map(k=>`<span><i class="sd ${k}"></i>${esc(STL(k))}</span>`).join(''):'';drawW()}
const wMini=sel=>`<svg class="rmap" viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true">${wBase(sel)}${wPins(sel,!!sel.r)}</svg>`;
function riverCard(id){const r=RV(id),w=WU(),l=LX(),o=OU(),rw=[];const row=(a,b)=>{if(b!=null&&b!=='')rw.push([a,esc(b)])};
 row(w.len,r.len?num(r.len)+' '+o.km:null);row(w.lenKG,r.kg?num(r.kg)+' '+o.km:null);row(w.basin,r.bas?num(r.bas)+' '+o.km+'²':null);row(w.source,r.src[l]);row(w.mouth,intoTxt(r.into));row(w.flows,r.obl.map(k=>OT(k).n).join(', '));
 const hs=WA.E.filter(e=>e.river===id);
 return `<p class="meta">${esc(w.river)}</p><h2>${esc(r.n[l])}</h2>${wMini({r:id})}<p class="lead">${esc(r.t[l])}</p>${rows(rw)}${hs.length?`<h3>${esc(w.onRiver)}</h3><ul class="tagl">${hs.map(e=>`<li><button data-we="${e.id}">${esc(e.n[l])}, ${num(e.mw,e.mw%1?1:0)} ${esc(o.mw)}</button></li>`).join('')}</ul>`:''}<a class="btn" href="${wiki(short(r.n[l])+(L==='en'?' river':L==='ru'?' река':' дарыясы'))}" target="_blank" rel="noopener">${esc(o.more)}${ico('out')}</a>`}
function hpCard(id){const e=HP(id),w=WU(),l=LX(),o=OU(),rw=[];const row=(a,b)=>{if(b!=null&&b!=='')rw.push([a,esc(b)])};
 row(w.status,STL(e.st));row(w.cap,num(e.mw,e.mw%1?1:0)+' '+o.mw);row(w.cap2,e.mw2?num(e.mw2)+' '+o.mw:null);row(w.gen,e.gw?nrange(e.gw)+' '+w.bn:null);row(w.years,e.y);row(w.dam,e.h?num(e.h)+' '+w.mU:null);row(w.res,e.res?num(e.res,e.res%1?1:0)+' '+o.km+'³':null);row(w.where,OT(e.obl).n);
 if(e.river)rw.push([w.river,`<button class="lnk" data-wr="${e.river}">${esc(RV(e.river).n[l])}</button>`]);
 return `<p class="meta">${esc(o.tE)}</p><h2>${esc(e.n[l])}</h2>${wMini({e:id})}<p class="lead">${esc(e.t[l])}</p>${rows(rw)}<a class="btn" href="${wiki(e.n[l])}" target="_blank" rel="noopener">${esc(o.more)}${ico('out')}</a>`}
function armWater(){renderWater();
 $('#water .tabs').addEventListener('click',e=>{const b=e.target.closest('[data-wt]');if(!b)return;wst.tab=b.dataset.wt;wst.f='all';wst.hl=null;renderWater()});
 $('#wfil').addEventListener('click',e=>{const b=e.target.closest('[data-wf]');if(b){wst.f=b.dataset.wf;renderWater()}});
 const hov=e=>{const r=e.target.closest('[data-wr],[data-r]'),h=e.target.closest('[data-we],[data-e]');const n=r?{r:r.dataset.wr||r.dataset.r}:h?{e:h.dataset.we||h.dataset.e}:null;if(n&&JSON.stringify(n)!==JSON.stringify(wst.hl)){wst.hl=n;drawW()}};
 ['mouseover','focusin'].forEach(ev=>$('#wlist').addEventListener(ev,hov));$('#wmap').addEventListener('mouseover',hov);
 const h=location.hash.slice(1);if(/^r-/.test(h)&&RV(h.slice(2)))setTimeout(()=>openDr(riverCard(h.slice(2))),200);if(/^e-/.test(h)&&HP(h.slice(2)))setTimeout(()=>openDr(hpCard(h.slice(2))),200)}
document.addEventListener('click',e=>{const r=e.target.closest('[data-wr]'),h=e.target.closest('[data-we]'),m=e.target.closest('#wmap [data-r], #wmap [data-e]');
 if(m){openDr(m.dataset.r?riverCard(m.dataset.r):hpCard(m.dataset.e));return}
 if(r){const html=riverCard(r.dataset.wr);if($('#dr.open'))$('#drc').innerHTML=html;else openDr(html)}else if(h){const html=hpCard(h.dataset.we);if($('#dr.open'))$('#drc').innerHTML=html;else openDr(html)}});

/* ---------- places: grid and ring ---------- */
const pvis=id=>(pst.era==='all'||C[id].era===pst.era)&&(pst.reg==='all'||C[id].r===pst.reg);
function renderPlaces(){const ids=ORDER.filter(pvis);$('#pgrid').innerHTML=ids.map(card).join('');if(pst.view==='ring')renderRing()}
function renderRing(){const ids=ORDER.filter(pvis),n=ids.length,x=X(),box=$('#pring');if(!n){box.innerHTML='';return}
 const step=360/n,w=innerWidth<760?150:200,R=Math.round(w/2/Math.tan(Math.PI/Math.max(n,3)))+20;pst.rot=((pst.rot%n)+n)%n;const cur=ids[Math.round(pst.rot)%n];
 box.innerHTML=`<div class="rstage" style="--w:${w}px"><div class="rspin" id="rspin" style="transform:translateZ(${-R}px) rotateY(${-pst.rot*step}deg)">${ids.map((id,i)=>`<a class="rc" href="${placeUrl(id)}" style="transform:rotateY(${i*step}deg) translateZ(${R}px)" tabindex="-1">${pic(id,'','200px')}<span>${esc(short(S(id).n))}</span></a>`).join('')}</div></div>
 <div class="rnav"><button class="tb" data-rot="-1" aria-label="${esc(x.prev)}">${ico('left')}</button><div class="rcur"><p class="meta">${esc(regName(C[cur].r))} · ${esc(S(cur).d)}</p><h3><a href="${placeUrl(cur)}">${esc(short(S(cur).n))}</a></h3></div><button class="tb" data-rot="1" aria-label="${esc(x.next)}">${ico('arrow')}</button></div><p class="fs mut">${esc(x.ringHint)}</p>`}
function armPlaces(){renderPlaces();
 $$('[data-pera]').forEach(b=>b.addEventListener('click',()=>{pst.era=b.dataset.pera;$$('[data-pera]').forEach(z=>z.setAttribute('aria-pressed',z===b));pst.rot=0;renderPlaces()}));
 $('#preg').addEventListener('change',e=>{pst.reg=e.target.value;pst.rot=0;renderPlaces()});
 $$('[data-view]').forEach(b=>b.addEventListener('click',()=>{pst.view=b.dataset.view;$$('[data-view]').forEach(z=>z.setAttribute('aria-pressed',z===b));$('#pgrid').hidden=pst.view!=='grid';$('#pring').hidden=pst.view!=='ring';if(pst.view==='ring')renderRing()}));
 const ring=$('#pring');ring.addEventListener('click',e=>{const b=e.target.closest('[data-rot]');if(b){pst.rot+= +b.dataset.rot;renderRing()}});
 let dx=null;ring.addEventListener('pointerdown',e=>{if(e.target.closest('.rstage'))dx=e.clientX});ring.addEventListener('pointerup',e=>{if(dx==null)return;const d=e.clientX-dx;dx=null;if(Math.abs(d)>30){pst.rot+=d<0?1:-1;renderRing()}});
 if(location.search.includes('view=ring')||location.hash==='#ring')$('[data-view="ring"]').click()}

/* ---------- quiz ---------- */
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function newRound(){const h=shuf(T().quiz.map((_,i)=>i)).slice(0,6).map(i=>({k:'h',i,o:shuf([0,1,2,3])}));const g=shuf(ORDER.filter(id=>RK.includes(C[id].r))).slice(0,4).map(id=>{const r=C[id].r;return {k:'g',id,rs:[r,...shuf(RK.filter(x=>x!==r)).slice(0,3)],o:shuf([0,1,2,3])}});return {set:shuf([...h,...g]),i:0,ans:[],picked:null}}
function qAt(d){if(d.k==='h'){const [qt,opts,ci,ex,site]=T().quiz[d.i];return {qt,opts,ci,ex,site}}const u=U(),p=S(d.id),n=short(p.n);return {qt:u.qReg.replace('{n}',n),opts:d.rs.map(regName),ci:0,ex:u.qRegEx.replace('{n}',n).replace('{loc}',p.loc),site:d.id}}
let QZ=null;
function renderQuiz(){const u=U(),q=QZ,n=q.set.length,box=$('#qbox'),sc=q.ans.filter(Boolean).length;
 $('#qprog').innerHTML=q.set.map((_,i)=>`<i class="${q.ans[i]===true?'ok':q.ans[i]===false?'no':''}${i===q.i&&q.i<n?' cur':''}"></i>`).join('');$('#qs').textContent=`${u.correct}: ${sc} / ${n}`;
 if(q.i>=n){const lvl=sc<=3?0:sc<=6?1:sc<=8?2:3;box.innerHTML=`<p class="qn">${sc} / ${n}</p><p class="qq">${esc(u.quizRes[lvl])}</p><div class="acts"><button class="btn" id="qre">${esc(u.again)}</button><button class="lnk" id="qshare">${esc(u.share)}${ico('out')}</button></div>`;return}
 const d=q.set[q.i],{qt,opts,ci,ex,site}=qAt(d),done=q.picked!==null;
 box.innerHTML=`<p class="qn mut">${q.i+1} / ${n}</p><p class="qq">${esc(qt)}</p><div class="opts">${d.o.map((o,k)=>{let c='';if(done){if(o===ci)c=' ok';else if(o===q.picked)c=' no'}return `<button class="opt${c}" data-o="${o}"${done?' disabled':''}><b>${'ABCD'[k]}</b><span>${esc(opts[o])}</span></button>`}).join('')}</div>
 ${done?`<div class="fb ${q.picked===ci?'ok':'no'}"><strong>${esc(q.picked===ci?u.right:u.wrong)}</strong> ${esc(ex)}</div><div class="acts"><button class="btn" id="qnext">${esc(q.i+1<n?u.nextQ:u.result)}${ico('arrow')}</button>${site?`<a class="lnk" href="${placeUrl(site)}">${esc(short(S(site).n))}${ico('arrow')}</a>`:''}</div>`:''}`}
function armQuiz(){QZ=newRound();renderQuiz();
 $('#qbox').addEventListener('click',e=>{const q=QZ,o=e.target.closest('.opt');
  if(o&&q.picked===null){q.picked=+o.dataset.o;q.ans[q.i]=q.picked===qAt(q.set[q.i]).ci;renderQuiz();return}
  if(e.target.closest('#qnext')){q.i++;q.picked=null;renderQuiz();const f=$('#qbox .opt')||$('#qre');if(f)f.focus({preventScroll:true});if($('#qbox').getBoundingClientRect().top<70)$('.quiz').scrollIntoView({block:'start'});return}
  if(e.target.closest('#qre')){QZ=newRound();renderQuiz();return}
  if(e.target.closest('#qshare')){const sc=q.ans.filter(Boolean).length,u=U(),txt=u.shareTxt.replace('{s}',sc).replace('{n}',q.set.length),url=location.href.split('#')[0];if(navigator.share)navigator.share({title:document.title,text:txt,url}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt+' '+url).then(()=>{$('#qshare').textContent=u.copied}).catch(()=>{})}});
 let fi=Math.floor(Math.random()*ORDER.length),opened=false;const ids=()=>ORDER.filter(id=>S(id).f&&S(id).f.length);
 const fill=()=>{const a=ids(),id=a[fi%a.length],p=S(id),f=p.f[Math.floor(Math.random()*p.f.length)];$('#cfact').innerHTML=`<p class="meta">${esc(regName(p.r))} · ${esc(p.d)}</p><h3>${esc(short(p.n))}</h3><p>${esc(f)}</p><a class="lnk" href="${placeUrl(id)}">${esc(X().more)}${ico('arrow')}</a>`};
 let C3=null;const c3=$('#c3');import('/js/chest3d.js').then(m=>{C3=m.mount(c3);if(opened)C3.open()}).catch(()=>c3.classList.add('nogl'));
 c3.addEventListener('click',()=>{if(!opened&&!c3.classList.contains('drag'))$('#copen').click()});
 $('#copen').addEventListener('click',()=>{if(opened)return;opened=true;fill();if(C3)C3.open();$('#cfact').classList.add('in');$('#copen').hidden=true;$('#cnext').hidden=false});
 $('#cnext').addEventListener('click',()=>{fi+=1+Math.floor(Math.random()*4);const c=$('#cfact');c.classList.remove('in');setTimeout(()=>{fill();c.classList.add('in')},RM?0:200)})}

/* ================= new sections ================= */
const toast=m=>{let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const YR=y=>y<0?`${num(-y)} ${X().bce}`:String(y);

/* ---------- 3D tours ---------- */
let TOUR=null;
P.tours=()=>{const x=X();return `${pageHead(x.pages.tours,x.toursP)}<section class="w tours">
 <div class="tabs" role="tablist" id="ttabs">${D3.models.map((m,i)=>`<button role="tab" data-model="${m.id}" aria-selected="${i===0}">${esc(short(S(m.site).n))}</button>`).join('')}</div>
 <div class="twrap"><div class="tview" id="tview"><div class="tctl"><button class="tb" data-tz="1" aria-label="${esc(x.zoomIn)}"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><button class="tb" data-tz="-1" aria-label="${esc(x.zoomOut)}"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><button class="tb" data-treset aria-label="${esc(x.reset)}"><svg class="i" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg></button></div><p class="tbadge">${esc(x.model)}</p></div>
 <div class="tinfo" id="tinfo"></div></div><section class="sec"><div class="grid3">${D3.models.map(m=>card(m.site)).join('')}</div></section></section>`};
function tInfo(id){const m=D3.models.find(z=>z.id===id),p=S(m.site),x=X();return `<p class="meta">${esc(regName(p.r))} · ${esc(p.d)}</p><h2>${esc(short(p.n))}</h2><p>${esc(p.t)}</p>${rows([[x.size,esc(m.h[LX()])]])}
 <div class="chips tviews">${x.views.map((v,i)=>`<button data-tv="${i}">${esc(v)}</button>`).join('')}<button data-tauto aria-pressed="true">${esc(x.auto)}</button></div><div class="acts"><a class="btn" href="${placeUrl(m.site)}">${esc(x.openPlace)}${ico('arrow')}</a></div>`}
function armTours(){const v=$('#tview');let cur=(location.hash.slice(1)&&D3.models.find(m=>m.id===location.hash.slice(1)))?location.hash.slice(1):D3.models[0].id;
 const show=id=>{cur=id;$$('#ttabs [data-model]').forEach(b=>b.setAttribute('aria-selected',b.dataset.model===id));$('#tinfo').innerHTML=tInfo(id);if(TOUR)TOUR.load(id);try{history.replaceState(null,'','#'+id)}catch(e){}};
 import('/js/models3d.js').then(m=>{TOUR=m.viewer(v);show(cur)}).catch(()=>{v.classList.add('nogl')});show(cur);
 $('#ttabs').addEventListener('click',e=>{const b=e.target.closest('[data-model]');if(b)show(b.dataset.model)});
 v.addEventListener('click',e=>{const z=e.target.closest('[data-tz]');if(z&&TOUR)TOUR.zoom(+z.dataset.tz);if(e.target.closest('[data-treset]')&&TOUR)TOUR.reset()});
 $('#tinfo').addEventListener('click',e=>{const b=e.target.closest('[data-tv]');if(b&&TOUR)TOUR.view(+b.dataset.tv);const a=e.target.closest('[data-tauto]');if(a&&TOUR){const on=a.getAttribute('aria-pressed')!=='true';a.setAttribute('aria-pressed',on);TOUR.auto(on)}})}

/* ---------- voice of history ---------- */
const VS={q:[],i:-1,rate:1,cur:null};
const sayText=id=>{const p=S(id);return [short(p.n)+'.',p.d+'.',p.loc+'.',p.h,...(p.f||[])].join(' ')};
const pickVoice=()=>{if(!('speechSynthesis' in window))return [null,null];const vs=speechSynthesis.getVoices(),pref=L==='ky'?['ky','ru']:[L];for(const c of pref){const v=vs.find(z=>z.lang&&z.lang.toLowerCase().startsWith(c));if(v)return [v,c]}return [null,null]};
P.voice=()=>{const x=X();return `${pageHead(x.pages.voice,x.voiceP)}<section class="w voice"><div class="vbar"><button class="btn" id="vall">${ico('snd')}<span>${esc(x.playAll)}</span></button>
 <div class="seg" role="group" aria-label="${esc(x.speed)}">${[.8,1,1.2].map(r=>`<button data-rate="${r}" aria-pressed="${r===1}">${r}×</button>`).join('')}</div><p id="vnote" class="mut fs"></p></div>
 <ol class="vlist">${ORDER.map(id=>{const p=S(id),w=sayText(id).split(/\s+/).length;return `<li id="v-${id}">${pic(id,'','120px')}<div><p class="meta">${esc(regName(p.r))} · ${esc(p.d)}</p><h3>${esc(short(p.n))}</h3><p class="mut">~${Math.max(1,Math.round(w/140))} ${esc(x.min)}</p></div><button class="tb vplay" data-say="${id}" aria-label="${esc(U().listen||x.playAll)}: ${esc(short(p.n))}"><svg class="i" viewBox="0 0 24 24">${IC.play}</svg></button></li>`}).join('')}</ol></section>`};
function vStop(){if('speechSynthesis' in window)speechSynthesis.cancel();VS.q=[];VS.i=-1;vMark(null)}
function vMark(id){VS.cur=id;$$('.vlist li').forEach(li=>{const on=li.id==='v-'+id;li.classList.toggle('on',on);const b=$('.vplay',li);if(b)b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${on?IC.pause:IC.play}</svg>`});const a=$('#vall span');if(a)a.textContent=id?X().stopAll:X().playAll}
function vPlay(list){const x=X();if(!('speechSynthesis' in window)){toast(x.noTTS);return}const [v,c]=pickVoice();if(!v){toast(x.noTTS);return}if(L==='ky'&&c!=='ky')$('#vnote').textContent=x.kyNote;
 speechSynthesis.cancel();VS.q=list;VS.i=0;const next=()=>{if(VS.i<0||VS.i>=VS.q.length){vMark(null);return}const id=VS.q[VS.i];vMark(id);const el=$('#v-'+id);if(el)el.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});
  const u=new SpeechSynthesisUtterance(sayText(id));u.voice=v;u.lang=v.lang;u.rate=VS.rate;u.onend=()=>{if(VS.q[VS.i]===id){VS.i++;next()}};u.onerror=()=>{};speechSynthesis.speak(u)};next()}
function armVoice(){if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}
 $('#main').addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){const id=b.dataset.say;if(VS.cur===id)vStop();else vPlay([id]);return}
  if(e.target.closest('#vall')){if(VS.cur)vStop();else vPlay([...ORDER]);return}
  const r=e.target.closest('[data-rate]');if(r){VS.rate=+r.dataset.rate;$$('[data-rate]').forEach(z=>z.setAttribute('aria-pressed',z===r))}});
 addEventListener('pagehide',vStop)}

/* ---------- guess the place ---------- */
const GS={set:[],i:0,h:0,score:0,picked:null,opts:[]};
P.guess=()=>{const x=X();return `${pageHead(x.pages.guess,x.guessP)}<section class="w guess"><div class="qtop"><div id="gprog" class="qprog"></div><span id="gs" class="mut"></span></div><div id="gbox" aria-live="polite"></div></section>`};
function gNew(){GS.set=shuf(ORDER.filter(id=>IMG[id])).slice(0,8);GS.i=0;GS.h=0;GS.score=0;GS.picked=null;gOpts()}
function gOpts(){const id=GS.set[GS.i];if(!id)return;GS.opts=shuf([id,...shuf(ORDER.filter(z=>z!==id)).slice(0,3)])}
function gRender(){const x=X(),n=GS.set.length,box=$('#gbox');
 $('#gprog').innerHTML=GS.set.map((_,i)=>`<i class="${i<GS.i?'ok':''}${i===GS.i?' cur':''}"></i>`).join('');$('#gs').textContent=`${x.total}: ${GS.score}`;
 if(GS.i>=n){const best=Math.max(store.get('gbest',0),GS.score);store.set('gbest',best);box.innerHTML=`<div class="gend"><p class="qn mut">${esc(x.guessEnd)}</p><p class="gscore">${GS.score} <span>/ ${n*100} ${esc(x.pts)}</span></p><p class="mut">${esc(x.best)}: ${best}</p><div class="acts"><button class="btn" id="gre">${esc(x.guessAgain)}</button></div></div>`;return}
 const id=GS.set[GS.i],p=S(id),done=GS.picked!==null,hv=[esc(p.era==='anc'?U().eraAnc:p.era==='mid'?U().eraMid:U().eraNew)+' · '+esc(p.d),esc(regName(p.r)),esc((p.f||[])[0]||p.t)];
 box.innerHTML=`<div class="gwrap"><figure class="gph" style="--blur:${done?0:Math.max(0,14-GS.h*5)}px">${pic(id,'','(max-width: 760px) 100vw, 60vw')}</figure><div class="gside"><p class="qn mut">${esc(x.round)} ${GS.i+1} / ${n} · ${100-GS.h*25} ${esc(x.pts)}</p>
 <ul class="ghints">${x.hints.map((h,i)=>`<li class="${i<GS.h||done?'on':''}"><span class="mut">${esc(h)}</span>${i<GS.h||done?`<b>${hv[i]}</b>`:''}</li>`).join('')}</ul>
 ${!done&&GS.h<3?`<button class="lnk" id="ghint">${esc(x.hint)} (−25)</button>`:''}
 <div class="opts">${GS.opts.map((o,k)=>{let c='';if(done){if(o===id)c=' ok';else if(o===GS.picked)c=' no'}return `<button class="opt${c}" data-g="${o}"${done?' disabled':''}><b>${'ABCD'[k]}</b><span>${esc(short(S(o).n))}</span></button>`}).join('')}</div>
 ${done?`<div class="fb ${GS.picked===id?'ok':'no'}"><strong>${esc(GS.picked===id?x.guessRight:x.guessWrong)}</strong> ${GS.picked===id?'':esc(short(p.n))+'. '}${esc(p.t)}</div><div class="acts"><button class="btn" id="gnext">${esc(x.guessNext)}${ico('arrow')}</button><a class="lnk" href="${placeUrl(id)}">${esc(x.openPlace)}${ico('arrow')}</a></div>`:''}</div></div>`}
function armGuess(){gNew();gRender();$('#gbox').addEventListener('click',e=>{const id=GS.set[GS.i];
 if(e.target.closest('#ghint')){GS.h=Math.min(3,GS.h+1);gRender();return}
 const o=e.target.closest('[data-g]');if(o&&GS.picked===null){GS.picked=o.dataset.g;if(GS.picked===id)GS.score+=100-GS.h*25;gRender();return}
 if(e.target.closest('#gnext')){GS.i++;GS.h=0;GS.picked=null;gOpts();gRender();$('.guess').scrollIntoView({block:'start',behavior:RM?'auto':'smooth'});return}
 if(e.target.closest('#gre')){gNew();gRender()}})}

/* ---------- explorer passport ---------- */
const stamps=()=>store.get('stamps',{});
function addStamp(id){const s=stamps();if(s[id])return false;s[id]=new Date().toISOString().slice(0,10);store.set('stamps',s);return true}
const stampSvg=(id,on,date)=>{const p=S(id),nm=short(p.n).toUpperCase(),n=NUM[id];return `<svg viewBox="0 0 160 160" class="stamp${on?' on':''}" style="--rot:${((n*37)%21)-10}deg" aria-hidden="true"><defs><path id="sp-${id}" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs><circle cx="80" cy="80" r="74" class="s1"/><circle cx="80" cy="80" r="46" class="s2"/><text class="st"><textPath href="#sp-${id}" startOffset="50%" text-anchor="middle">${esc(nm.length>26?nm.slice(0,25)+'…':nm)}</textPath></text><text x="80" y="82" class="sn" text-anchor="middle">${n}</text><text x="80" y="104" class="sd" text-anchor="middle">${on?esc(date):'—'}</text></svg>`};
P.passport=()=>{const x=X();return `${pageHead(x.pages.passport,x.passP)}<section class="w pass" id="pass"></section>`};
function renderPass(){const x=X(),s=stamps(),got=ORDER.filter(id=>s[id]),n=got.length,lv=n>=19?4:n>=12?3:n>=6?2:n>=1?1:0;
 const all=f=>ORDER.filter(f).every(id=>s[id]);
 const ach=[n>=1,n>=5,all(id=>C[id].u),all(id=>C[id].r==='chuy'),all(id=>C[id].r==='issyk'),all(id=>['osh','jalal','batken'].includes(C[id].r)),n>=19];
 $('#pass').innerHTML=`<div class="phero"><div><p class="meta">${esc(x.level[lv])}</p><p class="pcount">${n}<span> / ${ORDER.length} ${esc(x.stamps)}</span></p><div class="pbarr"><i style="width:${(n/ORDER.length*100).toFixed(1)}%"></i></div>${store.get('tribe',null)?`<p class="fs">${esc(SANJ.ui[L].mine)}: <a href="${href('/sanjyra/')}"><b>${esc(store.get('tribe'))}</b></a></p>`:''}</div>
 <div class="pach"><h2>${esc(x.achH)}</h2><ul>${x.ach.map(([a,b],i)=>`<li class="${ach[i]?'on':''}"><b>${esc(a)}</b><span class="mut">${esc(b)}</span></li>`).join('')}</ul></div></div>
 <div class="sgrid">${ORDER.map(id=>`<a class="sitem${s[id]?' on':''}" href="${placeUrl(id)}" title="${esc(s[id]?x.got:x.notYet)}">${stampSvg(id,!!s[id],s[id])}<span>${esc(short(S(id).n))}</span></a>`).join('')}</div>
 ${n?`<p class="fs"><button class="lnk" id="pclear">${esc(x.clearPass)}</button></p>`:''}`;
 const c=$('#pclear');if(c)c.onclick=()=>{if(confirm(x.clearAsk)){store.set('stamps',{});renderPass()}}}
function armStampOnPlace(){const f=$('[data-fav]');if(!f)return;const id=f.dataset.fav;if(!C[id]||stamps()[id])return;
 let t=0;const give=()=>{if(addStamp(id)){toast(`${X().stampToast}: ${short(S(id).n)}`)}};
 const rd=$$('[data-read]'),last=rd[rd.length-1];const chk=()=>{if(t||!last)return;if(last.getBoundingClientRect().bottom<innerHeight){t=1;give();removeEventListener('scroll',chk)}};addEventListener('scroll',chk,{passive:true});chk();
 setTimeout(()=>{if(!t)give()},45000)}

/* ---------- history in numbers ---------- */
P.numbers=()=>{const x=X(),u=U(),o=OU(),li=LX(),yr=new Date().getFullYear();
 const oldest=Math.min(...ORDER.map(id=>C[id].s));const cnt=f=>ORDER.filter(f).length;
 const bars=(rowsA,unit,cls='')=>{const m=Math.max(...rowsA.map(r=>r[1]))||1;return `<div class="hbars ${cls}">${rowsA.map(([l,v,lab,link])=>`<div class="hb"><span class="hl">${link?`<a href="${link}">${esc(l)}</a>`:esc(l)}</span><span class="hv"><i style="--w:${(v/m*100).toFixed(1)}%"></i></span><b>${esc(lab||num(v))}${unit?' '+esc(unit):''}</b></div>`).join('')}</div>`};
 const eras=[['anc',u.eraAnc],['mid',u.eraMid],['new',u.eraNew]].map(([k,l])=>[l,cnt(id=>C[id].era===k)]);
 const regs=RK.map(k=>[regName(k),cnt(id=>C[id].r===k),null,regUrl(k)]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]);
 const rv=[...WA.R].filter(r=>r.len).sort((a,b)=>b.len-a.len).slice(0,8).map(r=>[r.n[li],r.len,num(r.len)]);
 const hp=[...WA.E].sort((a,b)=>b.mw-a.mw).slice(0,8).map(e=>[e.n[li],e.mw,num(e.mw,e.mw%1?1:0)]);
 const ra=['chuy','issyk','naryn','talas','jalal','osh','batken'].map(k=>[OT(k).n,OB.C[k].area,num(OB.C[k].area),regUrl(k)]).sort((a,b)=>b[1]-a[1]);
 const rp=['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek'].filter(k=>OB.C[k].pop).map(k=>[OT(k).n,OB.C[k].pop,num(OB.C[k].pop,1),regUrl(k)]).sort((a,b)=>b[1]-a[1]);
 const sorted=[...ORDER].sort((a,b)=>C[a].s-C[b].s),T0=-2600,T1=yr,pos=y=>((y-T0)/(T1-T0)*100).toFixed(2);
 const ticks=[-2500,-2000,-1500,-1000,-500,0,500,1000,1500,2000];
 return `${pageHead(x.pages.numbers,x.numP)}<section class="w"><div class="stats kpi">${[[ORDER.length,x.nSites],[cnt(id=>C[id].u),x.nUnesco],[T().eras.length,x.nEras],['≈'+num(Math.round((yr-oldest)/100)*100),x.nOld]].map(([a,b])=>`<div><b data-cnt>${a}</b><span>${esc(b)}</span></div>`).join('')}</div></section>
 <section class="sec w rv"><div class="ncols"><div><h2 class="nh">${esc(x.byEra)}</h2>${bars(eras,'')}</div><div><h2 class="nh">${esc(x.byReg)}</h2>${bars(regs,'')}</div></div></section>
 <section class="sec alt"><div class="w rv"><h2 class="nh">${esc(x.timeline)}</h2><p class="mut fs">${esc(x.tlNote)}</p><div class="tl"><div class="tlax">${ticks.map(t=>`<span style="left:${pos(t)}%">${t<0?num(-t)+' '+esc(x.bce):t}</span>`).join('')}</div>
 ${sorted.map(id=>{const c=C[id];return `<a class="tlr" href="${placeUrl(id)}"><span class="tln">${esc(short(S(id).n))}</span><span class="tlt"><i class="${c.era}" style="left:${pos(c.s)}%;width:max(4px,${(pos(c.e)-pos(c.s)).toFixed(2)}%)" title="${YR(c.s)} – ${YR(c.e)}"></i></span><span class="tly mut">${YR(c.s)} – ${YR(c.e)}</span></a>`}).join('')}</div></div></section>
 <section class="sec w rv"><div class="ncols"><div><h2 class="nh">${esc(x.rivers)}</h2>${bars(rv,o.km)}</div><div><h2 class="nh">${esc(x.hpp)}</h2>${bars(hp,o.mw,'g')}</div></div></section>
 <section class="sec alt"><div class="w rv"><div class="ncols"><div><h2 class="nh">${esc(x.regArea)}</h2>${bars(ra,o.km+'²')}</div><div><h2 class="nh">${esc(x.regPop)}</h2>${bars(rp,L==='en'?'k':L==='ru'?'тыс.':'миң','g')}</div></div><p class="fs mut">${esc(x.srcN)} ${esc(o.popNote)}</p></div></section>`};
function armNumbers(){const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2}):null;$$('.hbars,.tl').forEach(b=>io?io.observe(b):b.classList.add('in'))}

/* ---------- then and now ---------- */
P.thennow=()=>{const x=X(),pr=D3.pairs||[];return `${pageHead(x.pages.thennow,x.tnP)}<section class="w tn">${pr.length?pr.map((p,i)=>`<article class="tni rv"><h2>${esc(short(S(p.site).n))}</h2><div class="cmpimg" style="--p:50%"><img src="/${esc(p.now.src)}" alt="${esc(x.tnNew)}" loading="lazy"><div class="cold"><img src="/${esc(p.old.src)}" alt="${esc(x.tnOld)}" loading="lazy"></div><span class="tg1">${esc(x.tnOld)}${p.old.y?' · '+esc(p.old.y):''}</span><span class="tg2">${esc(x.tnNew)}${p.now.y?' · '+esc(p.now.y):''}</span><input type="range" min="0" max="100" value="50" aria-label="${esc(x.tnOld)} / ${esc(x.tnNew)}"></div><p class="fs mut">${esc(p.cap?p.cap[LX()]:'')}</p></article>`).join(''):`<div class="empty"><p>${esc(x.tnEmpty)}</p><div class="acts"><a class="btn" href="${href('/places/')}">${esc(x.pages.places)}${ico('arrow')}</a></div></div>`}</section>`};
function armThen(){$$('.cmpimg input').forEach(r=>r.addEventListener('input',()=>r.parentNode.style.setProperty('--p',r.value+'%')))}

/* ---------- sanjyra ---------- */
const SJ=()=>SANJ.ui[L];
const allTribes=()=>{const r=[];SANJ.wings.forEach(w=>w.groups.forEach(g=>g.t.forEach(([n,reg])=>r.push({n,reg,w,g}))));return r};
const normT=v=>String(v).toLowerCase().replace(/ё/g,'е').replace(/[ңң]/g,'н').replace(/ө/g,'о').replace(/ү/g,'у').trim();
P.sanjyra=()=>{const s=SJ(),li=LX(),x=X(),mine=store.get('tribe',null),seven=store.get('sanj7',{});
 return `${pageHead(s.page,s.lead)}<section class="w"><blockquote class="sq">${esc(s.why)}</blockquote></section>
 <section class="sec w">${head(s.tree,s.treeP)}<div class="wings">${SANJ.wings.map(w=>`<div class="wing" data-w="${w.id}"><h3>${esc(w.n[li])}</h3><p class="mut">${esc(w.d[li])}</p>${w.groups.map(g=>`<div class="tg"><p class="meta">${esc(g.n[li])}</p><div class="tribes">${g.t.map(([n])=>`<button data-tribe="${esc(n)}"${mine===n?' aria-pressed="true"':''}>${esc(n)}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}</div>
 <div id="tinfo2" class="tinfo2" aria-live="polite"></div></section>
 <section class="sec alt"><div class="w">${head(s.find,s.findP)}<div class="tfind"><label class="vh" for="tq">${esc(s.find)}</label><input id="tq" list="tlist" placeholder="${esc(s.findPh)}" autocomplete="off"><datalist id="tlist">${allTribes().map(t=>`<option value="${esc(t.n)}">`).join('')}</datalist></div><div id="tres" class="tres"></div></div></section>
 <section class="sec w s7">${head(s.seven,s.sevenP)}<ol class="seven">${s.gen.map((g,i)=>`<li><label><span>${esc(g)}</span><input data-s7="${i}" value="${esc(seven[i]||'')}" placeholder="${esc(s.name)}"></label></li>`).reverse().join('')}<li class="you"><label><span>${esc(s.you)}</span><input data-s7="you" value="${esc(seven.you||'')}" placeholder="${esc(s.name)}"></label></li></ol>
 <div class="acts"><button class="btn" id="s7print">${esc(s.print)}</button><button class="lnk" id="s7clear">${esc(s.clear)}</button></div></section>
 <section class="w"><p class="fs mut">${esc(s.note)}</p><p class="fs mut">${esc(s.src)}: Ч. Валиханов; «Абдыкерим Сыдыков — улуттук лидер» (Бишкек, 1992); <a href="https://ky.wikipedia.org/w/index.php?search=%D0%9A%D1%8B%D1%80%D0%B3%D1%8B%D0%B7+%D1%83%D1%80%D1%83%D1%83%D0%BB%D0%B0%D1%80%D1%8B" target="_blank" rel="noopener">Wikipedia</a></p></section>`};
function tribeCard(name){const s=SJ(),li=LX(),t=allTribes().find(z=>normT(z.n)===normT(name)),mine=store.get('tribe',null);
 if(!t)return `<p class="mut">${esc(s.none)}</p>`;
 return `<div class="tcard"><p class="meta">${esc(t.w.n[li])} · ${esc(t.g.n[li])}</p><h3>${esc(t.n)}</h3><p>${L==='ky'?`${esc(t.n)} уруусу ${esc(t.w.n[li])} курамына кирет (${esc(t.g.n[li])} тобу).`:L==='ru'?`Племя ${esc(t.n)} входит в состав: ${esc(t.w.n[li])} (группа «${esc(t.g.n[li])}»).`:`The ${esc(t.n)} tribe belongs to the ${esc(t.w.n[li].toLowerCase())} (${esc(t.g.n[li])} group).`}${t.reg?` ${esc(s.lives)}: <a href="${regUrl(t.reg)}">${esc(OT(t.reg).n)}</a>.`:''}</p><div class="acts"><button class="btn sm" data-mytribe="${esc(t.n)}">${esc(mine===t.n?s.saved:s.mine+': '+s.save)}</button></div></div>`}
function armSanjyra(){const m=$('#main'),s=SJ();
 m.addEventListener('click',e=>{const b=e.target.closest('[data-tribe]');if(b){$$('[data-tribe]').forEach(z=>z.classList.toggle('sel',z===b));$('#tinfo2').innerHTML=tribeCard(b.dataset.tribe);return}
  const my=e.target.closest('[data-mytribe]');if(my){store.set('tribe',my.dataset.mytribe);my.textContent=s.saved;$$('[data-tribe]').forEach(z=>z.setAttribute('aria-pressed',z.dataset.tribe===my.dataset.mytribe));toast(s.saved);return}
  if(e.target.closest('#s7print')){window.print();return}
  if(e.target.closest('#s7clear')){store.set('sanj7',{});$$('[data-s7]').forEach(i=>i.value='')}});
 const q=$('#tq');const run=()=>{$('#tres').innerHTML=q.value.trim().length>1?tribeCard(q.value):''};q.addEventListener('input',run);q.addEventListener('change',run);
 m.addEventListener('input',e=>{const i=e.target.closest('[data-s7]');if(!i)return;const v=store.get('sanj7',{});v[i.dataset.s7]=i.value.slice(0,60);store.set('sanj7',v)})}

/* ---------- modern history ---------- */
P.modern=()=>{const li=LX(),[h,p]=MODERN.ui[L];return `${pageHead(h,p)}<section class="w mtl">${MODERN.ev.map(([y,n,t])=>`<article class="me rv"><p class="my">${esc(y)}</p><div><h2>${esc(n[li])}</h2><p>${esc(t[li])}</p></div></article>`).join('')}</section>
 <section class="w nextw"><a class="next" href="${href('/history/','era-11')}"><span class="mut">${esc(X().pages.history)}</span><b>${esc(T().eras[11][1])} — ${esc(T().eras[14][1])}</b>${ico('arrow')}</a></section>`};

/* ---------- intro (заставка) on the home page, once per session ---------- */
function intro(){const el=$('#intro');if(!el)return;const x=X(),u=U();
 $('.iword',el).innerHTML=[...x.heroK.toUpperCase()].map((c,i)=>`<span style="--i:${i}">${esc(c)}</span>`).join('');
 const fit=()=>{const w=$('.iword',el);if(!w)return;const ws=$$('span',w),r0=ws[0].getBoundingClientRect(),r1=ws[ws.length-1].getBoundingClientRect(),ww=r1.right-r0.left,bw=Math.round(ww*1.18),ih=bw*788/1400,h=r0.height;
  w.style.setProperty('--bw',bw+'px');w.style.setProperty('--by',Math.round(h*.5-ih*.62)+'px');ws.forEach(s=>s.style.setProperty('--x',Math.round(s.getBoundingClientRect().left-r0.left)+'px'))};
 fit();if(document.fonts)document.fonts.ready.then(fit);addEventListener('resize',fit);$('.itag',el).textContent=x.heroT;
 $('[data-isnd]',el).textContent=u.enter||x.sndOn;$('[data-iskip]',el).textContent=({ky:'Өткөрүү',ru:'Пропустить',en:'Skip'})[L];
 let done=false;const finish=()=>{if(done)return;done=true;try{sessionStorage.setItem('tarykh-intro','1')}catch(e){}el.classList.add('out');root.classList.remove('intro-on');setTimeout(()=>el.remove(),RM?200:1100)};
 $('[data-isnd]',el).addEventListener('click',()=>{toggleSnd();finish()});$('[data-iskip]',el).addEventListener('click',finish);
 addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter')finish()},{once:true});
 setTimeout(()=>el.classList.add('zoom'),RM?0:2900);setTimeout(finish,RM?1400:4300);setTimeout(()=>{const b=$('[data-iskip]',el);if(b)b.focus({preventScroll:true})},50)}

/* ---------- render ---------- */
function render(){const x=X();root.lang=U().lang;
 const sk=$('.skip');if(sk)sk.textContent=x.skip;header();footer();
 if(STATIC){reveal();if(PAGE==='place')armStampOnPlace();return}
 document.title=PAGE==='home'?`Тарых изи — ${x.heroK}`:`${x.pages[PAGE]} — Тарых изи`;
 $('#main').innerHTML=P[PAGE]();
 if($('#map'))armMap();
 if(PAGE==='geography')armWater();if(PAGE==='sanjyra')armSanjyra();if(PAGE==='people')$$('[data-pc]').forEach(b=>b.addEventListener('click',()=>{const c=b.dataset.pc;$$('[data-pc]').forEach(z=>z.setAttribute('aria-pressed',z===b));$$('.states .stm').forEach(a=>a.hidden=c!=='all'&&a.dataset.cat!==c)}));if(PAGE==='tours')armTours();if(PAGE==='voice')armVoice();if(PAGE==='guess')armGuess();if(PAGE==='passport')renderPass();if(PAGE==='numbers')armNumbers();if(PAGE==='thennow')armThen();if(PAGE==='regions')armRegions();if(PAGE==='places')armPlaces();if(PAGE==='quiz')armQuiz();
 if(PAGE==='map'){const h=location.hash.slice(1);if(C[h])selectSite(h);const r=new URLSearchParams(location.search).get('route');if(ITS[r]){$('#mit').value=r;$('#mit').dispatchEvent(new Event('change'))}}
 $$('[data-route]').forEach(a=>a.href=href('/map/')+(L==='ky'?'?':'&')+'route='+a.dataset.route);
 syncSnd();reveal();
 const h=location.hash.slice(1);if(h&&PAGE!=='map'&&PAGE!=='regions'){const el=document.getElementById(h);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),60)}}
function reveal(){const els=$$('.rv');if(RM||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}

/* old one-page links → new pages */
if(PAGE==='home'){const h=location.hash.slice(1),go=p=>location.replace(href(p.split('#')[0],p.split('#')[1]));
 const MAP={'map-sec':'/map/',regions:'/regions/',water:'/geography/#water',routes:'/routes/',history:'/history/',people:'/people/',quiz:'/quiz/',unesco:'/places/#unesco',ring:'/places/#ring',chest:'/quiz/'};
 if(MAP[h])go(MAP[h]);else if(C[h])location.replace(placeUrl(h))}

/* global events */
document.addEventListener('click',e=>{
 const l=e.target.closest('[data-l]');if(l){if(l.dataset.l===L)return;L=l.dataset.l;if(STATIC){const a=$(`link[rel=alternate][hreflang=${l.dataset.l}]`);try{localStorage.setItem('tarykh-lang',l.dataset.l)}catch(err){}if(a){location.href=new URL(a.href).pathname;return}}try{localStorage.setItem('tarykh-lang',L)}catch(err){}try{const u=new URL(location.href);if(L==='ky')u.searchParams.delete('lang');else u.searchParams.set('lang',L);history.replaceState(null,'',u)}catch(err){}closePanels();closeDr();render();return}
 if(e.target.closest('#srBtn')){buildIndex();openPanel('sp');$('#srI').value='';runSearch('');return}
 if(e.target.closest('#mBtn')){openPanel('mp');return}
 if(e.target.closest('#sndBtn,[data-play]')){toggleSnd();return}
 const uf=e.target.closest('[data-unfav]');if(uf){store.set('fav',store.get('fav',[]).filter(x=>x!==uf.dataset.unfav));menuPanel();syncFavDot();return}
 if(e.target.closest('.pclose')||e.target.classList.contains('panel')){closePanels();return}
 if(e.target.closest('.dx')||e.target.id==='dr'){closeDr();return}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePanels();closeDr();return}
 if((e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName))){e.preventDefault();buildIndex();openPanel('sp');runSearch('')}
 if(e.key==='Tab'){const w=$('#dr.open .dsh')||$('.panel.open .pin');if(!w)return;const f=$$('a[href],button:not([disabled]),input,select',w).filter(z=>z.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(!w.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('input',e=>{if(e.target.id==='srI')runSearch(e.target.value)});
/* header shadow and gentle hero parallax */
let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;const y=scrollY;root.classList.toggle('scrolled',y>8);const hb=$('.hbg');if(hb&&!RM&&y<innerHeight*1.2)hb.style.transform=`translate3d(0,${(y*.18).toFixed(1)}px,0)`})},{passive:true});
render();intro();
}
