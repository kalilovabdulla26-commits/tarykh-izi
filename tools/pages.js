#!/usr/bin/env node
/*
 * Тарых изи: бардык барактарды жасайт.
 *   node tools/pages.js
 * - бөлүмдөрдүн барактары (/history/, /geography/ ...) — мазмунун js/site.js толтурат;
 * - ар бир эстелик (/jer/<id>/) жана облус (/oblus/<id>/) үчүн статикалык барак 3 тилде;
 * - 404.html, sitemap.xml, robots.txt.
 * data.js же js/data2.js өзгөргөндөн кийин кайра иштетиңиз.
 */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..');
const BASE = 'https://tarykh-izi.vercel.app';
const LANGS = ['ky', 'ru', 'en'];
const V = Date.now().toString(36);

const { D, OB, IMG, WA } = new Function(fs.readFileSync(path.join(dir, 'data.js'), 'utf8') + ';return {D,OB,IMG,WA};')();
const { D2 } = new Function(fs.readFileSync(path.join(dir, 'js/data2.js'), 'utf8') + ';return {D2};')();
const { D3 } = new Function(fs.readFileSync(path.join(dir, 'js/data3.js'), 'utf8') + ';return {D3};')();
new Function('OB', fs.readFileSync(path.join(dir, 'js/persons.js'), 'utf8'))(OB);

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const short = n => n.replace(/ \(.*\)$/, '');
const pre = l => (l === 'ky' ? '' : '/' + l);
const num = (v, l, d = 0) => v == null ? '' : Number(v).toLocaleString(l === 'en' ? 'en-US' : 'ru-RU', { minimumFractionDigits: d, maximumFractionDigits: d });
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const webp = (src, w) => src.replace(/^img\/(.+)\.jpg$/, `/img/w/$1-${w}.webp`);
const img = (key, alt, sz, eager) => { const i = IMG[key]; if (!i) return ''; const j = /^img\/.+\.jpg$/.test(i.src);
  return `<img ${j ? `src="${webp(i.src, 1200)}" srcset="${webp(i.src, 480)} 480w, ${webp(i.src, 1200)} 1200w" sizes="${sz || '100vw'}"` : `src="/${esc(i.src)}"`} alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${i.pos ? ` style="object-position:${esc(i.pos)}"` : ''}>`; };
const ai = (key, l) => IMG[key] && IMG[key].ai ? `<span class="ai">${esc(D2.ui[l].aiNote)}</span>` : '';
const I = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>', out: '<path d="M9 6h9v9M18 6L6 18"/>',
  heart: '<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/>',
  spk: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
  pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const gmaps = ll => `https://www.google.com/maps/dir/?api=1&destination=${ll.join(',')}`;
const UNESCO = { sulaiman: 'https://whc.unesco.org/en/list/1230/', burana: 'https://whc.unesco.org/en/list/1442/', akbeshim: 'https://whc.unesco.org/en/list/1442/', nevaket: 'https://whc.unesco.org/en/list/1442/' };
const LN = { ky: 'Кыр', ru: 'Рус', en: 'Eng' };
const home = l => (l === 'ky' ? '/' : '/?lang=' + l);
const sec = (p, l) => p + (l === 'ky' ? '' : '?lang=' + l);

const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;800&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap">';
const CHROME = `<div id="sp" class="panel" hidden role="dialog" aria-modal="true" aria-label="Search"><div class="pin"><div class="phd"><label class="vh" for="srI">Search</label><input id="srI" type="search" autocomplete="off"><button class="tb pclose" aria-label="Close"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><ol id="srL"></ol></div></div>
<div id="mp" class="panel" hidden role="dialog" aria-modal="true" aria-label="Menu"><div class="pin"></div></div>
<div id="dr" hidden role="dialog" aria-modal="true"><div class="dsh"><button class="tb dx" aria-label="Close"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div id="drc"></div></div></div>`;
const SCRIPTS = extra => `<script src="/data.js?v=${V}" defer></script><script src="/js/data2.js?v=${V}" defer></script><script src="/js/data3.js?v=${V}" defer></script><script src="/js/persons.js?v=${V}" defer></script><script src="/js/sanjyra.js?v=${V}" defer></script><script src="/js/site.js?v=${V}" defer></script>${extra || ''}`;

