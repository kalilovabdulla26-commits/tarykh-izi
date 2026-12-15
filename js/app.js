{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(!RM)root.classList.add('anim');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>`<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ORDER=M.order,C=D.common;
const NUM=Object.fromEntries(ORDER.map((id,i)=>[id,i+1]));
const OFF={museum:[528,40],nevaket:[586,30],akbeshim:[640,36],burana:[680,74],atabeyit:[532,130],przh:[898,70],dungan:[960,146]};
const HC={'kg-gb':'bishkek','kg-ba':'batken','kg-834':'chuy','kg-yk':'issyk','kg-na':'naryn','kg-tl':'talas','kg-os':'osh','kg-da':'jalal'};
const ITS={chuy:['museum','atabeyit','nevaket','akbeshim','burana'],issyk:['cholpon','przh','dungan','santash'],naryn:['koshoy','tashrabat'],south:['kanigut','sulaiman','kurmanjan','uzgen','arstanbap','shahfazil','saimaluu'],talas:['manas']};
const RCOV={chuy:'burana',issyk:'cholpon',naryn:'tashrabat',south:'uzgen',talas:'manas'};
const REL=[['saimaluu','cholpon','sulaiman'],['cholpon','santash'],[],[],['akbeshim','nevaket'],[],['burana','uzgen','koshoy','shahfazil','arstanbap','kanigut'],['burana','akbeshim'],['manas','tashrabat'],['kurmanjan'],['przh','kurmanjan'],['atabeyit'],['atabeyit','museum'],[]];
const EPH={0:'saimaluu',1:'santash',2:'hero',3:'cholpon',4:'akbeshim',5:'manas',6:'uzgen',7:'burana',8:'tashrabat',9:'kurmanjan',10:'przh',11:'atabeyit',12:'museum'};
let L='ky';try{const s=localStorage.getItem('tarykh-lang');if(D.tx[s])L=s}catch(e){}
try{const q=new URLSearchParams(location.search).get('lang');if(D.tx[q])L=q}catch(e){}
const setLangUrl=()=>{try{const u=new URL(location.href);if(L==='ky')u.searchParams.delete('lang');else u.searchParams.set('lang',L);history.replaceState(null,'',u)}catch(e){}};
const T=()=>D.tx[L],U=()=>D.tx[L].ui;
const S=id=>({...C[id],...D.tx[L].sites[id]});
const st={obl:'chuy',cur:'burana',era:'all',reg:'all',it:null,q:null,entered:false,route:'chuy'};
const short=n=>n.replace(/ \(.*\)$/,'');
const md=v=>String(v).replace(/ · /g,', ');
const regName=k=>U().regions[k];
const im=id=>IMG[id];const ip=i=>i&&i.pos?` style="object-position:${esc(i.pos)}"`:'';
const wv=(i,w)=>i.src.replace(/^img\/(.+)\.jpg$/,`img/w/$1-${w}.webp`);
const srcs=i=>/^img\/.+\.jpg$/.test(i.src)?`src="${esc(wv(i,1200))}" srcset="${esc(wv(i,480))} 480w, ${esc(wv(i,1200))} 1200w"`:`src="${esc(i.src)}"`;
const pic=(id,alt,lazy=true,cls='',sz='(max-width: 820px) 100vw, 60vw')=>{const i=im(id);return i?`<img${cls?` class="${cls}"`:''} ${srcs(i)} sizes="${sz}" alt="${esc(alt||'')}"${lazy?' loading="lazy"':''}${ip(i)}>`:''};
const aiNote=id=>{const i=im(id);return i&&i.ai?`<span class="ai">${esc(U().aiShort)}</span>`:''};

/* ---------- sound: three komuz strings follow the recording ---------- */
const audio=new Audio();audio.preload='none';audio.loop=true;audio.volume=.85;
let wantSound=false,triedBlob=false,autoPaused=false;
const objW=n=>{if(L==='ru'){const a=n%10,b=n%100;return a===1&&b!==11?'объект':a>=2&&a<=4&&(b<12||b>14)?'объекта':'объектов'}if(L==='en')return n===1?'site':'sites';return U().objects};
const sndBtn=$('#snd');
const syncSnd=()=>{const on=!audio.paused;sndBtn.setAttribute('aria-pressed',on);const l=on?U().sndOff:U().sndOn;sndBtn.setAttribute('aria-label',l);sndBtn.title=l;root.classList.toggle('playing',on)};
audio.addEventListener('play',()=>{syncSnd();startTick()});audio.addEventListener('pause',syncSnd);
audio.addEventListener('error',()=>{if(triedBlob)return;triedBlob=true;fetch(SY.src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{audio.src=URL.createObjectURL(b);if(wantSound)audio.play().catch(()=>{})}).catch(()=>{})});
const fadeTo=(v,ms)=>{const a=audio.volume,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);audio.volume=Math.max(0,Math.min(1,a+(v-a)*k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
function playSound(){wantSound=true;if(!audio.getAttribute('src'))audio.src=SY.src;audio.volume=0;const p=audio.play();if(p&&p.then)p.then(()=>fadeTo(.85,1800)).catch(()=>{wantSound=false;syncSnd()});else fadeTo(.85,1800)}
sndBtn.addEventListener('click',()=>{if(audio.paused)playSound();else{wantSound=false;audio.pause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!audio.paused){autoPaused=true;audio.pause()}}else if(autoPaused){autoPaused=false;if(wantSound)audio.play().catch(()=>{})}});
const strs=$$('#snd .str');
function strings(t,amp){for(let s=0;s<3;s++){const y0=6+s*9,m=s+1,w=Math.cos(t*(38+s*9)+s*2);let d='M0 '+y0;for(let i=1;i<=24;i++){const x=i/24;d+='L'+(x*1000).toFixed(0)+' '+(y0+amp*Math.sin(Math.PI*x*m)*w*(s===1?1.2:1)).toFixed(2)}strs[s].setAttribute('d',d)}}
strings(0,0);
let lastBeat=-1;
function tick(){
 if(!audio.paused&&!RM){const t=audio.currentTime,x=(t-SY.t0)/SY.T,k=Math.floor(x),ph=x-k,hb=Math.floor(x*2);
  const acc=k>=0?(+SY.acc[k]||0)/9:0,p=k>=0?(.35+.65*acc)*Math.exp(-4.2*ph):0;
  const lvl=hb>=0?parseInt(SY.lvl[Math.min(SY.lvl.length-1,hb)]||'0',36)/35:0;
  strings(t,(.4+4.6*p)*(.35+.65*lvl));
  if(k!==lastBeat){lastBeat=k;const r=$('#mring');if(r&&k>=0&&k%2===0){r.classList.remove('beat');void r.getBoundingClientRect();r.classList.add('beat')}}
 }else{lastBeat=-1;strings(0,0);ticking2=false;return}
 requestAnimationFrame(tick)}
let ticking2=false;
function startTick(){if(ticking2||RM)return;ticking2=true;requestAnimationFrame(tick)}

/* ---------- map ---------- */
const svg=$('#map');svg.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);
const pts=a=>a.map(p=>p.join(',')).join(' ');
const pos=id=>OFF[id]||M.sites[id];
const visible=id=>{const p=C[id];return (st.era==='all'||p.era===st.era)&&(st.reg==='all'||p.r===st.reg)&&(!st.it||ITS[st.it].includes(id))};
function pinScale(){const k=svg.clientWidth/M.W||1;return Math.max(.85,Math.min(1.9,1/k))}
function buildMap(){const u=U(),k=pinScale().toFixed(2);
 svg.setAttribute('aria-label',u.mapH);
 svg.innerHTML=M.regions.map(r=>`<path class="rg" data-reg="${HC[r.id]}" d="${r.d}"><title>${esc(regName(HC[r.id]))}</title></path>`).join('')+
 `<path class="lake" d="${M.lake}"/>`+
 Object.values(M.routes).map(r=>`<polyline class="rt" points="${pts(r)}"/>`).join('')+`<g id="itl"></g>`+
 [['Бишкек',-10,4,'end'],['Каракол',10,4,'start']].map(([n,dx,dy,a])=>{const [x,y]=M.cities[n];return `<g class="ct"><rect x="${x-3}" y="${y-3}" width="6" height="6"/><text x="${x+dx}" y="${y+dy}" text-anchor="${a}">${esc(u.cities[n])}</text></g>`}).join('')+
 ORDER.filter(id=>OFF[id]).map(id=>{const [a,b]=M.sites[id],[c,d]=OFF[id];return `<line class="ld" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/><circle class="ldot" cx="${a}" cy="${b}" r="2"/>`}).join('')+
 `<circle id="mring" class="ring" r="14"/>`+
 `<g id="pins">${ORDER.map(id=>{const [x,y]=pos(id);return `<g class="pin" data-id="${id}" tabindex="0" role="button" aria-label="${NUM[id]}. ${esc(S(id).n)}" transform="translate(${x} ${y}) scale(${k})"><circle class="hit" r="16"/><circle class="dot" r="9"/><text y="3.6">${NUM[id]}</text></g>`}).join('')}</g><g id="plabel"></g>`;
}
function rescalePins(){const k=pinScale().toFixed(2);$$('#map .pin').forEach(g=>{const [x,y]=pos(g.dataset.id);g.setAttribute('transform',`translate(${x} ${y}) scale(${k})`)})}
function drawMap(){const k=pinScale();
 $$('#map .pin').forEach(g=>{const id=g.dataset.id,on=id===st.cur;g.classList.toggle('on',on);g.classList.toggle('dim',!visible(id));g.setAttribute('aria-pressed',on)});
 const a=$$('#map .pin').find(g=>g.dataset.id===st.cur);if(a)a.parentNode.appendChild(a);
 const [x,y]=pos(st.cur),r=$('#mring');if(r){r.setAttribute('cx',x);r.setAttribute('cy',y);r.setAttribute('r',(14*k).toFixed(1))}
 const left=x>M.W*.62;$('#plabel').innerHTML=`<text class="plab" x="${x+(left?-1:1)*18*k}" y="${y+5*k}" text-anchor="${left?'end':'start'}" style="font-size:${(15*k).toFixed(1)}px">${esc(short(S(st.cur).n))}</text>`;
 $$('#map .rg').forEach(g=>{g.classList.toggle('on',st.reg!=='all'&&g.dataset.reg===st.reg);g.classList.toggle('off',st.reg!=='all'&&g.dataset.reg!==st.reg)});
 $('#itl').innerHTML=st.it&&ITS[st.it].length>1?`<polyline class="it" points="${pts(ITS[st.it].map(pos))}"/>`:'';
 $$('#index button').forEach(b=>{b.setAttribute('aria-current',b.dataset.id===st.cur);b.classList.toggle('dim',!visible(b.dataset.id))});
 $$('#fera button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===st.era));
 $('#freg').value=st.reg;
 const n=ORDER.filter(visible).length;$('#count').textContent=`${n} / ${ORDER.length}`;
}
function siteBlock(){const u=U(),p=S(st.cur);
 return `<div class="sph">${pic(p.id,p.n,false)}${aiNote(p.id)}</div>
 <div class="stx"><p class="snum">${NUM[p.id]} / ${ORDER.length}${p.u?'<span class="un">UNESCO</span>':''}</p><h3>${esc(short(p.n))}</h3><p class="smeta">${esc(regName(p.r))}, ${esc(p.d)}</p><p class="sh">${esc(p.t)}</p>
 <div class="sact"><button class="tbtn light" data-open="${p.id}"><span>${esc(u.more)}</span>${ico('arrow')}</button><span class="step"><button data-step="-1" aria-label="${esc(u.prev)}">${ico('left')}</button><button data-step="1" aria-label="${esc(u.next)}">${ico('arrow')}</button></span></div></div>`}
let swapT=0;
function showSite(anim){const box=$('#mright');
 if(!anim||RM||!box.firstChild){box.innerHTML=siteBlock();return}
 box.classList.add('swap');clearTimeout(swapT);swapT=setTimeout(()=>{box.innerHTML=siteBlock();box.querySelector('.sph').classList.add('in');requestAnimationFrame(()=>box.classList.remove('swap'))},220)}
const centerMap=id=>{const sc=$('#mscroll');if(sc.scrollWidth<=sc.clientWidth)return;sc.scrollTo({left:pos(id)[0]*(svg.clientWidth/M.W)-sc.clientWidth/2,behavior:RM?'auto':'smooth'})};
function select(id,scroll){if(!C[id]||id===st.cur&&$('#mright').firstChild)return;st.cur=id;showSite(true);drawMap();centerMap(id);try{history.replaceState(null,'','#'+id)}catch(e){}if(scroll&&innerWidth<=820)$('#mright').scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})}
const toMap=id=>{closeDr();st.reg='all';st.it=null;st.era='all';drawMap();select(id,false);$('#map-sec').scrollIntoView({behavior:RM?'auto':'smooth'})};

/* ---------- drawer ---------- */
const dr=$('#dr');let lastFocus=null;
function openDr(html){lastFocus=document.activeElement;$('#drc').innerHTML=html;dr.classList.add('open');dr.setAttribute('aria-hidden','false');root.style.overflow='hidden';dr.querySelector('.sheet').scrollTop=0;setTimeout(()=>dr.querySelector('.x button').focus(),60)}
function closeDr(){if(!dr.classList.contains('open'))return;dr.classList.remove('open');dr.setAttribute('aria-hidden','true');root.style.overflow='';if(lastFocus)try{lastFocus.focus({preventScroll:true})}catch(e){}}
dr.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeDr();const g=e.target.closest('[data-go]');if(g)toMap(g.dataset.go);const r=e.target.closest('[data-showroute]');if(r){closeDr();st.it=r.dataset.showroute;st.reg='all';st.era='all';drawMap();select(ITS[st.it][0],false);$('#map-sec').scrollIntoView({behavior:RM?'auto':'smooth'})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDr();closeMenu();return}
 if(e.key!=='Tab')return;const w=dr.classList.contains('open')?dr.querySelector('.sheet'):$('#mnav.open');if(!w)return;
 const f=[...w.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1];if(!w.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
function siteDr(id){const u=U(),p=S(id);
 return `<div class="dph">${pic(id,p.n,false)}${aiNote(id)}</div><div class="dbody"><p class="snum">${NUM[id]} / ${ORDER.length}, ${esc(regName(p.r))}</p><h2>${esc(p.n)}</h2><p class="smeta">${esc(p.d)}. ${esc(p.loc)}</p>
 ${window.TX?TX.siteActs(id):''}<div class="dsec"><h4>${esc(u.hist)}</h4><p>${esc(p.h)}</p></div>${p.l?`<div class="dsec"><h4>${esc(u.legend)}</h4>${window.TX?`<span class="leg-mark">${esc(TX.X().legendMark)}</span>`:''}<p class="leg">${esc(p.l)}</p></div>`:''}
 <div class="dsec"><h4>${esc(u.facts)}</h4><ul>${p.f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 <div class="dsec"><h4>${esc(u.visit)}</h4><p>${esc(p.v)}</p></div>
 ${window.TX?TX.siteTail(id):`<p class="dsrc"><a class="tbtn red" href="${wiki(short(p.n))}" target="_blank" rel="noopener"><span>${esc(u.wikiL)}</span>${ico('out')}</a></p>`}</div>`}
function routeDr(k){const u=U(),[n,d,x]=T().routes[k],ids=ITS[k];
 return `<div class="dph">${pic(RCOV[k],'',false)}</div><div class="dbody"><p class="snum">${esc(d)}, ${ids.length} ${esc(objW(ids.length))}</p><h2>${esc(n)}</h2><p class="dlead">${esc(x)}</p>${window.TX?TX.routeMeta(k):''}
 <ol class="stops">${ids.map((id,i)=>{const p=S(id);return `<li><span class="sn">${i+1}</span><div><b>${esc(short(p.n))}</b><small>${esc(p.d)}. ${esc(p.loc)}</small><p>${esc(p.t)}</p><button class="tlink" data-go="${id}"><span>${esc(u.onMap)}</span></button></div></li>`}).join('')}</ol>
 <button class="tbtn" data-showroute="${k}"><span>${esc(u.showMap)}</span>${ico('arrow')}</button></div>`}

/* ---------- quiz ---------- */
const RK=['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek'];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* each round: 6 of the hand-written questions + 4 "which region" questions built from the site data */
function newRound(){const h=shuf(T().quiz.map((_,i)=>i)).slice(0,6).map(i=>({k:'h',i,o:shuf([0,1,2,3])}));
 const g=shuf(ORDER.filter(id=>RK.includes(C[id].r))).slice(0,4).map(id=>{const r=C[id].r;return {k:'g',id,rs:[r,...shuf(RK.filter(x=>x!==r)).slice(0,3)],o:shuf([0,1,2,3])}});
 return {set:shuf([...h,...g]),i:0,ans:[],picked:null}}
function qAt(d){if(d.k==='h'){const [qt,opts,ci,ex,site]=T().quiz[d.i];return {qt,opts,ci,ex,site}}
 const u=U(),p=S(d.id),n=short(p.n);return {qt:u.qReg.replace('{n}',n),opts:d.rs.map(regName),ci:0,ex:u.qRegEx.replace('{n}',n).replace('{loc}',p.loc),site:d.id}}
st.q=newRound();
function renderQuiz(){const u=U(),q=st.q,n=q.set.length,box=$('#qbox');
 $('#prog').innerHTML=q.set.map((_,i)=>`<i class="${q.ans[i]===true?'ok':q.ans[i]===false?'no':''}${i===q.i&&q.i<n?' cur':''}"></i>`).join('');
 const sc=q.ans.filter(Boolean).length;$('#qs').textContent=`${u.correct}: ${sc} / ${n}`;
 $('#qnum').textContent=q.i>=n?`${sc}/${n}`:`${q.i+1}/${n}`;
 if(q.i>=n){const lvl=sc<=3?0:sc<=6?1:sc<=8?2:3;box.innerHTML=`<p class="qq">${esc(u.quizRes[lvl])}</p><div class="qact"><button class="tbtn" id="qre"><span>${esc(u.again)}</span></button><button class="tlink" id="qshare"><span>${esc(u.share)}</span>${ico('out')}</button></div>`;return}
 const d=q.set[q.i],{qt,opts,ci,ex,site}=qAt(d),done=q.picked!==null;
 box.innerHTML=`<p class="qq">${esc(qt)}</p>
 <div class="opts">${d.o.map((o,k)=>{let c='';if(done){if(o===ci)c=' ok';else if(o===q.picked)c=' no'}return `<button class="opt${c}" data-o="${o}"${done?' disabled':''}><b>${'ABCD'[k]}</b><span>${esc(opts[o])}</span></button>`}).join('')}</div>
 ${done?`<div class="fb"><strong>${esc(q.picked===ci?u.right:u.wrong)}</strong> ${esc(ex)}</div><div class="qact"><button class="tbtn" id="qnext"><span>${esc(q.i+1<n?u.nextQ:u.result)}</span>${ico('arrow')}</button>${site?`<button class="tlink" data-go="${site}"><span>${esc(u.onMap)}</span></button>`:''}</div>`:''}`}
function shareScore(){const q=st.q,sc=q.ans.filter(Boolean).length,u=U(),txt=u.shareTxt.replace('{s}',sc).replace('{n}',q.set.length);
 let url=location.href.split('#')[0];try{const x=new URL(url);x.hash='quiz';url=x.href}catch(e){}
 const done=()=>{const b=$('#qshare span');if(b)b.textContent=u.copied};
 if(navigator.share){navigator.share({title:document.title,text:txt,url}).catch(()=>{});return}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt+' '+url).then(done).catch(()=>prompt(u.share,txt+' '+url));else prompt(u.share,txt+' '+url)}
$('#qbox').addEventListener('click',e=>{const q=st.q,o=e.target.closest('.opt');
 if(o&&q.picked===null){q.picked=+o.dataset.o;q.ans[q.i]=q.picked===qAt(q.set[q.i]).ci;renderQuiz();const f=$('#qbox .fb');if(f&&f.getBoundingClientRect().bottom>innerHeight)f.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});return}
 if(e.target.closest('#qnext')){q.i++;q.picked=null;renderQuiz();const b=$('#qbox');if(b.getBoundingClientRect().top<0)$('#quiz').scrollIntoView({block:'start'});const f=b.querySelector('.opt')||b.querySelector('#qre');if(f)f.focus({preventScroll:true});return}
 if(e.target.closest('#qre')){st.q=newRound();renderQuiz();const f=$('#qbox .opt');if(f)f.focus({preventScroll:true});return}
 if(e.target.closest('#qshare')){shareScore();return}
 const g=e.target.closest('[data-go]');if(g)toMap(g.dataset.go)});

/* ---------- hero: fly through the letters ---------- */
const hm={o:[0,0]};
function layoutHero(){const W=innerWidth,H=innerHeight,sv=$('#hmask'),t=$('#hmt');
 sv.setAttribute('viewBox',`0 0 ${W} ${H}`);['#hmr','#hcover'].forEach(q=>{const r=$(q);r.setAttribute('width',W);r.setAttribute('height',H)});
 t.textContent=U().word;t.setAttribute('font-size',100);t.setAttribute('x',0);t.setAttribute('y',0);
 const nat=t.getComputedTextLength()||1,pad=W<720?16:Math.max(24,W*.035),fs=Math.min(100*(W-2*pad)/nat,H*.42);
 t.setAttribute('font-size',fs.toFixed(1));const tw=t.getComputedTextLength();t.setAttribute('x',((W-tw)/2).toFixed(1));t.setAttribute('y',(H*.5+fs*.36).toFixed(1));
 let o=[W/2,H/2];try{const ci=Math.min(7,U().word.length-1),e=t.getExtentOfChar(ci),ch=U().word[ci],c=document.createElement('canvas'),cw=Math.ceil(e.width*1.4),chh=Math.ceil(fs*1.3);c.width=cw;c.height=chh;const x=c.getContext('2d');x.font=`800 ${fs}px "Golos Text"`;x.textBaseline='alphabetic';x.fillText(ch,0,fs);
  const yy=Math.round(fs-fs*.28),row=x.getImageData(0,yy,cw,1).data;let best=[0,0],run=-1;for(let i=0;i<=cw;i++){const on=i<cw&&row[i*4+3]>128;if(on&&run<0)run=i;if(!on&&run>=0){if(i-run>best[1]-best[0])best=[run,i];run=-1}}
  if(best[1]>best[0])o=[e.x+(best[0]+best[1])/2,(+t.getAttribute('y'))-fs*.28];else o=[e.x+e.width*.5,e.y+e.height*.72]}catch(err){}hm.o=o;hm.fs=fs;
 const pre=$('.hpre');pre.style.top=(H*.5+fs*.36+Math.max(28,fs*.18)).toFixed(0)+'px';heroFx()}
function heroFx(){const hr=hero.getBoundingClientRect(),span=hero.offsetHeight-innerHeight,p=RM?1:Math.max(0,Math.min(1,-hr.top/(span||1)));
 const s=1+Math.pow(p,2.6)*70,[ox,oy]=hm.o;$('#hmg').setAttribute('transform',`translate(${ox} ${oy}) scale(${s.toFixed(3)}) translate(${-ox} ${-oy})`);
 $('#hcover').style.opacity=p<.6?1:Math.max(0,1-(p-.6)/.12);
 $('#hbg').style.transform=`scale(${(1.18-.18*p).toFixed(3)})`;
 $('.hpre').style.opacity=Math.max(0,1-p*5);const q=Math.max(0,Math.min(1,(p-.8)/.14));const hp=$('.hpost');hp.style.opacity=q;hp.style.transform=`translateY(${((1-q)*40).toFixed(0)}px)`;hp.style.visibility=q>0?'visible':'hidden';$('#hbg').style.filter=`brightness(${(1-.3*q).toFixed(3)})`;$('.hcap').style.opacity=q}

/* ---------- routes: horizontal travel ---------- */
const rsec=$('#routes');
const hz=()=>innerWidth>900&&!RM;
function layoutRoutes(){const tr=$('#rtrack');if(!hz()){rsec.style.height='';tr.style.transform='';return}const ex=tr.scrollWidth-innerWidth;rsec.style.height=(innerHeight+Math.max(0,ex))+'px';routeFx()}
function routeFx(){if(!hz())return;const tr=$('#rtrack'),ex=Math.max(0,tr.scrollWidth-innerWidth),r=rsec.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/((rsec.offsetHeight-innerHeight)||1)));tr.style.transform=`translate3d(${(-ex*p).toFixed(1)}px,0,0)`;$('#rbarI').style.transform=`scaleX(${p.toFixed(3)})`}

/* ---------- history line ---------- */
function eraFx(){const el=$('#eras');if(!el)return;const r=el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.55-r.top)/r.height));$('#eline').style.transform=`scaleY(${p.toFixed(4)})`;
 const mid=innerHeight*.5;$$('#eras .er').forEach(a=>{const b=a.getBoundingClientRect();a.classList.toggle('now',b.top<mid&&b.bottom>mid)})}

/* ---------- reveals ---------- */
function splitH(){$$('h2.sh').forEach(h=>{const t=h.textContent;h.innerHTML=t.split(' ').map((w,i)=>`<span class="wd"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ')});if(st.entered)$$('h2.sh').forEach(h=>h.classList.add('in'))}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.15,rootMargin:'0px 0px -8% 0px'}):null;
function arm(){$$('.stg,h2.sh,.rv,.sph,.eph,.pfig,.pi figure,.ucol figure,.inter').forEach(el=>{if(!io||RM){el.classList.add('in');return}if(el._o)return;el._o=1;io.observe(el)})}

/* ---------- regions ---------- */
const OK=['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek','oshc'];
const OU=()=>OB.UI[L],OT=k=>OB.tx[L][k];
const loc=()=>L==='en'?'en-US':'ru-RU';
const num=(v,d=0)=>v==null?'':Number(v).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d});
const nrange=v=>String(v).split('–').map(x=>num(+x,(x.split('.')[1]||'').length)).join('–');
function regMap(k){const c=OB.C[k];return `<svg class="rgmap" viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true">${M.regions.map(r=>`<path d="${r.d}" class="${HC[r.id]===c.map?'on':''}"/>`).join('')}<path class="lk" d="${M.lake}"/></svg>`}
const chips=(a,ty)=>a&&a.length?`<ul class="chips">${a.map((x,i)=>`<li><button data-it="${ty}:${i}">${esc(x)}</button></li>`).join('')}</ul>`:'';
function regBody(){const k=st.obl,c=OB.C[k],t=OT(k),u=OU();
 const stats=[[u.area,c.area?num(c.area):null],[u.popL,c.pop?num(c.pop,1):(k==='oshc'?u.oshPop:null)],[u.distL,c.dist],[u.vilL,c.vil?num(c.vil):null]].filter(x=>x[1]!=null);
 const blk=(h,b)=>b?`<div class="rgb"><h4>${esc(h)}</h4>${b}</div>`:'';
 const RPH={batken:'kanigut',jalal:'arstanbap',issyk:'cholpon',naryn:'tashrabat',osh:'uzgen',talas:'manas',chuy:'burana',bishkek:'museum',oshc:'sulaiman'},rp=RPH[k];
 return `${rp?`<figure class="rgph">${pic(rp,'',false)}<figcaption>${esc(short(S(rp).n))}${im(rp).ai?`. ${esc(u.aiShortR||U().aiShort)}`:''}</figcaption></figure>`:''}<div class="rgtop">${regMap(k)}<div class="rgid"><h3>${esc(t.n)}</h3><dl><div><dt>${esc(u.center)}</dt><dd>${esc(t.c)}</dd></div><div><dt>${esc(u.founded)}</dt><dd>${esc(t.f)}</dd></div></dl></div></div>
 <div class="rgstats">${stats.map(([a,b])=>`<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join('')}</div>
 <p class="rghist">${esc(t.h)}</p>
 <div class="rggrid">${blk(u.districts+(t.d.length?` (${t.d.length})`:''),chips(t.d,'d'))}${blk(u.cities,chips(t.ct,'ct'))}${blk(u.rivers,chips(t.r,'r'))}${blk(u.lakes,chips(t.l,'l'))}${blk(u.hes,t.e.length?`<ul class="hesl">${t.e.map((x,i)=>`<li><button data-it="e:${i}">${esc(x)}</button></li>`).join('')}</ul>`:'')}
 ${blk(u.sitesL,c.sites.length?`<p class="rel">${c.sites.map(id=>`<button class="tlink" data-go="${id}"><span>${esc(short(S(id).n))}</span></button>`).join('')}</p>`:'')}</div>
 ${t.p.length?`<div class="rgppl"><h4>${esc(u.people)}</h4><div class="rgpg">${t.p.map(([n,y,x],i)=>`<button class="rgpc" data-it="p:${i}"><span class="yrs">${esc(y)}</span><span class="h5">${esc(n)}</span><span class="pt">${esc(x)}</span></button>`).join('')}</div></div>`:''}`}
function renderRegions(){const u=OU();
 $('#krst').innerHTML=u.kr.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('');
 $('#rgtabs').innerHTML=OK.map(k=>`<button role="tab" data-obl="${k}" aria-selected="${k===st.obl}">${esc(OT(k).n)}</button>`).join('');
 $('#rgbody').innerHTML=regBody()}
function selObl(k,scroll){if(!OB.C[k])return;st.obl=k;$$('#rgtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.obl===k));const b=$('#rgbody');b.classList.add('swap');setTimeout(()=>{b.innerHTML=regBody();b.classList.remove('swap')},RM?0:180);if(scroll)$('#regions').scrollIntoView({behavior:RM?'auto':'smooth'})}
$('#rgtabs').addEventListener('click',e=>{const b=e.target.closest('[data-obl]');if(b)selObl(b.dataset.obl,false)});
$('#rgtabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const i=OK.indexOf(st.obl),n=OK[(i+(e.key==='ArrowRight'?1:-1)+OK.length)%OK.length];selObl(n,false);$(`#rgtabs [data-obl="${n}"]`).focus()});
$('#rgbody').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){toMap(g.dataset.go);return}const it=e.target.closest('[data-it]');if(it){const [ty,i]=it.dataset.it.split(':');burstThen(()=>openDr(itemCard(st.obl,ty,+i)))}});
const LI=()=>({ky:0,ru:1,en:2})[L];
const wiki=q=>`https://${U().lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`;
function itemCard(k,ty,i){const u=OU(),t=OT(k),I=OB.INFO,c=OB.C[k],rows=[];let name,kind,text='',q;
 const row=(a,b)=>{if(b!=null&&b!=='')rows.push([a,b])};
 if(ty==='d'){name=t.d[i];kind=u.tD;const d=(I.D[k]||[])[i];if(d){const [seat,area,pop]=d;row(u.seat,seat?(L==='en'?I.SEAT[seat]||seat:seat):null);row(u.areaK,area?num(area)+' '+u.km+'²':null);row(u.popY,pop?`${num(pop)} ${u.ppl} (2009, ${u.cen})`:null)}
  q=k==='bishkek'?`${name} ${L==='en'?'District, Bishkek':L==='ru'?'район Бишкек':'району Бишкек'}`:`${name} ${L==='en'?'District':L==='ru'?'район':'району'}`}
 else if(ty==='ct'){name=t.ct[i];kind=u.tC;const d=(I.CT[k]||[])[i];if(d){row(u.popY,`${num(d[0])} ${u.ppl} (${d[1]})`);row(u.city,d[2])}q=name.replace(/ \(.*\)$/,'')}
 else if(ty==='r'){name=t.r[i];kind=u.tR;const d=(I.R[k]||[])[i];if(d){row(u.lenT,d[0]?num(d[0])+' '+u.km:null);row(u.lenK,d[1]?num(d[1])+' '+u.km:null);row(u.into,I.INTO[d[2]][LI()])}q=name.replace(/ \(.*\)$/,'')+(L==='en'?' river':L==='ru'?' река':' дарыясы')}
 else if(ty==='l'){name=t.l[i];kind=u.tL;const d=((I.L[L]||{})[k]||[])[i];text=d||'';q=name}
 else if(ty==='e'){name=t.e[i];kind=u.tE;const d=(I.E[k]||[])[i];if(d){row(u.cap,d[0]!=null?num(d[0],d[0]%1?1:0)+' '+u.mw:null);row(u.built,d[1]||u.plan);row(u.river,d[2]?(L==='en'?I.RIVEN[d[2]]||d[2]:d[2]):null)}q=name.replace(/ \(.*\)$/,'')}
 else if(ty==='p'){const [n,y,x]=t.p[i];name=n;kind=u.tP;row(u.bioK,y);text=x;q=n}
 row(u.inOb,t.n);
 return `<div class="dbody icard"><p class="snum">${esc(kind)}</p><h2>${esc(name)}</h2>${regMap(k)}
 ${text?`<p class="dlead">${esc(text)}</p>`:''}
 <dl class="irows">${rows.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
 ${rows.length<2&&!text?`<p class="dlead">${esc(u.noData)}</p>`:''}
 <a class="tbtn red" href="${wiki(q)}" target="_blank" rel="noopener"><span>${esc(u.more)}</span>${ico('out')}</a></div>`}

