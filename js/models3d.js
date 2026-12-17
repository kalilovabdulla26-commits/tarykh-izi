/* Тарых изи — 3D-экскурсия: Бурана мунарасы, Таш-Рабат, Манас күмбөзү.
   Схемалык реконструкция (Three.js), өлчөмдөр метр менен, болжолдуу. viewer(el) → {load, zoom, reset, view, auto} */
import * as THREE from './vendor/three.module.min.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

/* бышкан кыш: жолдор, кээде оюм тилкеси */
function brick(base, rows = 32, cols = 16, band) {
  return cv(512, 512, (g, w, h) => {
    const rh = h / rows, cw = w / cols;
    g.fillStyle = '#b89a76'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * cw / 2;
      for (let c = -1; c <= cols; c++) {
        const v = rnd() * 22 - 11; g.fillStyle = `rgb(${base[0] + v | 0},${base[1] + v * .8 | 0},${base[2] + v * .6 | 0})`;
        g.fillRect(c * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
      }
    }
    if (band) { // оюм тилкеси: ромбдор жана кайчылаш
      for (const y0 of band) { g.fillStyle = 'rgba(120,80,50,.55)'; g.fillRect(0, y0 * h, w, rh * 3); g.strokeStyle = 'rgba(235,210,170,.8)'; g.lineWidth = 3;
        for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, y0 * h + rh * 1.5); g.lineTo(x + 16, y0 * h + 2); g.lineTo(x + 32, y0 * h + rh * 1.5); g.lineTo(x + 16, y0 * h + rh * 3 - 2); g.closePath(); g.stroke(); } }
    }
  });
}
function stone() {
  return cv(512, 512, (g, w, h) => {
    g.fillStyle = '#7d7569'; g.fillRect(0, 0, w, h);
    let y = 0; while (y < h) { const rh = 22 + rnd() * 26; let x = -rnd() * 30; while (x < w) { const cw = 30 + rnd() * 60, v = rnd() * 40 - 20;
        g.fillStyle = `rgb(${128 + v | 0},${118 + v | 0},${104 + v | 0})`; g.beginPath(); g.roundRect(x + 2, y + 2, cw - 4, rh - 4, 6); g.fill(); x += cw; } y += rh; }
  });
}
function grass() { return cv(256, 256, (g, w, h) => { g.fillStyle = '#8a9a5e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = rnd() * 30 - 15; g.fillStyle = `rgba(${110 + v | 0},${130 + v | 0},${70 + v | 0},.6)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }); }

const mat = (map, rx = 1, ry = 1, o = {}) => { const m = map.clone(); m.needsUpdate = true; m.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: m, roughness: .9, ...o }); };
const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };

/* ---------- Бурана: көп кырдуу таш негиз, сегиз кырдуу цоколь, ичкерген цилиндр ---------- */
function burana() {
  const g = new THREE.Group(), B = brick([176, 132, 92], 40, 18, [.18, .52, .82]);
  const st = mat(stone(), 3, 1);
  const p1 = sh(new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 1.2, 8), st)); p1.position.y = .6; g.add(p1);
  const p2 = sh(new THREE.Mesh(new THREE.CylinderGeometry(6.1, 6.4, 1.4, 8), mat(B, 4, 1))); p2.position.y = 1.9; g.add(p2);
  const oct = sh(new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.3, 4.2, 8), mat(B, 4, 2.4))); oct.position.y = 4.7; g.add(oct);
  const shaft = sh(new THREE.Mesh(new THREE.CylinderGeometry(3.15, 4.4, 17.6, 40, 1), mat(B, 6, 6))); shaft.position.y = 6.8 + 8.8; g.add(shaft);
  const lip = sh(new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.25, .6, 40), mat(B, 6, .3))); lip.position.y = 24.4 - .3; g.add(lip);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2), new THREE.MeshStandardMaterial({ color: 0x2a1f16 })); door.position.set(0, 7.6, 4.32); door.rotation.x = -.065; g.add(door);
  const stair = sh(new THREE.Mesh(new THREE.BoxGeometry(1.6, 6.6, 1.2), mat(B, 1, 2))); stair.position.set(0, 3.3, 6.6); stair.rotation.x = .62; g.add(stair);
  return { g, size: 30, target: 11 };
}

/* ---------- Таш-Рабат: тик бурчтуу таш имарат, ортосунда күмбөз, алдында портал ---------- */
function tashrabat() {
  const g = new THREE.Group(), S = stone(), W = 36, D = 35, H = 5.2;
  const wm = mat(S, 6, 1.2);
  const body = sh(new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [mat(S, 6, 1), mat(S, 6, 1), mat(S, 6, 6), mat(S, 1, 1), wm, wm])); body.position.y = H / 2; g.add(body);
  const drum = sh(new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 2.2, 32), mat(S, 4, .6))); drum.position.y = H + 1.1; g.add(drum);
  const dome = sh(new THREE.Mesh(new THREE.SphereGeometry(5.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat(S, 4, 1.5))); dome.position.y = H + 2.2; g.add(dome);
  for (const [x, z] of [[-11, -10], [11, -10], [-11, 9], [11, 9], [0, -12], [-12, 0], [12, 0]]) {
    const d = sh(new THREE.Mesh(new THREE.SphereGeometry(2.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(S, 2, .6))); d.position.set(x, H, z); g.add(d);
  }
  const portal = sh(new THREE.Mesh(new THREE.BoxGeometry(9, 8.2, 3), mat(S, 2, 1.6))); portal.position.set(0, 4.1, D / 2 + 1.2); g.add(portal);
  const arch = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x1f1a15 })); arch.position.set(0, 3.8, D / 2 + 2.72); g.add(arch);
  const gate = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), arch.material); gate.position.set(0, 1.9, D / 2 + 2.72); g.add(gate);
  return { g, size: 52, target: 4 };
}