const INTRO = `<div id="intro" class="intro" role="dialog" aria-modal="true" aria-label="Тарых изи"><div class="ibg" aria-hidden="true"></div><div class="iin"><p class="ilogo">Тарых изи</p><p class="iword" aria-hidden="true">${[...'КЫРГЫЗСТАН'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</p><p class="itag">Миңдеген жылдардын тарыхы. Бир элдин мурасы.</p></div><div class="ibtns"><button class="ib1" data-isnd>Комуз менен кирүү</button><button class="ib2" data-iskip>Өткөрүү</button></div></div><script>try{if(sessionStorage.getItem('tarykh-intro'))document.getElementById('intro').remove();else document.documentElement.classList.add('intro-on')}catch(e){}</script>`;
function head({ l, title, desc, canon, alts, og, noindex }) {
  return `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${BASE}${canon}">`}
${(alts || []).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${BASE}${u}">`).join('')}
<meta property="og:site_name" content="Тарых изи"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${BASE}/${og || 'img/og.jpg'}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F7F5F0"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${FONTS}<link rel="stylesheet" href="/css/ds.css?v=${V}">
</head>`;
}

/* ---------- section pages ---------- */
const SECTIONS = { home: '/', history: '/history/', people: '/people/', quiz: '/quiz/', geography: '/geography/', regions: '/regions/', map: '/map/', culture: '/culture/', places: '/places/', routes: '/routes/', tours: '/tours/', voice: '/voice/', guess: '/guess/', passport: '/passport/', numbers: '/numbers/', thennow: '/thennow/', sanjyra: '/sanjyra/', modern: '/modern/' };
const DESC = {
  home: 'Кыргызстандын тарыхы, географиясы, маданияты жана тарыхый жерлери: интерактивдүү карта, маршруттар жана тест. Кыргызча, орусча, англисче.',
  history: 'Кыргыз элинин тарыхы: коло доорунан эгемендүүлүккө чейин 15 доор.',
  people: 'Кыргызстандын тарыхындагы инсандар жана ар бир облустан чыккан белгилүү адамдар.',
  quiz: 'Кыргызстандын тарыхы жана эстеликтери боюнча тест жана «Тарых сандыгы».',
  geography: 'Кыргызстандын географиясы: облустар, дарыялар жана ГЭСтер.',
  regions: 'Кыргызстандын 7 облусу жана 2 шаары: аянты, калкы, райондору, дарыялары жана белгилүү инсандары.',
  map: 'Кыргызстандын тарыхый жерлеринин интерактивдүү картасы.',
  culture: 'Кыргыз маданияты: «Манас» эпосу, боз үй, акындык өнөр, кийиз, ак калпак, көк бөрү жана комуз.',
  places: 'Кыргызстандын 19 тарыхый жери жана ЮНЕСКОнун Бүткүл дүйнөлүк мурасы.',
  routes: 'Кыргызстандын тарыхый жерлери боюнча 5 даяр маршрут жана саякатчыга кеңештер.',
  tours: '3D-экскурсия: Бурана мунарасы, Таш-Рабат жана Манас күмбөзү ар тараптан.',
  voice: 'Тарыхтын үнү: Кыргызстандын эстеликтеринин тарыхын кыргызча, орусча жана англисче угуңуз.',
  guess: 'Жерди тап: сүрөт жана кеңештер боюнча Кыргызстандын тарыхый жерлерин табуу оюну.',
  passport: 'Изилдөөчүнүн паспорту: окулган ар бир жер үчүн мөөр жана жетишкендиктер.',
  numbers: 'Тарых сандарда: эстеликтер, доорлор, облустар, дарыялар жана ГЭСтер боюнча интерактивдүү статистика.',
  sanjyra: 'Санжыра: кыргыз урууларынын дарагы — оң канат, сол канат, ичкилик; урууңду тап жана жети атаңды жаз.',
  modern: 'Үркүндөн бүгүнкүгө: 1916–2021-жылдардагы Кыргызстандын негизги тарыхый окуялары.',
  thennow: 'Анда жана азыр: тарыхый жерлердин архивдик жана азыркы сүрөттөрүн салыштыруу.',
};
function sectionPage(k) {
  const u = D2.ui.ky, p = SECTIONS[k];
  const title = k === 'home' ? 'Тарых изи — Кыргызстан' : `${u.pages[k] || D3.ui.ky.pages[k]} — Тарых изи`;
  const alts = [['ky', p], ['ru', p + '?lang=ru'], ['en', p + '?lang=en'], ['x-default', p]];
  const nos = k === 'places' || k === 'map' || k === 'home' ? `<noscript><div class="w sec"><h1>${esc(u.pages.places)}</h1><ul>${Object.keys(D.common).map(id => `<li><a href="/jer/${id}/">${esc(short(D.tx.ky.sites[id].n))}</a> — ${esc(D.tx.ky.sites[id].t)}</li>`).join('')}</ul></div></noscript>`
    : k === 'regions' || k === 'geography' ? `<noscript><div class="w sec"><ul>${Object.keys(OB.C).map(r => `<li><a href="/oblus/${r}/">${esc(OB.tx.ky[r].n)}</a></li>`).join('')}</ul></div></noscript>` : '';
  return `${head({ l: 'ky', title, desc: DESC[k], canon: p, alts })}
<body data-page="${k}" id="top">${k === 'home' ? INTRO : ''}<a class="skip" href="#main">Мазмунга өтүү</a>
<header id="hdr"></header>
<main id="main">${nos}</main>
<footer id="ftr"></footer>
${CHROME}
${SCRIPTS()}
</body></html>`;
}

/* ---------- place pages ---------- */
function sitePage(id, l) {
  const c = D.common[id], t = D.tx[l].sites[id], u = D.tx[l].ui, x = D2.ui[l], ll = D2.ll[id];
  const nm = short(t.n), reg = u.regions[c.r], regKey = OB.C[c.r] ? c.r : null;
  const names = LANGS.map(k => `<li lang="${k}"><span>${LN[k]}</span>${esc(short(D.tx[k].sites[id].n))}</li>`).join('');
  const near = Object.keys(D2.ll).filter(k => k !== id).map(k => [k, hav(ll, D2.ll[k])]).sort((a, b) => a[1] - b[1]).slice(0, 3);
  const src = [];
  if (UNESCO[id]) src.push(['UNESCO World Heritage Centre', UNESCO[id]]);
  [['ky', 'Википедия (кырг.)'], ['ru', 'Википедия (рус.)'], ['en', 'Wikipedia (EN)']].forEach(([k, n]) => src.push([n, `https://${k}.wikipedia.org/w/index.php?search=${encodeURIComponent(short(D.tx[k].sites[id].n))}`]));
  const L2 = { ky: ['Тарыхы', 'Уламыш', 'Уламыш: тарыхый далил эмес', 'Кызыктуу фактылар', 'Кантип барса болот', 'Аталышы үч тилде', 'Жакын жерлер', 'Булактар', 'Мезгили', 'Облусу', 'Кайда', 'Координаттар', 'болжолдуу', 'Угуу', 'Токтотуу', 'Бөлүшүү', 'Шилтеме көчүрүлдү', 'Картадан ачуу', 'Жол көрсөтүү', 'Бул браузерде тандалган тилде үн жок.'],
    ru: ['История', 'Легенда', 'Легенда: не исторический факт', 'Интересные факты', 'Как добраться', 'Название на трёх языках', 'Рядом', 'Источники', 'Период', 'Область', 'Где', 'Координаты', 'приблизительно', 'Слушать', 'Остановить', 'Поделиться', 'Ссылка скопирована', 'Открыть на карте', 'Построить маршрут', 'В этом браузере нет голоса для выбранного языка.'],
    en: ['History', 'Legend', 'Legend: not a historical fact', 'Interesting facts', 'Getting there', 'Name in three languages', 'Nearby', 'Sources', 'Period', 'Region', 'Where', 'Coordinates', 'approximate', 'Listen', 'Stop', 'Share', 'Link copied', 'Open on the map', 'Get directions', 'This browser has no voice for the chosen language.'] }[l];
  const crumbs = `<nav class="crumb" aria-label="breadcrumb"><a href="${home(l)}">${esc(x.nav[0][1])}</a> / <a href="${sec('/places/', l)}">${esc(x.pages.places)}</a> / <span>${esc(nm)}</span></nav>`;
  const body = `<article class="obj">
<figure class="ohero">${img(id, nm, '100vw', true)}${ai(id, l)}</figure>
<div class="w ow">${crumbs}
<div class="omain"><p class="meta">${esc(reg)} · ${esc(t.d)}${c.u ? ' · UNESCO' : ''}</p><h1>${esc(nm)}</h1><p class="olead">${esc(t.t)}</p>
<section class="osec" data-read><h2>${L2[0]}</h2><p>${esc(t.h)}</p></section>
${t.l ? `<section class="osec"><h2>${L2[1]}</h2><span class="legm">${L2[2]}</span><p class="leg">${esc(t.l)}</p></section>` : ''}
<section class="osec" data-read><h2>${L2[3]}</h2><ul>${t.f.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
<section class="osec"><h2>${L2[4]}</h2><p>${esc(t.v)}</p></section>
<section class="osec"><h2>${L2[5]}</h2><ul class="names">${names}</ul></section>
<section class="osec"><h2>${L2[7]}</h2><ul class="src">${src.map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul></section></div>
<aside class="oside"><dl class="rows"><div><dt>${L2[8]}</dt><dd>${esc(t.d)}</dd></div><div><dt>${L2[9]}</dt><dd>${regKey ? `<a href="${pre(l)}/oblus/${regKey}/">${esc(reg)}</a>` : esc(reg)}</dd></div><div><dt>${L2[10]}</dt><dd>${esc(t.loc)}</dd></div><div><dt>${L2[11]}</dt><dd>${ll[0].toFixed(3)}° N, ${ll[1].toFixed(3)}° E <span class="mut">(${L2[12]})</span></dd></div></dl>
<div class="oacts"><a class="btn" href="${gmaps(ll)}" target="_blank" rel="noopener">${ico('pin')}${L2[18]}</a><a class="obtn" href="${sec('/map/', l)}#${id}">${L2[17]}</a><button class="obtn" data-fav="${id}" aria-pressed="false">${ico('heart')}<span data-on="${esc(x.favDel)}" data-off="${esc(x.favAdd)}">${esc(x.favAdd)}</span></button><button class="obtn" data-listen data-stop="${L2[14]}" data-novoice="${L2[19]}">${ico('spk')}<span>${L2[13]}</span></button><button class="obtn" data-share data-copied="${L2[16]}">${ico('share')}<span>${L2[15]}</span></button></div></aside>
<section class="osec ogrid"><h2>${L2[6]}</h2><div class="grid3">${near.map(([k, d]) => { const s = D.tx[l].sites[k]; return `<a class="card" href="${pre(l)}/jer/${k}/"><figure class="ph">${img(k, '', '(max-width: 640px) 100vw, 30vw')}${ai(k, l)}</figure><div class="cb"><p class="meta">~${num(Math.round(d), l)} ${x.km} · ${esc(s.d)}</p><h3>${esc(short(s.n))}</h3><p>${esc(s.t)}</p></div></a>`; }).join('')}</div></section>
</div></article>`;
  const ld = { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: nm, description: t.t, geo: { '@type': 'GeoCoordinates', latitude: ll[0], longitude: ll[1] }, address: { '@type': 'PostalAddress', addressRegion: reg, addressCountry: 'KG' }, url: `${BASE}${pre(l)}/jer/${id}/` };
  return staticPage({ l, kind: 'place', title: `${nm} — Тарых изи`, desc: t.t, pathK: `/jer/${id}/`, body, og: IMG[id] && IMG[id].src, ld });
}