/* ---------- burst (circle reveal from the click point) ---------- */
let lastXY=[innerWidth/2,innerHeight/2];
document.addEventListener('pointerdown',e=>{lastXY=[e.clientX,e.clientY]},true);
const burst=$('#burst');
function burstThen(fn){if(RM){fn();return}const [x,y]=lastXY;burst.style.setProperty('--x',x+'px');burst.style.setProperty('--y',y+'px');burst.className='';void burst.offsetWidth;burst.className='go';setTimeout(fn,330);setTimeout(()=>{burst.className='go out'},560);setTimeout(()=>{burst.className=''},1000)}

/* ---------- 3D ring of monuments ---------- */
const RN=ORDER.length,STEP=360/RN,ring=$('#ring'),ringc=$('#ringc');let RR=600,front=-1;
const ERA_BG={anc:'#16222C',mid:'#3A1219',new:'#2B2315'};
const ringOn=()=>!RM;
function layoutRing(){const w=innerWidth<720?150:innerWidth<1100?190:230;RR=Math.round(w/2/Math.tan(Math.PI/RN))+24;ringc.style.setProperty('--w',w+'px');
 $$('#ringc .rc').forEach((c,i)=>{c.style.transform=ringOn()?`rotateY(${i*STEP}deg) translateZ(${RR}px)`:''});
 ring.classList.toggle('flat',!ringOn());ring.style.height=ringOn()?`${100+RN*22}vh`:'';front=-1;ringFx()}
