#!/usr/bin/env node
/*
 * Тарых изи 2.0: ар бир эстелик жана облус үчүн өзүнчө барак (3 тилде),
 * sitemap.xml, robots.txt жана 404.html жасайт.
 *   node tools/pages.js
 * data.js же js/data2.js өзгөргөндөн кийин кайра иштетиңиз.
 */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..');
const BASE = 'https://tarykh-izi.vercel.app';
const LANGS = ['ky', 'ru', 'en'];

const { D, OB, IMG, WA } = new Function(fs.readFileSync(path.join(dir, 'data.js'), 'utf8') + ';return {D,OB,IMG,WA};')();
const { D2 } = new Function(fs.readFileSync(path.join(dir, 'js/data2.js'), 'utf8') + ';return {D2};')();

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const short = n => n.replace(/ \(.*\)$/, '');
const pre = l => (l === 'ky' ? '' : '/' + l);
const loc = l => (l === 'en' ? 'en-US' : 'ru-RU');
const num = (v, l, d = 0) => v == null ? '' : Number(v).toLocaleString(loc(l), { minimumFractionDigits: d, maximumFractionDigits: d });
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const webp = (src, w) => src.replace(/^img\/(.+)\.jpg$/, `/img/w/$1-${w}.webp`);
const img = (key, alt, eager) => { const i = IMG[key]; if (!i) return ''; const j = /^img\/.+\.jpg$/.test(i.src);
  return `<img ${j ? `src="${webp(i.src, 1200)}" srcset="${webp(i.src, 480)} 480w, ${webp(i.src, 1200)} 1200w" sizes="100vw"` : `src="/${esc(i.src)}"`} alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}${i.pos ? ` style="object-position:${esc(i.pos)}"` : ''}>`; };
const ICO = {
  arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  out: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 5.6 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg>',
  spk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
};
const gmaps = ll => `https://www.google.com/maps/dir/?api=1&destination=${ll.join(',')}`;
const UNESCO = { sulaiman: 'https://whc.unesco.org/en/list/1230/', burana: 'https://whc.unesco.org/en/list/1442/', akbeshim: 'https://whc.unesco.org/en/list/1442/', nevaket: 'https://whc.unesco.org/en/list/1442/' };
const LN = { ky: 'Кыр', ru: 'Рус', en: 'Eng' };
const PT = {
  ky: { home: 'Башкы бет', map: 'Карта', regs: 'Облустар', notFound: 'Мындай барак жок', notFoundP: 'Шилтеме эскирген же катасы бар. Башкы беттен же картадан издеп көрүңүз.', allSites: 'Бардык эстеликтер', regPage: 'облусу жөнүндө', city: 'Республикалык шаар' },
  ru: { home: 'Главная', map: 'Карта', regs: 'Области', notFound: 'Такой страницы нет', notFoundP: 'Ссылка устарела или в ней ошибка. Начните с главной страницы или карты.', allSites: 'Все памятники', regPage: 'об области', city: 'Город республиканского значения' },
  en: { home: 'Home', map: 'Map', regs: 'Regions', notFound: 'Page not found', notFoundP: 'The link is out of date or mistyped. Start from the home page or the map.', allSites: 'All monuments', regPage: 'region', city: 'City of national significance' },
};

