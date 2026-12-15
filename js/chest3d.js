/* Тарых сандыгы — Three.js менен 3D сандык. mount(el) → {open()} */
import * as THREE from './vendor/three.module.min.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* жыгач текстурасы: тактайлар, жыгач жиптери */
function woodTex(w, h, planks, seed) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const ph = h / planks;
  for (let p = 0; p < planks; p++) {
    const base = [96 + rnd() * 18, 60 + rnd() * 12, 32 + rnd() * 8];
    g.fillStyle = `rgb(${base[0]|0},${base[1]|0},${base[2]|0})`; g.fillRect(0, p * ph, w, ph);
    for (let i = 0; i < 70; i++) {
      const y = p * ph + rnd() * ph, a = .05 + rnd() * .12, dark = rnd() < .6;
      g.strokeStyle = dark ? `rgba(40,22,8,${a})` : `rgba(190,140,80,${a * .7})`; g.lineWidth = .6 + rnd() * 1.6;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .01 + i) * 2.4 + (rnd() - .5) * 1.5); g.stroke();
    }
    if (rnd() < .5) { const kx = rnd() * w, ky = p * ph + ph * (.3 + rnd() * .4); const gr = g.createRadialGradient(kx, ky, 1, kx, ky, 9 + rnd() * 6); gr.addColorStop(0, 'rgba(45,25,10,.7)'); gr.addColorStop(1, 'rgba(45,25,10,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(kx, ky, 18, 7, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(25,12,4,.75)'; g.fillRect(0, p * ph, w, 3);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/* кыргыз оюму (кочкор мүйүз) — алтын түстө, сандыктын алдыңкы бетине */
function ornamentTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.strokeStyle = '#E2C27E'; g.lineWidth = 9; g.lineCap = 'round';
  const horn = (x, y, s, dir) => { g.beginPath(); g.moveTo(x, y + 40 * s); g.bezierCurveTo(x, y - 10 * s, x + dir * 60 * s, y - 30 * s, x + dir * 70 * s, y + 10 * s); g.bezierCurveTo(x + dir * 76 * s, y + 40 * s, x + dir * 40 * s, y + 46 * s, x + dir * 38 * s, y + 22 * s); g.stroke(); };
  horn(256, 90, 1.1, 1); horn(256, 90, 1.1, -1);
  g.beginPath(); g.moveTo(256, 134); g.lineTo(256, 210); g.stroke();
  horn(256, 170, .6, 1); horn(256, 170, .6, -1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function mount(el) {
  const W = () => el.clientWidth, H = () => el.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W(), H());
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, W() / H(), .1, 50); cam.position.set(0, 3.1, 8.8); cam.lookAt(0, 1.0, 0);

  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x3a2a1a, .9));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.2); key.position.set(3.5, 6, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xcfe0ff, .6); rim.position.set(-4, 3, -3); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(4.2, 48), new THREE.ShadowMaterial({ opacity: .22 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const BW = 2.6, BH = 1.25, BD = 1.5, R = BD / 2;
  const woodF = new THREE.MeshStandardMaterial({ map: woodTex(1024, 512, 5, 11), roughness: .72, metalness: .02 });
  const woodS = new THREE.MeshStandardMaterial({ map: woodTex(512, 512, 5, 29), roughness: .75 });
  const woodL = new THREE.MeshStandardMaterial({ map: woodTex(1024, 512, 6, 47), roughness: .7, side: THREE.DoubleSide });
  const inside = new THREE.MeshStandardMaterial({ color: 0x2a170b, roughness: .95, side: THREE.BackSide });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd8b16a, metalness: .45, roughness: .38, emissive: 0x2a1c06 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x2b2722, metalness: .7, roughness: .5 });

  const chest = new THREE.Group(); scene.add(chest);
  const shadowed = m => { m.castShadow = true; m.receiveShadow = true; return m; };
  /* корпус: 5 тактай бет + ички бет */
  const body = new THREE.Group(); chest.add(body);
  const plank = (w, h, d, mat, x, y, z) => { const m = shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); body.add(m); return m; };
  const T = .08;
  plank(BW, BH, T, woodF, 0, BH / 2, BD / 2 - T / 2);
  plank(BW, BH, T, woodF, 0, BH / 2, -BD / 2 + T / 2);
  plank(T, BH, BD, woodS, BW / 2 - T / 2, BH / 2, 0);
  plank(T, BH, BD, woodS, -BW / 2 + T / 2, BH / 2, 0);
  plank(BW, T, BD, woodS, 0, T / 2, 0);
  const inBox = new THREE.Mesh(new THREE.BoxGeometry(BW - 2 * T, BH - T, BD - 2 * T), inside); inBox.position.y = BH / 2 + T / 2; body.add(inBox);
  /* оюм */
  const orn = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55), new THREE.MeshStandardMaterial({ map: ornamentTex(), transparent: true, metalness: .6, roughness: .35 }));
  orn.position.set(0, .42, BD / 2 + .002); body.add(orn);
  /* темир курчоолор */
  for (const x of [-BW * .32, BW * .32]) {
    const band = shadowed(new THREE.Mesh(new THREE.BoxGeometry(.16, BH + .02, BD + .03), brass)); band.position.set(x, BH / 2, 0); body.add(band);
    for (const y of [.15, BH - .15]) for (const z of [BD / 2 + .02, -BD / 2 - .02]) { const r = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), iron); r.position.set(x, y, z); body.add(r); }
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const cap = shadowed(new THREE.Mesh(new THREE.BoxGeometry(.2, BH + .03, .2), brass)); cap.position.set(sx * (BW / 2 - .07), BH / 2, sz * (BD / 2 - .07)); body.add(cap); }
  /* кулпу */
  const lock = shadowed(new THREE.Mesh(new THREE.BoxGeometry(.34, .42, .06), brass)); lock.position.set(0, BH - .25, BD / 2 + .04); body.add(lock);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .02, 16), iron); hole.rotation.x = Math.PI / 2; hole.position.set(0, BH - .27, BD / 2 + .075); body.add(hole);
  /* туткалар */
  for (const sx of [-1, 1]) { const h = shadowed(new THREE.Mesh(new THREE.TorusGeometry(.18, .03, 10, 24, Math.PI), iron)); h.rotation.set(0, Math.PI / 2, Math.PI); h.position.set(sx * (BW / 2 + .04), BH * .72, 0); body.add(h); }

  /* капкак: артыңкы кырында илгич */
  const hinge = new THREE.Group(); hinge.position.set(0, BH, -BD / 2); chest.add(hinge);
  const lid = new THREE.Group(); lid.position.set(0, 0, R); hinge.add(lid);
  const LH = R * .62;
  const halfShape = (rr, hh) => { const sh = new THREE.Shape(); sh.moveTo(-rr, 0); sh.absellipse(0, 0, rr, hh, Math.PI, 0, true); sh.lineTo(-rr, 0); return sh; };
  const lidGeo = (rr, hh, depth) => { const g = new THREE.ExtrudeGeometry(halfShape(rr, hh), { depth, bevelEnabled: false, curveSegments: 40 }); g.translate(0, 0, -depth / 2); g.rotateY(Math.PI / 2); return g; };
  const dome = shadowed(new THREE.Mesh(lidGeo(R, LH, BW), woodL)); lid.add(dome);
  for (const x of [-BW * .32, BW * .32]) { const b = shadowed(new THREE.Mesh(lidGeo(R + .025, LH + .025, .16), brass)); b.position.x = x; lid.add(b); }
  for (const sx of [-1, 1]) { const c = shadowed(new THREE.Mesh(lidGeo(R + .03, LH + .03, .2), brass)); c.position.x = sx * (BW / 2 - .07); c.scale.set(1, 1, 1); lid.add(c); }
  const rimF = shadowed(new THREE.Mesh(new THREE.BoxGeometry(BW + .02, .08, BD + .02), woodS)); rimF.position.set(0, .04, 0); lid.add(rimF);
  const hasp = shadowed(new THREE.Mesh(new THREE.BoxGeometry(.24, .3, .05), brass)); hasp.position.set(0, -.05, R + .04); lid.add(hasp);

  /* жарык жана чаң */
  const glowL = new THREE.PointLight(0xffc970, 0, 6, 1.6); glowL.position.set(0, BH * .8, 0); chest.add(glowL);
  const sprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,225,150,1)'); gr.addColorStop(.4, 'rgba(255,200,110,.35)'); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })();
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(3.2, 2.2, 1); halo.position.set(0, BH + .35, 0); chest.add(halo);
  const N = 90, pos = new Float32Array(N * 3), seeds = [];
  for (let i = 0; i < N; i++) { seeds.push([(Math.random() - .5) * BW * .8, Math.random(), (Math.random() - .5) * BD * .7, .3 + Math.random() * .7]); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ map: sprite, size: .09, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe3a6 })); chest.add(dust);
  /* түрмөк (свиток) */
  const scroll = new THREE.Group(); scroll.position.set(0, BH * .55, 0); chest.add(scroll);
  const paper = new THREE.MeshStandardMaterial({ color: 0xf2e6c8, roughness: .9 });
  const roll = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, 1.2, 24), paper)); roll.rotation.z = Math.PI / 2; scroll.add(roll);
  const tie = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .08, 24), new THREE.MeshStandardMaterial({ color: 0x9b2c2c, roughness: .6 })); tie.rotation.z = Math.PI / 2; scroll.add(tie);
  scroll.visible = false;

  chest.position.y = 0; chest.rotation.y = -.5;
  /* айлантуу */
  let ry = -.5, ty = -.5, rx = 0, drag = null, opened = 0, openT = 0, t0 = performance.now();
  el.addEventListener('pointerdown', e => { drag = [e.clientX, ty]; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
  el.addEventListener('pointermove', e => { if (drag) ty = drag[1] + (e.clientX - drag[0]) * .01; });
  const up = () => { drag = null; el.classList.remove('drag'); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  const resize = () => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(el);
  let visible = true; new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(el);

  const ease = t => 1 - Math.pow(1 - t, 3);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - t0) / 1000;
    if (!drag && !RM) ty += Math.sin(t * .4) * .0012;
    ry += (ty - ry) * .12; chest.rotation.y = ry;
    chest.position.y = RM ? 0 : Math.sin(t * 1.2) * .03;
    if (opened) {
      openT = Math.min(1, openT + (RM ? 1 : 1 / 70));
      const k = ease(openT);
      hinge.rotation.x = -k * 1.95;
      glowL.intensity = k * 6; halo.material.opacity = k * .9; dust.material.opacity = k * .9;
      scroll.visible = true; scroll.position.y = BH * .55 + ease(Math.max(0, openT * 1.4 - .4)) * .95; scroll.rotation.y = t * .6;
      for (let i = 0; i < N; i++) { const s = seeds[i], ph = (t * s[3] * .35 + s[1]) % 1; pos[i * 3] = s[0] * (1 + ph * .4); pos[i * 3 + 1] = BH * .7 + ph * 2.2; pos[i * 3 + 2] = s[2]; }
      pg.attributes.position.needsUpdate = true;
    }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return { open() { opened = 1; }, reset() { opened = 0; openT = 0; hinge.rotation.x = 0; glowL.intensity = 0; halo.material.opacity = 0; dust.material.opacity = 0; scroll.visible = false; } };
}