function ringFx(){if(!ringOn()){if(front<0)setFront(0);return}const r=ring.getBoundingClientRect(),span=ring.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-r.top/(span||1)));
 const rot=p*(RN-1)*STEP;ringc.style.transform=`translateZ(${-RR}px) rotateY(${-rot}deg)`;
 $$('#ringc .rc').forEach((c,i)=>{const d=((i*STEP-rot)%360+540)%360-180,a=Math.abs(d);c.style.opacity=a>100?0:Math.max(.12,1-a/110).toFixed(3);c.classList.toggle('rfront',a<STEP/2)});
 const f=Math.round(rot/STEP);if(f!==front)setFront(f)}
function setFront(f){front=f;const id=ORDER[f],p=S(id),u=U();ring.style.setProperty('--bg',ERA_BG[C[id].era]||'#16222C');
 const box=$('#rinfo');box.classList.add('swap');setTimeout(()=>{box.innerHTML=`<p class="snum">${NUM[id]} / ${RN}, ${esc(regName(p.r))}</p><h3>${esc(short(p.n))}</h3><p class="rd">${esc(p.d)}</p><button class="tbtn red" data-open="${id}"><span>${esc(u.more)}</span>${ico('arrow')}</button>`;box.classList.remove('swap')},RM?0:140)}