function shell({ l, title, desc, pathK, body, ogImg, ld }) {
  const alt = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${BASE}${pre(x)}${pathK}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${BASE}${pathK}">`;
  const sw = LANGS.map(x => x === l ? `<b aria-current="true">${LN[x]}</b>` : `<a href="${pre(x)}${pathK}" hreflang="${x}" lang="${x}">${LN[x]}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${pre(l)}${pathK}">${alt}
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${BASE}${pre(l)}${pathK}"><meta property="og:image" content="${BASE}/${ogImg || 'img/og.jpg'}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#090D12"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;800&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap">
<link rel="stylesheet" href="/css/page.css">${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head><body class="pg"><a class="skip" href="#c">${esc(PT[l].home)}</a>
<header class="phdr"><a class="logo" href="${homeUrl(l)}">Тарых изи</a><nav class="pnav" aria-label="Menu"><a href="${l === 'ky' ? '/' : '/?lang=' + l}">${esc(PT[l].home)}</a><a href="${l === 'ky' ? '/' : '/?lang=' + l}#map-sec">${esc(PT[l].map)}</a><a href="${l === 'ky' ? '/' : '/?lang=' + l}#regions">${esc(PT[l].regs)}</a></nav><div class="plng" role="group" aria-label="Language">${sw}</div></header>
<main id="c">${body}</main>
<footer class="pfoot"><p>Тарых изи · ${new Date().getFullYear()}</p></footer>
<script src="/js/page.js" defer></script></body></html>`;
}
const homeUrl = (l, hash) => (l === 'ky' ? '/' : '/?lang=' + l) + (hash ? '#' + hash : '');

function sitePage(id, l) {
  const c = D.common[id], t = D.tx[l].sites[id], u = D.tx[l].ui, x = D2.ui[l], ll = D2.ll[id];
  const nm = short(t.n), reg = u.regions[c.r];
  const names = LANGS.map(k => `<li lang="${k}"><span>${LN[k]}</span>${esc(short(D.tx[k].sites[id].n))}</li>`).join('');
  const near = Object.keys(D2.ll).filter(k => k !== id).map(k => [k, hav(ll, D2.ll[k])]).sort((a, b) => a[1] - b[1]).slice(0, 4);
  const src = [];
  if (UNESCO[id]) src.push(['UNESCO World Heritage Centre', UNESCO[id]]);
  [['ky', 'Википедия (кырг.)'], ['ru', 'Википедия (рус.)'], ['en', 'Wikipedia (EN)']].forEach(([k, n]) => src.push([n, `https://${k}.wikipedia.org/w/index.php?search=${encodeURIComponent(short(D.tx[k].sites[id].n))}`]));
  const regKey = OB.C[c.r] ? c.r : null;
  const body = `<article class="obj">
<figure class="ohero">${img(id, nm, true)}${IMG[id] && IMG[id].ai ? `<figcaption class="ai">${esc(u.aiShort)}</figcaption>` : ''}</figure>
<div class="ow">
<nav class="crumb" aria-label="breadcrumb"><a href="${homeUrl(l)}">${esc(PT[l].home)}</a> / ${regKey ? `<a href="${pre(l)}/oblus/${regKey}/">${esc(reg)}</a>` : esc(reg)} / <span>${esc(nm)}</span></nav>
<h1>${esc(nm)}</h1>
<p class="olead">${esc(t.t)}</p>
<dl class="ometa"><div><dt>${esc(x.period)}</dt><dd>${esc(t.d)}</dd></div><div><dt>${esc(x.region)}</dt><dd>${esc(reg)}</dd></div><div><dt>${esc(x.where)}</dt><dd>${esc(t.loc)}</dd></div>${c.u ? `<div><dt>${esc(u.unesco)}</dt><dd>✓</dd></div>` : ''}</dl>
<div class="dacts"><button class="favb" data-fav="${id}" aria-pressed="false">${ICO.heart}<span data-on="${esc(x.favDel)}" data-off="${esc(x.favAdd)}">${esc(x.favAdd)}</span></button><button class="favb" data-listen data-stop="${esc(x.stop)}" data-novoice="${esc(x.noVoice)}">${ICO.spk}<span>${esc(x.listen)}</span></button><button class="favb" data-share data-copied="${esc(x.copied)}">${ICO.share}<span>${esc(x.share)}</span></button><a class="favb" href="${gmaps(ll)}" target="_blank" rel="noopener">${ICO.pin}<span>${esc(x.route)}</span></a><a class="favb" href="${homeUrl(l, id)}">${ICO.pin}<span>${esc(x.onMap)}</span></a></div>
<section class="osec" data-read><h2>${esc(x.hist)}</h2><p>${esc(t.h)}</p></section>
${t.l ? `<section class="osec"><h2>${esc(u.legend)}</h2><span class="leg-mark">${esc(x.legendMark)}</span><p class="leg">${esc(t.l)}</p></section>` : ''}
<section class="osec" data-read><h2>${esc(x.facts)}</h2><ul>${t.f.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
<section class="osec"><h2>${esc(x.howTo)}</h2><p>${esc(t.v)}</p></section>
<section class="osec"><h2>${esc(x.names)}</h2><ul class="names">${names}</ul></section>
<section class="osec"><h2>${esc(x.coords)}</h2><p>${ll[0].toFixed(3)}° N, ${ll[1].toFixed(3)}° E <small>(${esc(x.approx)})</small></p></section>
<section class="osec"><h2>${esc(x.near)}</h2><ul class="near">${near.map(([k, d]) => `<li><a href="${pre(l)}/jer/${k}/">${img(k, '')}<b>${esc(short(D.tx[l].sites[k].n))}</b><small>~${num(Math.round(d), l)} ${esc(x.km)}</small></a></li>`).join('')}</ul></section>
<section class="osec dsrc"><h2>${esc(x.sources)}</h2><ul>${src.map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul></section>
</div></article>`;
  const ld = { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: nm, description: t.t, geo: { '@type': 'GeoCoordinates', latitude: ll[0], longitude: ll[1] }, address: { '@type': 'PostalAddress', addressRegion: reg, addressCountry: 'KG' }, url: `${BASE}${pre(l)}/jer/${id}/` };
  return shell({ l, title: `${nm} — Тарых изи`, desc: t.t, pathK: `/jer/${id}/`, body, ogImg: IMG[id] && IMG[id].src, ld });
}

function regionPage(k, l) {
  const t = OB.tx[l][k], c = OB.C[k], u = OB.UI[l], x = D2.ui[l], li = { ky: 0, ru: 1, en: 2 }[l];
  const city = k === 'bishkek' || k === 'oshc';
  const list = (h, a) => a && a.length ? `<section class="osec"><h2>${esc(h)}</h2><ul class="chips">${a.map(v => `<li>${esc(v)}</li>`).join('')}</ul></section>` : '';
  const sites = (c.sites || []).filter(id => D.common[id]);
  const rivers = WA.R.filter(r => (r.obl || []).includes(k));
  const hpp = WA.E.filter(e => e.obl === k || (Array.isArray(e.obl) && e.obl.includes(k)));
  const stats = [[u.area, num(c.area, l)], [u.popL, num(c.pop, l, 1)], ...(c.dist ? [[u.distL, num(c.dist, l)]] : []), ...(c.vil ? [[u.vilL, num(c.vil, l)]] : [])];
  const body = `<article class="obj reg">
<figure class="ohero">${img(sites[0], t.n, true)}</figure>
<div class="ow">
<nav class="crumb" aria-label="breadcrumb"><a href="${homeUrl(l)}">${esc(PT[l].home)}</a> / <a href="${homeUrl(l, 'regions')}">${esc(PT[l].regs)}</a> / <span>${esc(t.n)}</span></nav>
<h1>${esc(t.n)}</h1>
<dl class="ometa"><div><dt>${esc(u.center)}</dt><dd>${esc(t.c)}</dd></div><div><dt>${esc(u.founded)}</dt><dd>${esc(t.f)}</dd></div></dl>
<div class="kstats">${stats.map(([a, b]) => `<div><b data-count>${b}</b><span>${esc(a)}</span></div>`).join('')}</div>
<p class="cmpn">${esc(x.statSrc)}: ${esc(u.popNote)}</p>
<section class="osec" data-read><h2>${esc(x.hist)}</h2><p>${esc(t.h)}</p></section>
${list(u.districts, t.d)}${list(u.cities, t.ct)}${list(u.rivers, t.r)}${list(u.lakes, t.l)}${list(u.hes, t.e)}
${rivers.length ? `<section class="osec"><h2>${esc(u.rivers)}, ${esc(u.lenK || 'км')}</h2><ul class="chips">${rivers.map(r => `<li>${esc(r.n[li])}${r.len ? ` · ${num(r.len, l)} км` : ''}</li>`).join('')}</ul></section>` : ''}
${hpp.length ? `<section class="osec"><h2>${esc(u.hes)}</h2><ul class="chips">${hpp.map(e => `<li>${esc(e.n[li])} · ${num(e.mw, l, e.mw % 1 ? 1 : 0)} ${esc(u.mw || 'MW')}</li>`).join('')}</ul></section>` : ''}
${t.p && t.p.length ? `<section class="osec"><h2>${esc(u.people)}</h2><ul class="ppl">${t.p.map(([n, y, d]) => `<li><b>${esc(n)}</b><small>${esc(y)}</small><p>${esc(d)}</p></li>`).join('')}</ul></section>` : ''}
${sites.length ? `<section class="osec"><h2>${esc(u.sitesL)}</h2><ul class="near">${sites.map(id => `<li><a href="${pre(l)}/jer/${id}/">${img(id, '')}<b>${esc(short(D.tx[l].sites[id].n))}</b><small>${esc(D.tx[l].sites[id].d)}</small></a></li>`).join('')}</ul></section>` : ''}
<p class="dacts"><a class="tbtn red" href="${homeUrl(l, 'regions')}"><span>${esc(x.onMap)}</span>${ICO.arrow}</a></p>
</div></article>`;
  return shell({ l, title: `${t.n} — Тарых изи`, desc: (t.h || '').slice(0, 155), pathK: `/oblus/${k}/`, body, ogImg: sites[0] && IMG[sites[0]] && IMG[sites[0]].src });
}

function write(rel, html) { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
const urls = [];
for (const l of LANGS) {
  for (const id of Object.keys(D.common)) { if (!D2.ll[id]) continue; write(`${pre(l).slice(1)}/jer/${id}/index.html`.replace(/^\//, ''), sitePage(id, l)); urls.push(`${pre(l)}/jer/${id}/`); }
  for (const k of Object.keys(OB.tx[l])) { if (!OB.C[k]) continue; write(`${pre(l).slice(1)}/oblus/${k}/index.html`.replace(/^\//, ''), regionPage(k, l)); urls.push(`${pre(l)}/oblus/${k}/`); }
}
// 404
write('404.html', shell({ l: 'ky', title: '404 — Тарых изи', desc: PT.ky.notFoundP, pathK: '/404', body: `<section class="nf"><p class="nfn">404</p>${LANGS.map(l => `<div lang="${l}"><h1>${esc(PT[l].notFound)}</h1><p>${esc(PT[l].notFoundP)}</p><a class="tbtn red" href="${homeUrl(l)}"><span>${esc(PT[l].home)}</span>${ICO.arrow}</a></div>`).join('')}</section>` }).replace(/<link rel="canonical"[^>]*>/, '').replace('<head>', '<head><meta name="robots" content="noindex">'));
// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const home = ['/', '/?lang=ru', '/?lang=en'];
fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...home, ...urls].map(u => `<url><loc>${BASE}${u.replace(/&/g, '&amp;')}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${BASE}/sitemap.xml\n`);
console.log(`pages: ${urls.length}, sitemap: ${urls.length + home.length} urls`);