/* ---------- region pages ---------- */
function regionPage(k, l) {
  const t = OB.tx[l][k], c = OB.C[k], u = OB.UI[l], x = D2.ui[l], li = { ky: 0, ru: 1, en: 2 }[l];
  const RPH = { batken: 'kanigut', jalal: 'arstanbap', issyk: 'cholpon', naryn: 'tashrabat', osh: 'uzgen', talas: 'manas', chuy: 'burana', bishkek: 'museum', oshc: 'sulaiman' }, ph = RPH[k];
  const tags = (h, a) => a && a.length ? `<section class="osec"><h2>${esc(h)}</h2><ul class="tagl">${a.map(v => `<li><span class="tg">${esc(v)}</span></li>`).join('')}</ul></section>` : '';
  const rivers = WA.R.filter(r => (r.obl || []).includes(k));
  const hpp = WA.E.filter(e => e.obl === k);
  const stats = [[u.area, c.area ? num(c.area, l) : null], [u.popL, c.pop ? num(c.pop, l, 1) : (k === 'oshc' ? u.oshPop : null)], [u.distL, c.dist ? num(c.dist, l) : null], [u.vilL, c.vil ? num(c.vil, l) : null]].filter(v => v[1]);
  const sites = (c.sites || []).filter(id => D.common[id]);
  const crumbs = `<nav class="crumb" aria-label="breadcrumb"><a href="${home(l)}">${esc(x.nav[0][1])}</a> / <a href="${sec('/regions/', l)}">${esc(x.pages.regions)}</a> / <span>${esc(t.n)}</span></nav>`;
  const body = `<article class="obj">
<figure class="ohero">${img(ph, D.tx[l].sites[ph] ? short(D.tx[l].sites[ph].n) : '', '100vw', true)}${ai(ph, l)}</figure>
<div class="w ow">${crumbs}
<div class="omain"><h1>${esc(t.n)}</h1><p class="olead">${esc(t.h)}</p>
<div class="stats ostats">${stats.map(([a, b]) => `<div><b>${esc(b)}</b><span>${esc(a)}</span></div>`).join('')}</div><p class="fs mut">${esc(x.src)}: ${esc(u.popNote)}</p>
${tags(u.districts, t.d)}${tags(u.cities, t.ct)}${tags(u.lakes, t.l)}
${rivers.length ? `<section class="osec"><h2>${esc(u.rivers)}</h2><ul class="tagl">${rivers.map(r => `<li><a href="${sec('/geography/', l)}#r-${r.id}">${esc(r.n[li])}${r.len ? ` · ${num(r.len, l)} ${u.km}` : ''}</a></li>`).join('')}</ul></section>` : tags(u.rivers, t.r)}
${hpp.length ? `<section class="osec"><h2>${esc(u.hes)}</h2><ul class="tagl">${hpp.map(e => `<li><a href="${sec('/geography/', l)}#e-${e.id}">${esc(e.n[li])} · ${num(e.mw, l, e.mw % 1 ? 1 : 0)} ${esc(u.mw)}</a></li>`).join('')}</ul></section>` : tags(u.hes, t.e)}
${t.p && t.p.length ? `<section class="osec"><h2>${esc(u.people)}</h2><ul class="names ppl">${t.p.map(([n, y, d]) => `<li><div><b>${esc(n)}</b> <span class="mut">${esc(y)}</span><p>${esc(d)}</p></div></li>`).join('')}</ul></section>` : ''}</div>
<aside class="oside"><dl class="rows"><div><dt>${esc(u.center)}</dt><dd>${esc(t.c)}</dd></div><div><dt>${esc(u.founded)}</dt><dd>${esc(t.f)}</dd></div></dl><div class="oacts"><a class="btn" href="${sec('/regions/', l)}#${k}">${esc(x.pages.regions)}${ico('arrow')}</a><a class="obtn" href="${sec('/map/', l)}">${esc(x.pages.map)}</a></div></aside>
${sites.length ? `<section class="osec ogrid"><h2>${esc(u.sitesL)}</h2><div class="grid3">${sites.map(id => { const s = D.tx[l].sites[id]; return `<a class="card" href="${pre(l)}/jer/${id}/"><figure class="ph">${img(id, '', '(max-width: 640px) 100vw, 30vw')}${ai(id, l)}</figure><div class="cb"><p class="meta">${esc(s.d)}</p><h3>${esc(short(s.n))}</h3><p>${esc(s.t)}</p></div></a>`; }).join('')}</div></section>` : ''}
</div></article>`;
  return staticPage({ l, kind: 'region', title: `${t.n} — Тарых изи`, desc: (t.h || '').slice(0, 155), pathK: `/oblus/${k}/`, body, og: IMG[ph] && IMG[ph].src });
}