function renderRing(){ringc.innerHTML=ORDER.map((id,i)=>`<button class="rc" data-i="${i}" data-id="${id}" aria-label="${esc(S(id).n)}">${pic(id,'',true,'','240px')}<span>${esc(short(S(id).n))}</span></button>`).join('');layoutRing()}
ringc.addEventListener('click',e=>{const c=e.target.closest('.rc');if(!c)return;const i=+c.dataset.i;
 if(!ringOn()||i===front){burstThen(()=>openDr(siteDr(c.dataset.id)));return}
 const y=ring.offsetTop+(i/(RN-1))*(ring.offsetHeight-innerHeight);scrollTo({top:y,behavior:'smooth'})});
$('#rinfo').addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o)burstThen(()=>openDr(siteDr(o.dataset.open)))});

/* ---------- 3D chest ---------- */
const box=$('#box'),cst=$('#cstage');let rx=-16,ry=-32,drag=null,copen=false,factI=0;
const setBox=()=>{box.style.transform=`rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`};
cst.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,rx,ry];cst.setPointerCapture(e.pointerId);cst.classList.add('grab');box.classList.add('nodur')});
cst.addEventListener('pointermove',e=>{if(!drag)return;ry=drag[3]+(e.clientX-drag[0])*.45;rx=Math.max(-60,Math.min(20,drag[2]-(e.clientY-drag[1])*.3));setBox()});
const endDrag=()=>{drag=null;cst.classList.remove('grab');box.classList.remove('nodur')};
cst.addEventListener('pointerup',endDrag);cst.addEventListener('pointercancel',endDrag);
let chestVis=false,idleOn=false;
function idle(){if(!chestVis||RM){idleOn=false;return}if(!drag&&!copen){ry+=.12;setBox()}requestAnimationFrame(idle)}
const startIdle=()=>{if(idleOn||!chestVis||RM)return;idleOn=true;requestAnimationFrame(idle)};
if('IntersectionObserver' in window)new IntersectionObserver(es=>{chestVis=es[es.length-1].isIntersecting;startIdle()}).observe(cst);else{chestVis=true}
function fillChest(){const ids=ORDER.filter(id=>S(id).f&&S(id).f.length),id=ids[factI%ids.length],p=S(id),u=U();
 $('#ins').innerHTML=`${pic(id,'',false,'','(max-width: 820px) 90vw, 420px')}<div><b>${esc(short(p.n))}</b><p>${esc(p.f[(factI>>1)%p.f.length])}</p><button class="tlink" data-go="${id}"><span>${esc(u.onMap)}</span></button></div>`}