/* ---------- Манас күмбөзү: оюмдуу портал, чарчы негиз, конус түрүндөгү күмбөз ---------- */
function manas() {
  const g = new THREE.Group(), B = brick([182, 140, 98], 30, 14), O = brick([170, 126, 86], 30, 14, [.1, .3, .5, .7, .9]);
  const base = sh(new THREE.Mesh(new THREE.BoxGeometry(6.4, 6.2, 6.4), mat(B, 2, 2))); base.position.y = 3.1; g.add(base);
  const drum = sh(new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.1, 1.6, 8), mat(B, 3, .6))); drum.position.y = 7; g.add(drum);
  const cone = sh(new THREE.Mesh(new THREE.ConeGeometry(3.05, 4.4, 24), mat(B, 4, 2))); cone.position.y = 7.8 + 2.2; g.add(cone);
  const portal = sh(new THREE.Mesh(new THREE.BoxGeometry(7.6, 9.2, 1.4), mat(O, 2.4, 3))); portal.position.set(0, 4.6, 3.6); g.add(portal);
  const niche = new THREE.Mesh(new THREE.PlaneGeometry(3, 5.2), new THREE.MeshStandardMaterial({ color: 0x6d4e33, roughness: 1 })); niche.position.set(0, 3.4, 4.31); g.add(niche);
  const ar = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24, 0, Math.PI), niche.material); ar.position.set(0, 6, 4.31); g.add(ar);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.2), new THREE.MeshStandardMaterial({ color: 0x2a1f16 })); door.position.set(0, 1.1, 4.32); g.add(door);
  for (const sx of [-1, 1]) { const col = sh(new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, 9.2, 16), mat(O, 1, 3))); col.position.set(sx * 3.5, 4.6, 4.3); g.add(col); }
  return { g, size: 20, target: 5 };
}

const BUILD = { burana, tashrabat, manas };

export function viewer(el) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  el.prepend(renderer.domElement);
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xe9e4d8, 80, 220);
  const cam = new THREE.PerspectiveCamera(35, 1, .5, 600);
  scene.add(new THREE.HemisphereLight(0xf4f1ea, 0x6f6450, 1.1));
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.4); sun.position.set(40, 60, 30); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, far: 200 }); sun.shadow.bias = -.0005; scene.add(sun);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(140, 64), mat(grass(), 40, 40)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  let model = null, info = { size: 30, target: 10 }, th = .6, ph = 1.2, rad = 60, T = { th, ph, rad }, autoOn = !RM, drag = null, pinch = null, last = performance.now();
  const fit = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(fit).observe(el); fit();
  const home = () => { T.th = .6; T.ph = 1.18; T.rad = info.size * 2.1; };
  function load(id) { if (model) { scene.remove(model); model.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } const b = BUILD[id](); model = b.g; info = b; scene.add(model); home(); rad = T.rad * 1.4; }
  const C = el.querySelector('canvas');
  C.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, T.th, T.ph]; C.setPointerCapture(e.pointerId); el.classList.add('drag'); autoPause = performance.now(); });
  C.addEventListener('pointermove', e => { if (!drag || pinch) return; T.th = drag[2] - (e.clientX - drag[0]) * .008; T.ph = Math.min(1.5, Math.max(.12, drag[3] - (e.clientY - drag[1]) * .006)); });
  const up = () => { drag = null; el.classList.remove('drag'); }; C.addEventListener('pointerup', up); C.addEventListener('pointercancel', up);
  C.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });
  C.addEventListener('touchstart', e => { if (e.touches.length === 2) pinch = [Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), T.rad]; }, { passive: true });
  C.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); T.rad = clampR(pinch[1] * pinch[0] / d); } }, { passive: false });
  C.addEventListener('touchend', () => { pinch = null; });
  let autoPause = 0; const clampR = r => Math.min(info.size * 4, Math.max(info.size * .9, r));
  function zoom(d) { T.rad = clampR(T.rad * (d > 0 ? .85 : 1.18)); autoPause = performance.now(); }
  let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(el);
  function frame(now) {
    requestAnimationFrame(frame); if (!vis || !model) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (autoOn && !drag && now - autoPause > 2500) T.th += dt * .18;
    const k = RM ? 1 : 1 - Math.pow(.001, dt); th += (T.th - th) * k; ph += (T.ph - ph) * k; rad += (T.rad - rad) * k;
    cam.position.set(Math.sin(th) * Math.sin(ph) * rad, Math.cos(ph) * rad + info.target * .3, Math.cos(th) * Math.sin(ph) * rad);
    cam.lookAt(0, info.target, 0); renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return { load, zoom, reset: () => { home(); autoPause = performance.now(); }, view(i) { autoPause = performance.now(); if (i === 0) { T.th = 0; T.ph = 1.35; } if (i === 1) { T.th = Math.PI / 2; T.ph = 1.35; } if (i === 2) { T.ph = .14; } }, auto(on) { autoOn = on; } };
}