function staticPage({ l, kind, title, desc, pathK, body, og, ld }) {
  const alts = [...LANGS.map(x => [x, pre(x) + pathK]), ['x-default', pathK]];
  return `${head({ l, title, desc, canon: pre(l) + pathK, alts, og })}${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
<body data-page="${kind}" data-static="1" id="top"><a class="skip" href="#main">Skip</a>
<header id="hdr"></header>
<main id="main">${body}</main>
<footer id="ftr"></footer>
${CHROME}
${SCRIPTS(`<script src="/js/page.js?v=${V}" defer></script>`)}
</body></html>`;
}

function write(rel, html) { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
const urls = [];
for (const k of Object.keys(SECTIONS)) { write((SECTIONS[k] === '/' ? '' : SECTIONS[k].slice(1)) + 'index.html', sectionPage(k)); for (const l of LANGS) urls.push(SECTIONS[k] + (l === 'ky' ? '' : '?lang=' + l)); }
for (const l of LANGS) {
  for (const id of Object.keys(D.common)) { if (!D2.ll[id]) continue; write(`${pre(l).slice(1)}/jer/${id}/index.html`.replace(/^\//, ''), sitePage(id, l)); urls.push(`${pre(l)}/jer/${id}/`); }
  for (const k of Object.keys(OB.tx[l])) { if (!OB.C[k]) continue; write(`${pre(l).slice(1)}/oblus/${k}/index.html`.replace(/^\//, ''), regionPage(k, l)); urls.push(`${pre(l)}/oblus/${k}/`); }
}
const nf = LANGS.map(l => ({ ky: ['Мындай барак жок', 'Шилтеме эскирген же катасы бар. Башкы беттен баштаңыз.', 'Башкы бет'], ru: ['Такой страницы нет', 'Ссылка устарела или в ней ошибка. Начните с главной страницы.', 'Главная'], en: ['Page not found', 'The link is out of date or mistyped. Start from the home page.', 'Home'] }[l]));
write('404.html', `${head({ l: 'ky', title: '404 — Тарых изи', desc: nf[0][1], noindex: true })}
<body data-page="nf" data-static="1" id="top"><header id="hdr"></header><main id="main"><section class="w nf"><b>404</b>${LANGS.map((l, i) => `<div lang="${l}"><h1>${nf[i][0]}</h1><p class="mut">${nf[i][1]}</p><p class="acts"><a class="btn" href="${home(l)}">${nf[i][2]}</a></p></div>`).join('')}</section></main><footer id="ftr"></footer>${CHROME}${SCRIPTS()}</body></html>`);
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${BASE}${u.replace(/&/g, '&amp;')}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${BASE}/sitemap.xml\n`);
console.log(`section pages: ${Object.keys(SECTIONS).length}, place/region pages: ${urls.length - Object.keys(SECTIONS).length * 3}, sitemap: ${urls.length}`);