function openChest(){copen=true;box.classList.add('open');ry=((ry%360)+360)%360;ry=ry>180?ry-360:ry;rx=-14;box.classList.remove('nodur');setBox();setTimeout(()=>{ry=-18;setBox()},20);$('#copen span').textContent=U().chestClose}
function closeChest(){copen=false;box.classList.remove('open');$('#copen span').textContent=U().chestOpen}
$('#copen').addEventListener('click',()=>copen?closeChest():openChest());
$('#cnext').addEventListener('click',()=>{factI=(factI+1+Math.floor(Math.random()*5))%997;if(copen){closeChest();setTimeout(()=>{fillChest();openChest()},RM?0:650)}else{fillChest();openChest()}});
$('#ins').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)toMap(g.dataset.go)});
factI=Math.floor(Math.random()*19);box.style.setProperty('--orn',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path fill='#F2B33D' d='${ORNT}'/></svg>`)}")`);setBox();startIdle();

/* ---------- stagger indexes ---------- */
function stg(){$$('.stg').forEach(p=>[...p.children].forEach((c,i)=>c.style.setProperty('--i',i)))}

/* ---------- water: rivers and hydropower ---------- */
const WU=()=>WA.UI[L],LX=()=>({ky:0,ru:1,en:2})[L];
const wst={tab:'r',f:'all',hl:null};
const RV=id=>WA.R.find(r=>r.id===id),HP=id=>WA.E.find(e=>e.id===id);
const STL=s=>({op:WU().stOp,con:WU().stCon,plan:WU().stPlan})[s];
const intoTxt=k=>{const a=(OB.INFO.INTO[k]||WA.INTO2[k]);return a?a[LX()]:''};
function wBase(sel){return `${M.regions.map(r=>`<path class="wrg" d="${r.d}"/>`).join('')}<path class="wlk" d="${M.lake}"/>`+
 WA.R.map(r=>`<path class="wrv${sel&&sel.r===r.id?' on':''}" data-r="${r.id}" d="${WA.geo.rp[r.id]}"/>`).join('')}
