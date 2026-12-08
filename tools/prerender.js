#!/usr/bin/env node
/*
 * Тарых изи: index.html'ге кыргызча тексттерди түз жазып коёт.
 * Издөө системалары жана JavaScript иштебеген браузерлер үчүн.
 * data.js өзгөргөндөн кийин иштетиңиз:  node tools/prerender.js
 * Скрипт кайра-кайра иштетсе болот: мурунку текстти жаңысы менен алмаштырат.
 */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..');
const htmlPath = path.join(dir, 'index.html');
const data = fs.readFileSync(path.join(dir, 'data.js'), 'utf8');
const { D, M } = new Function(data + ';return {D,M};')();

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const short = n => n.replace(/ \(.*\)$/, '');
const tx = D.tx.ky, ui = tx.ui;

let html = fs.readFileSync(htmlPath, 'utf8');

// 1. data-t="key" элементтерине (ичинде башка тег жок болсо) текст коюу
let filled = 0;
html = html.replace(/(<(\w+)\b[^>]*\sdata-t="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _old, close) => {
  const v = ui[key];
  if (typeof v !== 'string') return m;
  filled++;
  return open + esc(v) + close;
});

// 2. <noscript> ичиндеги тарыхый жерлердин тизмеси
const list = M.order.map(id => {
  const p = tx.sites[id];
  return `<li><b>${esc(short(p.n))}</b>${esc(p.d)}. ${esc(p.t)}</li>`;
}).join('');
const block = `<h2>${esc(ui.mapH)}</h2><ol>${list}</ol>`;
html = html.replace(/<!--prerender:sites-->[\s\S]*?<!--\/prerender:sites-->/, `<!--prerender:sites-->${block}<!--/prerender:sites-->`);

fs.writeFileSync(htmlPath, html);
console.log(`prerender: ${filled} элемент толтурулду, ${M.order.length} жер тизмеге кошулду`);