function wPins(sel,all){return WA.E.map(e=>{const [x,y]=WA.geo.ep[e.id],k=Math.max(5,Math.min(13,Math.sqrt(e.mw)*0.55+4));return (all||sel&&sel.e===e.id)?`<g class="wpin ${e.st}${sel&&sel.e===e.id?' on':''}" data-e="${e.id}" transform="translate(${x} ${y})"><rect x="${-k/2}" y="${-k/2}" width="${k}" height="${k}" transform="rotate(45)"/></g>`:''}).join('')}
function drawW(){const sv=$('#wmap');sv.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);
 sv.innerHTML=wBase(wst.hl&&wst.hl.r?{r:wst.hl.r}:null)+`<g class="wpins">${wPins(wst.hl,true)}</g>`;
 sv.classList.toggle('etab',wst.tab==='e');
 $$('#wmap .wpin').forEach(g=>g.classList.toggle('dim',wst.tab==='e'&&wst.f!=='all'&&!g.classList.contains(wst.f)));
 if(wst.hl&&wst.hl.e){const g=$(`#wmap .wpin[data-e="${wst.hl.e}"]`);if(g)g.parentNode.appendChild(g)}}
function renderWater(){const u=WU(),l=LX();
 $('#wstats').innerHTML=u.wk.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('');
 $$('[data-wt]').forEach(b=>b.setAttribute('aria-selected',b.dataset.wt===wst.tab));
 $('#wfil').innerHTML=wst.tab==='e'?[['all',u.all],['op',u.stOp],['con',u.stCon],['plan',u.stPlan]].map(([k,t])=>`<button data-wf="${k}" aria-pressed="${wst.f===k}">${esc(t)}<i>${k==='all'?WA.E.length:WA.E.filter(e=>e.st===k).length}</i></button>`).join(''):'';
 const rows=wst.tab==='r'?[...WA.R].sort((a,b)=>(b.len||0)-(a.len||0)).map(r=>`<li><button data-wr="${r.id}"${IMG['r_'+r.id]?` class="hasph" style="--ph:url('${esc(IMG['r_'+r.id].src)}')"`:''}><span class="wn">${esc(r.n[l])}</span><span class="wm">${r.len?num(r.len)+' '+OU().km:'—'}</span><span class="wo">${esc(r.obl.map(k=>OT(k).n.replace(/ (облусу|область|Region)$/,'').replace(/^Город /,'г. ')).join(', '))}</span></button></li>`)
  :WA.E.filter(e=>wst.f==='all'||e.st===wst.f).sort((a,b)=>b.mw-a.mw).map(e=>`<li><button data-we="${e.id}"${(IMG['e_'+e.id]||IMG['r_'+e.river])?` class="hasph" style="--ph:url('${esc((IMG['e_'+e.id]||IMG['r_'+e.river]).src)}')"`:''}><span class="wn">${esc(e.n[l])}</span><span class="wm">${num(e.mw,e.mw%1?1:0)} ${esc(OU().mw)}</span><span class="wo"><i class="sd ${e.st}"></i>${esc(STL(e.st))}${e.y?', '+esc(e.y):''}</span></button></li>`);
 $('#wlist').innerHTML=rows.join('');
 $('#wleg').innerHTML=wst.tab==='e'?['op','con','plan'].map(k=>`<span><i class="sd ${k}"></i>${esc(STL(k))}</span>`).join(''):'';
 drawW()}
const wPhoto=(...keys)=>{for(const k of keys){const i=IMG[k];if(i)return `<figure class="wph"><img src="${esc(i.src)}" alt=""><figcaption>${i.page?`<a href="${esc(i.page)}" target="_blank" rel="noopener">${esc(i.credit)}</a>`:esc(i.credit||'')}</figcaption></figure>`}return ''};
function wMini(sel){return `<svg class="wmini" viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true">${wBase(sel)}${wPins(sel,!!sel.r)}</svg>`}
function riverCard(id){const r=RV(id),u=WU(),l=LX(),rows=[];const row=(a,b)=>{if(b!=null&&b!=='')rows.push([a,b])};
 row(u.len,r.len?num(r.len)+' '+OU().km:null);row(u.lenKG,r.kg?num(r.kg)+' '+OU().km:null);row(u.basin,r.bas?num(r.bas)+' '+OU().km+'²':null);row(u.source,r.src[l]);row(u.mouth,intoTxt(r.into));row(u.flows,r.obl.map(k=>OT(k).n).join(', '));
 const hs=WA.E.filter(e=>e.river===id);
 return `${wPhoto('r_'+id)}<div class="dbody icard"><p class="snum">${esc(u.river)}</p><h2>${esc(r.n[l])}</h2>${wMini({r:id})}<p class="dlead">${esc(r.t[l])}</p>
 <dl class="irows">${rows.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
 ${hs.length?`<div class="dsec"><h4>${esc(u.onRiver)}</h4><p class="rel">${hs.map(e=>`<button class="tlink" data-we="${e.id}"><span>${esc(e.n[l])}, ${num(e.mw,e.mw%1?1:0)} ${esc(OU().mw)}</span></button>`).join('')}</p></div>`:''}
 <p style="margin-top:32px"><a class="tbtn red" href="${wiki(r.n[l].replace(/ \(.*\)$/,'')+(L==='en'?' river':L==='ru'?' река':' дарыясы'))}" target="_blank" rel="noopener"><span>${esc(OU().more)}</span>${ico('out')}</a></p></div>`}
function hpCard(id){const e=HP(id),u=WU(),l=LX(),rows=[];const row=(a,b)=>{if(b!=null&&b!=='')rows.push([a,b])};
 row(u.status,STL(e.st));row(u.cap,num(e.mw,e.mw%1?1:0)+' '+OU().mw);row(u.cap2,e.mw2?num(e.mw2)+' '+OU().mw:null);row(u.gen,e.gw?nrange(e.gw)+' '+u.bn:null);row(u.years,e.y);row(u.dam,e.h?num(e.h)+' '+u.mU:null);row(u.res,e.res?num(e.res,e.res%1?1:0)+' '+OU().km+'³':null);row(u.where,OT(e.obl).n);
 return `${wPhoto('e_'+id,e.river?'r_'+e.river:'')}<div class="dbody icard"><p class="snum">${esc(OU().tE)}</p><h2>${esc(e.n[l])}</h2>${wMini({e:id})}<p class="dlead">${esc(e.t[l])}</p>
 <dl class="irows">${rows.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}${e.river?`<div><dt>${esc(u.river)}</dt><dd><button class="tlink" data-wr="${e.river}"><span>${esc(RV(e.river).n[l])}</span></button></dd></div>`:''}</dl>
 <a class="tbtn red" href="${wiki(e.n[l])}" target="_blank" rel="noopener"><span>${esc(OU().more)}</span>${ico('out')}</a></div>`}
$('.wtabs').addEventListener('click',e=>{const b=e.target.closest('[data-wt]');if(!b)return;wst.tab=b.dataset.wt;wst.f='all';wst.hl=null;renderWater();stg()});
$('#wfil').addEventListener('click',e=>{const b=e.target.closest('[data-wf]');if(!b)return;wst.f=b.dataset.wf;renderWater()});
const wOpen=(t,id)=>burstThen(()=>openDr(t==='r'?riverCard(id):hpCard(id)));
$('#wlist').addEventListener('click',e=>{const r=e.target.closest('[data-wr]'),h=e.target.closest('[data-we]');if(r)wOpen('r',r.dataset.wr);else if(h)wOpen('e',h.dataset.we)});
['mouseover','focusin'].forEach(ev=>$('#wlist').addEventListener(ev,e=>{const r=e.target.closest('[data-wr]'),h=e.target.closest('[data-we]');const n=r?{r:r.dataset.wr}:h?{e:h.dataset.we}:null;if(n&&JSON.stringify(n)!==JSON.stringify(wst.hl)){wst.hl=n;drawW()}}));
$('#wmap').addEventListener('click',e=>{const p=e.target.closest('[data-e]'),r=e.target.closest('[data-r]');if(p)wOpen('e',p.dataset.e);else if(r)wOpen('r',r.dataset.r)});
$('#wmap').addEventListener('mouseover',e=>{const p=e.target.closest('[data-e]'),r=e.target.closest('[data-r]');const n=p?{e:p.dataset.e}:r?{r:r.dataset.r}:null;if(n&&JSON.stringify(n)!==JSON.stringify(wst.hl)){wst.hl=n;drawW()}});
$('#drc').addEventListener('click',e=>{const r=e.target.closest('[data-wr]'),h=e.target.closest('[data-we]');if(r){$('#drc').innerHTML=riverCard(r.dataset.wr);dr.querySelector('.sheet').scrollTop=0}else if(h){$('#drc').innerHTML=hpCard(h.dataset.we);dr.querySelector('.sheet').scrollTop=0}});

/* ---------- render ---------- */
function renderAll(){const u=U(),tx=T();root.lang=u.lang;document.title='Тарых изи. '+u.title;
 $$('[data-t]').forEach(el=>{const v=u[el.dataset.t];if(typeof v==='string')el.textContent=v});root.classList.toggle('lang-en',L==='en');
 $$('[data-ta]').forEach(el=>{const v=u[el.dataset.ta];if(typeof v==='string')el.setAttribute('aria-label',v)});
 const nav=[['#map-sec',u.nav[0]],['#regions',OU().oblH],['#water',WU().waterH],['#routes',u.nav[1]],['#history',u.nav[2]],['#people',u.nav[3]],['#quiz',u.nav[4]],['#unesco','UNESCO']];
 $('#menu').innerHTML=nav.slice(0,7).map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('');
 $('#mlinks').innerHTML=nav.map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('')+`<div class="lng" role="group">${['ky','ru','en'].map((l,i)=>`<button data-l="${l}">${['Кыргызча','Русский','English'][i]}</button>`).join('')}</div>`;
 $('#flinks').innerHTML=nav.map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('');
 $$('.lng button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 $('#hword').textContent=u.word;
 $('#notes').innerHTML=u.notes.map(([a,b])=>`<p><b>${esc(a)}</b>${esc(b)}</p>`).join('');
 $('#freg').innerHTML=`<option value="all">${esc(u.allReg)}</option>`+['chuy','issyk','naryn','talas','jalal','osh','batken','bishkek'].map(k=>`<option value="${k}">${esc(regName(k))}</option>`).join('');
 $('#fera').innerHTML=[['all',u.eraAll],['anc',u.eraAnc],['mid',u.eraMid],['new',u.eraNew]].map(([v,l])=>`<button data-e="${v}" aria-pressed="false">${esc(l)}</button>`).join('');
 $('#index').innerHTML=ORDER.map(id=>`<button data-id="${id}"><b>${NUM[id]}</b><span>${esc(short(S(id).n))}</span></button>`).join('');
 $('#rtrack').innerHTML=Object.keys(ITS).map(k=>{const [n,d,x]=tx.routes[k];return `<button class="rpan" data-route="${k}"><span class="rpi">${pic(RCOV[k],'')}</span><span class="rpt"><span class="rpm">${esc(d)}, ${ITS[k].length} ${esc(objW(ITS[k].length))}</span><span class="rpn">${esc(n)}</span><span class="rps">${ITS[k].map(id=>esc(short(S(id).n))).join(' / ')}</span><span class="rpgo">${esc(u.routeOpen)}${ico('arrow')}</span></span></button>`}).join('');
 const mq=ORDER.map(id=>`<span>${esc(short(S(id).n))}</span><svg class="orn" viewBox="0 0 100 100"><path d="${ORNT}"/></svg>`).join('');$('#mtrack').innerHTML=mq+mq;
 $('#eras').innerHTML='<i class="eline" id="eline"></i>'+tx.eras.map(([d,tt,x],i)=>{const ph=EPH[i];
  const rel=(REL[i]||[]).length?`<p class="rel">${REL[i].map(id=>`<button class="tlink" data-go="${id}"><span>${esc(short(S(id).n))}</span></button>`).join('')}</p>`:'';
  return `<article class="er${ph?' wp':''}"><p class="ed">${esc(d)}</p><div class="etx"><h3>${esc(tt)}</h3><p>${esc(x)}</p>${rel}</div>${ph?`<figure class="eph">${pic(ph,ph==='hero'?u.heroCap:short(S(ph).n))}<figcaption>${ph==='hero'?esc(u.heroCap):esc(short(S(ph).n))+(im(ph).ai?`. ${esc(u.aiShort)}`:'')}</figcaption></figure>`:''}</article>`}).join('');
 const P=tx.people,wiki=n=>`https://${u.lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(n)}`;
 {const [n,y,x]=P[3];$('#pfeat').innerHTML=`<figure class="pfig"><img ${srcs(IMG.kurmanjan_p)} sizes="(max-width: 820px) 100vw, 40vw" alt="${esc(n)}" loading="lazy"><figcaption>${esc(u.kmCap)}</figcaption></figure><div class="ptx"><p class="yrs">${esc(y)}</p><h3>${esc(n)}</h3><p>${esc(x)}</p><a class="tlink" href="${wiki(n)}" target="_blank" rel="noopener"><span>${esc(u.bio)}</span>${ico('out')}</a></div>`}
 const pItem=pi=>{const [n,y,x]=P[pi],ph=pi===0&&IMG.jusup;return `<article class="pi${ph?' wp':''}">${ph?`<figure><img ${srcs(ph)} sizes="(max-width: 820px) 100vw, 40vw" alt="${esc(n)}" loading="lazy"><figcaption>${esc(md(u.recon))}</figcaption></figure>`:''}<p class="yrs">${esc(y)}</p><h3>${esc(n)}</h3><p>${esc(x)}</p><a class="tlink" href="${wiki(n)}" target="_blank" rel="noopener"><span>${esc(u.bio)}</span>${ico('out')}</a></article>`};
 $('#plist').innerHTML=pItem(0)+`<div class="prest">${[1,2,4,5].map(pItem).join('')}</div>`;
 const UN=u.une;
 $('#ugrid').innerHTML=[['sulaiman',0,'u1'],['burana',1,'u2'],['akbeshim',2,'u3']].map(([id,j,c])=>`<figure class="${c}">${pic(id,UN[j][1])}<figcaption><b>${esc(UN[j][1])}</b>${esc(md(UN[j][0]))}. ${esc(UN[j][2])}${im(id).ai?`. ${esc(u.aiShort)}`:''}</figcaption></figure>`).join('')+
  `<div class="u4"><p><b>${esc(UN[3][1])}</b>${esc(md(UN[3][0]))}. ${esc(UN[3][2])}</p><p><b>${esc(UN[4][1])}</b>${esc(md(UN[4][0]))}. ${esc(UN[4][2])}</p><p class="unote">${esc(u.uneNote)}</p></div>`;
 $('#tipsl').innerHTML=u.tips.map(([h,p])=>`<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('');
 renderRegions();renderWater();renderRing();fillChest();$('#csteps').innerHTML=u.chestSteps.map(x=>`<li>${esc(x)}</li>`).join('');if(copen)$('#copen span').textContent=u.chestClose;buildMap();showSite(false);drawMap();renderQuiz();syncSnd();layoutHero();splitH();layoutRoutes();stg();
 document.dispatchEvent(new CustomEvent('ti:render'));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||b.dataset.l===L)return;L=b.dataset.l;try{localStorage.setItem('tarykh-lang',L)}catch(err){}setLangUrl();renderAll();if(st.entered){stg();$$('.stg,h2.sh,.rv,.sph,.eph,.pfig,.pi figure,.ucol figure,.inter').forEach(el=>el.classList.add('in'))}closeMenu()});
$('#fera').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.era=b.dataset.e;st.it=null;drawMap();const f=ORDER.find(visible);if(f&&!visible(st.cur))select(f,false)});
$('#freg').addEventListener('change',e=>{st.reg=e.target.value;st.it=null;drawMap();const f=ORDER.find(visible);if(f&&!visible(st.cur))select(f,false)});
svg.addEventListener('click',e=>{const pin=e.target.closest('.pin');if(pin){select(pin.dataset.id,true);return}const rg=e.target.closest('.rg');if(rg){if(OB.C[rg.dataset.reg])selObl(rg.dataset.reg,false);st.it=null;st.reg=st.reg===rg.dataset.reg?'all':rg.dataset.reg;drawMap();const f=ORDER.find(visible);if(f&&st.reg!=='all')select(f,false)}});
svg.addEventListener('keydown',e=>{const pin=e.target.closest('.pin');if(pin&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(pin.dataset.id,true)}});
$('#index').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(b.dataset.id,true)});
$('#mright').addEventListener('click',e=>{const s=e.target.closest('[data-step]');if(s){const v=ORDER.filter(visible),list=v.length?v:ORDER,i=list.indexOf(st.cur);select(list[(i+ +s.dataset.step+list.length)%list.length],false);return}const o=e.target.closest('[data-open]');if(o)burstThen(()=>openDr(siteDr(o.dataset.open)))});
$('#rtrack').addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(b)burstThen(()=>openDr(routeDr(b.dataset.route)))});
$('#eras').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)toMap(b.dataset.go)});

/* ---------- menu ---------- */
const mnav=$('#mnav');
function openMenu(){mnav.classList.add('open');mnav.setAttribute('aria-hidden','false');$('#burger').setAttribute('aria-expanded','true');root.style.overflow='hidden';setTimeout(()=>$('#mclose').focus(),50)}
function closeMenu(){if(!mnav.classList.contains('open'))return;mnav.classList.remove('open');mnav.setAttribute('aria-hidden','true');$('#burger').setAttribute('aria-expanded','false');root.style.overflow=''}
$('#burger').addEventListener('click',openMenu);$('#mclose').addEventListener('click',closeMenu);
$('#mlinks').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});

/* ---------- scroll ---------- */
const hdr=$('#hdr'),hero=$('#top'),dark=$('#map-sec');let ticking=false;
function onScroll(){ticking=false;const y=scrollY,hh=hero.offsetHeight;
 hdr.classList.toggle('on-hero',y<hh-70);
 const r=dark.getBoundingClientRect();hdr.classList.toggle('on-dark',y>=hh-70&&r.top<40&&r.bottom>40);
 heroFx();routeFx();eraFx();ringFx();
 let cur='';for(const s of ['ring','map-sec','regions','water','routes','history','people','quiz']){const el=document.getElementById(s);if(el.getBoundingClientRect().top<innerHeight*.4)cur=s}
 $$('#menu a').forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+cur));
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});

/* ---------- intro ---------- */
const intro=$('#intro');
function enter(sound){if(st.entered)return;st.entered=true;if(sound)playSound();
 intro.classList.add('out');root.classList.remove('gated');setTimeout(()=>{intro.style.display='none'},RM?0:1100);
 setTimeout(()=>hero.classList.add('in'),RM?0:350);arm();onScroll();try{document.activeElement.blur()}catch(e){}
 if(deep)setTimeout(()=>{$('#map-sec').scrollIntoView({behavior:'auto'});openDr(siteDr(deep))},RM?0:700);
 else if(h0==='quiz')setTimeout(()=>$('#quiz').scrollIntoView({behavior:'auto'}),RM?0:700)}
$('#enter').addEventListener('click',()=>enter(true));$('#enterMute').addEventListener('click',()=>enter(false));

/* ---------- start ---------- */
const h0=(location.hash||'').slice(1);if(C[h0])st.cur=h0;const deep=C[h0]?h0:null;
renderAll();onScroll();
const onResize=()=>{rescalePins();drawMap()};
addEventListener('resize',()=>{layoutHero();layoutRoutes();layoutRing();onScroll()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{layoutHero();layoutRoutes();onScroll()});
if('ResizeObserver' in window)new ResizeObserver(onResize).observe(svg);else addEventListener('resize',onResize);
try{$('#enter').focus({preventScroll:true})}catch(e){}

/* ---------- API for extension modules ---------- */
window.TI={get L(){return L},U,T,S,OU,OT,WU,LX,esc,ico,pic,short,num,regName,ORDER,NUM,ITS,RCOV,REL,EPH,
 openDr,closeDr,burstThen,toMap,select,selObl,siteDr,routeDr,riverCard,hpCard,itemCard,wiki,RM,st,
 setLang:l=>{const b=document.querySelector(`[data-l="${l}"]`);if(b)b.click()},drawMap,renderQuiz};
document.dispatchEvent(new CustomEvent('ti:ready'));
}
