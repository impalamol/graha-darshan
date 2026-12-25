// The 3D stage: Sky (from the birthplace), Wheel (zodiac band) and Kundli (North Indian board).
import * as THREE from '../vendor/three.module.min.js';
import { RA, KE, SU, MO, JU, SA, mod, aspectedSigns } from './astro.js';

const D = Math.PI / 180, R = 6, BAND = 1.15, BOARD = 3.7;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = t => t * t * (3 - 2 * t);
export const COLORS = ['#ff9d3a', '#dfe5e8', '#e8543a', '#58b98a', '#e9b96a', '#f3b4cc', '#7f9be0', '#9d8fb5', '#c98256'];

/* ---------- procedural planet textures ---------- */
const hash = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t);
  const u = f(x - X), v = f(y - Y), w = f(z - Z), l = (a, b, t) => a + (b - a) * t;
  const c = (i, j, k) => hash(X + i, Y + j, Z + k);
  return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v), l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
const fbm = (x, y, z, o = 4) => { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); t += a; a /= 2; x *= 2.03; y *= 2.03; z *= 2.03; } return s / t; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ramp = (stops, t) => {
  t = clamp(t, 0, 1) * (stops.length - 1); const i = Math.min(stops.length - 2, Math.floor(t)), f = t - i;
  return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f);
};
const LOOK = [
  { c: ['#a32a00', '#ff7a0a', '#ffc23c', '#fff2b0'], f: (x, y, z) => { const r = Math.abs(fbm(x * 4, y * 4, z * 4) - .5) * 5; return .85 - r * .7 + fbm(x * 12, y * 12, z * 12, 2) * .3; } },
  { c: ['#5d6265', '#a4a9ab', '#d9dcdc', '#f6f5f0'], f: (x, y, z) => { const m = fbm(x * 1.8 + 4, y * 1.8, z * 1.8); const c = noise(x * 9, y * 9, z * 9); return (m - .25) * 1.4 + (c > .72 ? .25 : 0) - (c < .22 ? .22 : 0); } },
  { c: ['#4d1a10', '#a63c1e', '#d8693a', '#f0b383'], f: (x, y, z) => Math.abs(y) > .93 ? 1.1 : (fbm(x * 2.4, y * 2.4, z * 2.4) - .22) * 1.7 },
  { c: ['#3f4a46', '#7f8d84', '#b8c0b2', '#e4e4d4'], f: (x, y, z) => { const c = noise(x * 7, y * 7, z * 7); return (fbm(x * 5, y * 5, z * 5) - .2) * 1.4 - (c < .3 ? .3 : 0); } },
  { c: ['#8a5a36', '#d3a271', '#f1ddbb', '#b9794a', '#f5e7cf'], f: (x, y, z) => { const q = Math.hypot((Math.atan2(z, x) - .9) / .35, (y + .35) / .13); return q < 1 ? .02 + q * .12 : .5 + .5 * Math.sin(y * 17 + (fbm(x * 3, y * 9, z * 3) - .5) * 5); } },
  { c: ['#b58a55', '#e7c78c', '#faeccb', '#fffaf0'], f: (x, y, z) => fbm(x * 1.6 + fbm(x * 2, y * 5, z * 2) * 1.6, y * 4.5, z * 1.6) * 1.25 - .1 },
  { c: ['#a98a5c', '#d9c08c', '#efe0b6', '#c7a872'], f: (x, y, z) => .5 + .42 * Math.sin(y * 13 + (fbm(x * 2, y * 6, z * 2) - .5) * 1.6) },
  { c: ['#040308', '#120d1b', '#2c2238'], f: (x, y, z) => fbm(x * 3, y * 3, z * 3) - .1 },
  { c: ['#ffd98a', '#ff7a1c', '#8c2408', '#2a0d06', '#1a0a08'], f: (x, y, z) => { let m = 9, n = 9; const X = x * 3.2, Y = y * 3.2, Z = z * 3.2, a = Math.floor(X), b = Math.floor(Y), c = Math.floor(Z);
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const p = a + i, q = b + j, r = c + k, d = Math.hypot(p + hash(p, q, r) - X, q + hash(q, r, p) - Y, r + hash(r, p, q) - Z); if (d < m) { n = m; m = d; } else if (d < n) n = d; }
    return (n - m) * 3.4; } },
];
function planetTexture(i) {
  const w = 320, h = 160, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'), im = g.createImageData(w, h), st = LOOK[i].c.map(hex);
  for (let y = 0, o = 0; y < h; y++) { const la = (y / (h - 1)) * Math.PI, s = Math.sin(la), cy = Math.cos(la);
    for (let x = 0; x < w; x++, o += 4) { const a = x / w * 2 * Math.PI, c = ramp(st, LOOK[i].f(Math.cos(a) * s, cy, Math.sin(a) * s)); im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = 255; } }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function radial(stops, size = 256) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d'), r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([p, c]) => r.addColorStop(p, c)); g.fillStyle = r; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const glow = (tex, s, op = 1) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: op })); m.scale.setScalar(s); return m; };

/* ---------- North Indian board geometry (unit square, y up) ---------- */
export const HOUSE_POS = [[0, .52], [-.5, .82], [-.82, .5], [-.52, 0], [-.82, -.5], [-.5, -.82], [0, -.52], [.5, -.82], [.82, -.5], [.52, 0], [.82, .5], [.5, .82]];
export const HOUSE_NUM = [[0, .11], [-.5, .58], [-.58, .5], [-.11, 0], [-.58, -.5], [-.5, -.58], [0, -.11], [.5, -.58], [.58, -.5], [.11, 0], [.58, .5], [.5, .58]];
const HOUSE_POLY = [[[0, 1], [-.5, .5], [0, 0], [.5, .5]], [[-1, 1], [0, 1], [-.5, .5]], [[-1, 1], [-.5, .5], [-1, 0]], [[-1, 0], [-.5, .5], [0, 0], [-.5, -.5]], [[-1, 0], [-.5, -.5], [-1, -1]], [[-1, -1], [-.5, -.5], [0, -1]], [[0, -1], [-.5, -.5], [0, 0], [.5, -.5]], [[0, -1], [.5, -.5], [1, -1]], [[1, -1], [.5, -.5], [1, 0]], [[1, 0], [.5, -.5], [0, 0], [.5, .5]], [[1, 0], [.5, .5], [1, 1]], [[1, 1], [.5, .5], [0, 1]]];
// slot of the i-th of n planets in house h (1-12): [x, y, scale]
export function slot(h, i, n) {
  const [cx, cy] = HOUSE_POS[h - 1];
  if ([1, 4, 7, 10].includes(h)) {
    const S = [[[0, 0]], [[-.17, 0], [.17, 0]], [[0, .17], [-.19, -.09], [.19, -.09]], [[-.16, .13], [.16, .13], [-.16, -.13], [.16, -.13]]][n - 1];
    const p = S ? S[i] : [Math.cos(i / n * 2 * Math.PI) * .25, Math.sin(i / n * 2 * Math.PI) * .25];
    return [cx + p[0], cy + p[1], n < 2 ? 1 : n < 4 ? .8 : .62];
  }
  const horiz = [2, 6, 8, 12].includes(h), o = n < 2 ? 0 : (i - (n - 1) / 2) * Math.min(horiz ? .3 : .4, .78 / n);
  const edge = Math.abs(o) > .2 ? .05 : 0;
  return horiz ? [cx + o, cy + Math.sign(cy) * edge, n < 2 ? .85 : n < 4 ? .7 : .5] : [cx + Math.sign(cx) * edge, cy - o, n < 2 ? .85 : n < 4 ? .66 : .48];
}

export function createScene(canvas, labels, { onPick, reduced }) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  gl.setClearColor('#041316');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, .05, 300);
  scene.add(new THREE.HemisphereLight('#dbe8ff', '#3a2b20', 1.1));
  const key = new THREE.DirectionalLight('#fff3dd', 2.6); scene.add(key, key.target);

  /* dome, stars, ground */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(120, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { sun: { value: V(0, 1, 0) }, sky: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 sun;uniform float sky;
      void main(){vec3 n=normalize(d);float h=max(n.y,0.),a=asin(clamp(sun.y,-1.,1.))*57.3,c=max(dot(n,sun),0.);
      float day=smoothstep(-7.,14.,a),tw=exp(-pow((a+1.)/8.,2.));
      vec3 night=mix(vec3(.008,.034,.044),vec3(.002,.008,.013),pow(h,.5));
      vec3 blue=mix(vec3(.50,.70,.80),vec3(.045,.19,.42),pow(h,.55));
      vec3 col=mix(night,blue,day);
      col+=tw*vec3(.95,.34,.10)*exp(-h*5.)*(.35+.65*pow(c,2.));
      col+=day*vec3(1.,.8,.5)*pow(c,24.)*.35;
      vec3 space=mix(vec3(.0022,.0100,.0122),vec3(.0010,.0040,.0055),abs(n.y));
      gl_FragColor=vec4(mix(space,col,sky),1.);
      #include <colorspace_fragment>
      }` }));
  scene.add(dome);
  const starGeo = new THREE.BufferGeometry(), sp = [], sc = [];
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 1800; i++) { const z = rnd() * 2 - 1, a = rnd() * 6.283, q = Math.sqrt(1 - z * z), b = .25 + rnd() ** 5 * .75; sp.push(q * Math.cos(a) * 100, z * 100, q * Math.sin(a) * 100); sc.push(b, b * .97, b * (.85 + rnd() * .15)); }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); starGeo.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false })); scene.add(stars);
  const ground = new THREE.Group(); scene.add(ground);
  const gm = new THREE.MeshBasicMaterial({ color: '#0a2a2a', transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(110, 48), gm); disc.rotation.x = -Math.PI / 2; disc.position.y = -.5; disc.renderOrder = 6; ground.add(disc);
  const hillMats = [[70, 7, '#123f42', 3], [55, 4, '#0c2f31', 9]].map(([r, hh, col, f], k) => { // two ridgelines
    const p = [], idx = [], N = 220;
    for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, y = 1 + hh * fbm(Math.cos(a) * f + 9 * k, Math.sin(a) * f, 2) ** 1.6 * 1.7; p.push(Math.cos(a) * r, -3, Math.sin(a) * r, Math.cos(a) * r, y, Math.sin(a) * r); if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx);
    const m = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true }); const me = new THREE.Mesh(g, m); me.renderOrder = 1 + k; ground.add(me); return [m, new THREE.Color(col)];
  });

  /* zodiac band */
  const band = new THREE.Group(); scene.add(band);
  const walls = Array.from({ length: 12 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, BAND * 2, 14, 1, true, i * 30 * D + Math.PI / 2, 30 * D),
      new THREE.MeshBasicMaterial({ color: '#8fd6d2', transparent: true, opacity: .06, side: THREE.DoubleSide, depthWrite: false }));
    band.add(m); return m;
  });
  const dir = (lon, lat = 0) => V(Math.cos(lat * D) * Math.cos(lon * D), Math.sin(lat * D), -Math.cos(lat * D) * Math.sin(lon * D));
  const lineMat = new THREE.LineBasicMaterial({ color: '#cfe9e4', transparent: true, opacity: .5 }), fineMat = new THREE.LineBasicMaterial({ color: '#cfe9e4', transparent: true, opacity: .22 });
  const seg = [], fine = [];
  for (let a = 0; a < 360; a += 3) for (const y of [-BAND, BAND]) for (const b of [a, a + 3]) { const p = dir(b).multiplyScalar(R); seg.push(p.x, y, p.z); }
  for (let i = 0; i < 12; i++) { const p = dir(i * 30).multiplyScalar(R); seg.push(p.x, -BAND, p.z, p.x, BAND, p.z); }
  for (let i = 0; i < 27; i++) { const p = dir(i * 360 / 27).multiplyScalar(R); fine.push(p.x, -BAND, p.z, p.x, -BAND * .72, p.z); }
  for (let a = 0; a < 360; a += 3) for (const b of [a, a + 3]) { const p = dir(b).multiplyScalar(R); fine.push(p.x, 0, p.z); }
  for (const [arr, m] of [[seg, lineMat], [fine, fineMat]]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); band.add(new THREE.LineSegments(g, m)); }
  const lagnaPin = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, BAND * 2.5, 8), new THREE.MeshBasicMaterial({ color: '#ff5a3c', transparent: true })); band.add(lagnaPin);

  /* kundli board */
  const board = new THREE.Group(); scene.add(board);
  const bc = document.createElement('canvas'); bc.width = bc.height = 1024; const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
  const slate = new THREE.MeshStandardMaterial({ map: bt, roughness: .85, transparent: true }), brass = new THREE.MeshStandardMaterial({ color: '#c99a55', roughness: .38, metalness: .55, transparent: true });
  board.add(new THREE.Mesh(new THREE.BoxGeometry(BOARD * 2, BOARD * 2, .16), slate));
  [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(y ? BOARD * 2 + .36 : .18, y ? .18 : BOARD * 2 + .36, .34), brass); m.position.set(x * (BOARD + .09), y * (BOARD + .09), 0); board.add(m); });
  let lagnaSign = 0, hi = new Set();
  const grain = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256); for (let y = 0, o = 0; y < 256; y++) for (let x = 0; x < 256; x++, o += 4) { const v = fbm(x / 60, y / 14, 3) * .7 + hash(x, y, 1) * .3; im.data[o] = 18 + v * 22; im.data[o + 1] = 40 + v * 26; im.data[o + 2] = 44 + v * 26; im.data[o + 3] = 255; } g.putImageData(im, 0, 0); return c; })();
  function paintBoard() {
    const g = bc.getContext('2d'), X = x => 512 + x * 488, Y = y => 512 - y * 488;
    g.drawImage(grain, 0, 0, 1024, 1024);
    HOUSE_POLY.forEach((p, h) => { if (h && !hi.has((lagnaSign + h) % 12)) return; g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.closePath(); g.fillStyle = hi.has((lagnaSign + h) % 12) ? 'rgba(255,90,60,.36)' : 'rgba(255,255,255,.05)'; g.fill(); });
    g.strokeStyle = '#efe6d2'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath();
    g.rect(X(-1), Y(1), 976, 976); g.moveTo(X(-1), Y(1)); g.lineTo(X(1), Y(-1)); g.moveTo(X(1), Y(1)); g.lineTo(X(-1), Y(-1));
    g.moveTo(X(0), Y(1)); g.lineTo(X(1), Y(0)); g.lineTo(X(0), Y(-1)); g.lineTo(X(-1), Y(0)); g.closePath(); g.stroke();
    g.font = '600 38px Mukta, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffb09f';
    HOUSE_NUM.forEach(([x, y], h) => g.fillText((lagnaSign + h) % 12 + 1, X(x), Y(y) + 3));
    bt.needsUpdate = true;
  }

  /* planets */
  const sizes = [.62, .46, .4, .36, .56, .43, .47, .42, .42];
  const sph = new THREE.SphereGeometry(1, 48, 32);
  const warm = radial([[0, 'rgba(255,214,130,1)'], [.22, 'rgba(255,150,50,.65)'], [.5, 'rgba(255,90,20,.16)'], [1, 'rgba(255,60,0,0)']]);
  const soft = radial([[0, 'rgba(190,220,225,.55)'], [.4, 'rgba(150,190,200,.14)'], [1, 'rgba(120,170,180,0)']]);
  const corona = radial([[0, 'rgba(0,0,0,0)'], [.36, 'rgba(0,0,0,0)'], [.4, 'rgba(255,236,214,1)'], [.47, 'rgba(255,150,110,.5)'], [.7, 'rgba(190,110,160,.13)'], [1, 'rgba(120,60,120,0)']]);
  const P = sizes.map((s, i) => {
    const g = new THREE.Group(), tex = planetTexture(i), lit = ![SU, KE].includes(i);
    const mat = lit ? new THREE.MeshStandardMaterial({ map: tex, bumpMap: [JU, SA, RA].includes(i) ? null : tex, bumpScale: 2, roughness: .9 }) : new THREE.MeshBasicMaterial({ map: tex });
    const ball = new THREE.Mesh(sph, mat); ball.scale.setScalar(s); ball.userData.id = i; g.add(ball);
    if (i === SU) g.add(glow(warm, 4.6));
    if (i === MO) g.add(glow(soft, 1.9));
    if (i === RA) g.add(glow(corona, 2.25));
    const tail = [];
    if (i === KE) { g.add(glow(warm, 1.7, .6)); for (let k = 0; k < 9; k++) { const t = glow(warm, 1.1 - k * .09, .34 - k * .034); g.add(t); tail.push(t); } }
    if (i === SA) {
      const rg = new THREE.RingGeometry(s * 1.3, s * 2.25, 72, 1), pos = rg.attributes.position, uv = rg.attributes.uv;
      for (let k = 0; k < pos.count; k++) uv.setXY(k, (Math.hypot(pos.getX(k), pos.getY(k)) / s - 1.3) / .95, .5);
      const c = document.createElement('canvas'); c.width = 256; c.height = 1; const q = c.getContext('2d');
      for (let x = 0; x < 256; x++) { const u = x / 256, gap = u > .62 && u < .7 ? .05 : 1; q.fillStyle = `rgba(${225 - u * 40},${200 - u * 40},${150 - u * 30},${(.5 + .45 * hash(x >> 2, 3, 5)) * gap * Math.min(1, u * 9, (1 - u) * 9)})`; q.fillRect(x, 0, 1, 1); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const r = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false })); r.rotation.set(-1.22, .25, 0); g.add(r);
    }
    scene.add(g);
    return { g, ball, tail, size: s, wheel: V(), kun: V(), kScale: 1, local: V(1, 0, 0), lon: 0, sign: 0 };
  });
  /* drishti beams */
  const beams = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), new THREE.MeshBasicMaterial({ transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); m.visible = false; scene.add(m); return m; });

  /* labels (HTML, so Devanagari stays crisp) */
  const lab = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.append(document.createElement('b'), document.createElement('span')); labels.append(e); return e; };
  const sl = Array.from({ length: 12 }, () => lab('sign'));
  const pl = P.map((_, i) => { const e = lab('planet', 'button'); e.type = 'button'; e.onclick = () => onPick(i); return e; });
  const ll = lab('lagna');

  /* state */
  let view = 'wheel', s = 0, k = 0, sel = -1, chart = null, W = 1, H = 1, off = 0, right = 0, rightNow = 0, zoom = 1, known = true, need = 3;
  const orbit = { wheel: [0, .42], kundli: [-.22, .1], sky: [0, .3] };
  const qSky = new THREE.Quaternion(), qWheel = new THREE.Quaternion(), q = new THREE.Quaternion(), sunDir = V(0, 1, 0);
  const text = (e, a, b) => { if (e.firstChild.textContent !== a) e.firstChild.textContent = a; if (e.lastChild.textContent !== b) e.lastChild.textContent = b; };

  function setFrame(f) { // orientation of the ecliptic over the birthplace
    const e = f.eps * D, th = f.lst * D, ph = f.lat * D, col = v => {
      const x = v[0], y = v[1] * Math.cos(e) - v[2] * Math.sin(e), z = v[1] * Math.sin(e) + v[2] * Math.cos(e);
      const a = x * Math.cos(th) + y * Math.sin(th), east = -x * Math.sin(th) + y * Math.cos(th);
      return V(east, a * Math.cos(ph) + z * Math.sin(ph), a * Math.sin(ph) - z * Math.cos(ph)); // x east, y up, z south
    };
    const m = new THREE.Matrix4().makeBasis(col([1, 0, 0]), col([0, 0, 1]), col([0, 1, 0]).negate());
    qSky.setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), (f.ay + f.nut) * D));
  }
  function setPlanets(list) {
    const by = {}; list.forEach(p => (by[p.house] ??= []).push(p));
    const order = [...list].sort((a, b) => a.lon - b.lon), lane = {}; let run = 0;
    order.forEach((p, i) => { run = i && p.lon - order[i - 1].lon < 17 ? run + 1 : 0; lane[p.id] = [0, .8, -.8, .4, -.4][run % 5]; });
    list.forEach(p => {
      const o = P[p.id], h = by[p.house], [x, y, sc] = slot(p.house, h.indexOf(p), h.length);
      o.local.copy(dir(p.lon, p.lat)); o.lane = lane[p.id]; o.kun.set(x * BOARD, y * BOARD, .62); o.kScale = sc; o.lon = p.lon; o.sign = p.sign; o.p = p;
      if (o.at) o.moved = true; else o.at = o.kun.clone();
    });
    sunDir.copy(P[SU].local).applyQuaternion(qSky); need = 3;
  }
  function setChart(c) {
    chart = c; lagnaSign = c.lagnaSign; known = c.known; paintBoard();
    lagnaPin.visible = known; if (known) lagnaPin.position.copy(dir(c.lagna).multiplyScalar(R));
    qWheel.setFromAxisAngle(V(0, 1, 0), (-90 - lagnaSign * 30 - 15) * D); need = 3;
  }
  function setText({ planets, signs, houses, lagna }) { planets.forEach((t, i) => text(pl[i], ...t)); signs.forEach((n, i) => text(sl[i], n, houses[i])); text(ll, lagna, ''); need = 3; }
  function select(i) {
    sel = i; hi = new Set(i < 0 ? [] : aspectedSigns(P[i].p)); paintBoard();
    pl.forEach((e, j) => { e.classList.toggle('on', j === i); e.classList.toggle('hit', i >= 0 && j !== i && hi.has(P[j].sign)); }); need = 3;
  }
  function aimSky() { // look at the Sun, else the Moon, else the rising point
    const up = i => V().copy(P[i].local).applyQuaternion(qSky); let t = up(SU);
    if (t.y < .02) t = up(MO); if (t.y < .02) t = V(1, .3, 0);
    orbit.sky = [Math.atan2(t.x, -t.z) + .28, clamp(Math.asin(clamp(t.y, -1, 1)), .24, 1.1)];
  }
  function setView(v) { view = v; if (v === 'sky') aimSky(); zoom = 1; need = 3; labels.dataset.view = v; if (reduced) { s = +(v === 'sky'); k = +(v === 'kundli'); } }

  function resize() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    const panel = document.getElementById('panel')?.getBoundingClientRect(); // keep the picture clear of the form
    off = panel && W > 900 ? (panel.right - r.left) / 2 : 0;
    gl.setSize(W, H, false); cam.aspect = W / H; need = 3;
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement);

  /* input: drag to turn, pinch or buttons to zoom, vertical swipes scroll the page */
  const pts = new Map(); let moved = 0, pinch = 0;
  canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (pts.size > 1) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomBy(d / pinch); pinch = d; return; }
    const o = orbit[view], f = view === 'sky' ? -.0032 : .006; o[0] -= dx * f; o[1] += dy * f * (view === 'sky' ? -1 : 1);
    if (view === 'wheel') o[1] = clamp(o[1], -.2, 1.5); else if (view === 'sky') o[1] = clamp(o[1], -.35, 1.45); else { o[0] = clamp(o[0], -1, 1); o[1] = clamp(o[1], -.7, .8); }
    need = 3;
  });
  const ray = new THREE.Raycaster();
  const up = e => {
    if (!pts.delete(e.pointerId)) return; pinch = 0; if (moved > 8 || e.type !== 'pointerup') return;
    const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
    const h = ray.intersectObjects(P.map(o => o.ball))[0]; onPick(h ? h.object.userData.id : -1);
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoomBy(Math.exp(-e.deltaY * .01)); }, { passive: false });
  const zoomBy = f => { zoom = clamp(zoom * f, .6, 2.6); need = 3; };

  const from = (yaw, pitch, d) => V(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d);
  const tmp = V(), pos = V(), tgt = V();
  function place(e, v, dy, show) {
    tmp.copy(v).project(cam); const on = show && tmp.z < 1 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.05;
    e.hidden = !on; return on && { e, x: (tmp.x + 1) / 2 * W, y: (1 - tmp.y) / 2 * H + dy, z: tmp.z };
  }
  function draw(dt, t) {
    const step = reduced ? 1 : dt / 1.1;
    s = clamp(s + (view === 'sky' ? step : -step), 0, 1); k = clamp(k + (view === 'kundli' ? step : -step), 0, 1);
    const S = ease(s), K = ease(k); q.slerpQuaternions(qWheel, qSky, S);
    // camera
    rightNow += ((W > 900 ? right : 0) - rightNow) * (reduced ? 1 : Math.min(1, dt * 5));
    const fit = clamp(1.2 / ((W - off * 2 - rightNow) / H), 1, 2.1);
    const a = from(...orbit.wheel, 17.5 * fit / zoom), b = from(...orbit.kundli, 13.2 * fit / zoom);
    const [yw, pt] = orbit.sky, look = V(Math.sin(yw) * Math.cos(pt), Math.sin(pt), -Math.cos(yw) * Math.cos(pt));
    pos.copy(a).lerp(b, K).multiplyScalar(1 - S); tgt.set(0, 0, 0).lerp(look, S); if (S === 1) tgt.copy(look);
    cam.fov = 42 + S * (clamp(66 / zoom, 25, 85) - 42); cam.position.copy(pos); cam.lookAt(tgt);
    cam.setViewOffset(W, H, rightNow / 2 - off, 0, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const cp = cam.position;
    key.position.copy(cp).add(tmp.set(-4, 6, 9).multiplyScalar(1 - S)).add(V(0, 3 * S, 0)); // lit from the viewer's side
    // surroundings
    dome.material.uniforms.sky.value = S; dome.material.uniforms.sun.value.copy(sunDir);
    const alt = Math.asin(clamp(sunDir.y, -1, 1)) / D, day = clamp((alt + 7) / 21, 0, 1); stars.material.opacity = 1 - S * clamp((alt + 9) / 9, 0, 1);
    ground.visible = S > .02; gm.opacity = .84 * S; hillMats.forEach(([m, c]) => { m.opacity = S; m.color.copy(c).multiplyScalar(.55 + day * 1.1); }); gm.color.set('#0a2a2a').multiplyScalar(.55 + day * .9);
    // band
    band.quaternion.copy(q); band.visible = K < .98; const bo = 1 - K;
    walls.forEach((w, i) => { const h = hi.has(i), l = known && i === lagnaSign; w.material.opacity = bo * (h ? .34 : l ? .15 : .055); w.material.color.set(h ? '#ff5a3c' : '#8fd6d2'); });
    lineMat.opacity = bo * .55; fineMat.opacity = bo * .24; lagnaPin.material.opacity = bo;
    board.visible = K > .01; slate.opacity = brass.opacity = K; board.scale.setScalar(.7 + .3 * K);
    // planets
    P.forEach((o, i) => {
      if (!o.at) return;
      o.wheel.copy(o.local).multiplyScalar(R); o.wheel.y += o.lane * (1 - S * .75); o.wheel.applyQuaternion(q);
      tmp.copy(o.wheel).lerp(o.kun, K); if (reduced || S > 0 && S < 1 || K > 0 && K < 1) o.at.copy(tmp); else o.at.lerp(tmp, Math.min(1, dt * 7));
      o.g.position.copy(o.at); o.g.scale.setScalar((1 + (o.kScale - 1) * K) * (1 - S * .28) * (sel === i ? 1.15 : 1));
      if (!reduced) o.ball.rotation.y = t * (i === SU ? .06 : .16) + i;
      o.tail.forEach((m, j) => { const u = (j + 1) * .17; m.position.set(Math.sin(t * 2.2 + j * .8) * .05 * j * !reduced, u, -.02 * j); });
    });
    // beams
    let n = 0;
    if (sel >= 0) {
      const A = P[sel], ends = [];
      for (const sg of hi) { const hs = P.filter((o, i) => o.sign === sg && i !== sel); hs.forEach(o => ends.push(o.at)); if (!hs.length) { const h = mod(sg - lagnaSign, 12), [x, y] = HOUSE_POS[h]; ends.push(dir(sg * 30 + 15).multiplyScalar(R).applyQuaternion(q).lerp(V(x * BOARD, y * BOARD, .3), K)); } }
      for (const e of ends.slice(0, beams.length)) {
        const m = beams[n++], d = tmp.copy(e).sub(A.at), len = d.length(); m.visible = true; m.position.copy(A.at).add(e).multiplyScalar(.5);
        m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); const w = .026 * (reduced ? 1 : 1 + .3 * Math.sin(t * 4 + n)); m.scale.set(w, len, w); m.material.color.set(COLORS[sel]);
      }
    }
    for (; n < beams.length; n++) beams[n].visible = false;
    gl.render(scene, cam);
    // labels: project, then push apart
    const settled = (s === 0 || s === 1) && (k === 0 || k === 1), L = [];
    P.forEach((o, i) => { if (!o.at) return; const px = o.size * o.g.scale.x * H / (2 * Math.tan(cam.fov * D / 2) * Math.max(.5, o.at.distanceTo(cp))); const r = place(pl[i], o.at, px * (i === SA ? 1.15 : 1) + 3, settled && (S < .5 || o.at.y > -.6)); if (r) L.push(r); });
    L.sort((x, y) => x.y - y.y);
    for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) if (Math.abs(L[i].x - L[j].x) < 62 && L[i].y - L[j].y < 34 && L[i].y >= L[j].y - 1) L[i].y = L[j].y + 34;
    sl.forEach((e, i) => { const v = dir(i * 30 + 15).multiplyScalar(R); v.y = BAND + .32; v.applyQuaternion(q); const r = place(e, v, -16, settled && k === 0 && (S < .5 || v.y > .2)); if (r) { e.style.opacity = S > .5 ? .95 : clamp(1.25 - (v.distanceTo(cp) - (cp.length() - R)) / (2 * R) * .75, .4, 1); L.push(r); } });
    if (chart) { const v = known ? dir(chart.lagna).multiplyScalar(R) : V(); v.y = -BAND * 1.3; v.applyQuaternion(q); if (K > .5) v.set(0, .85 * BOARD, .12); const r = place(ll, v, K > .5 ? -8 : 0, known && settled && (S < .5 || v.y > -.3)); if (r) L.push(r); }
    for (const r of L) r.e.style.transform = `translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px) translateX(-50%)`;
  }

  let last = 0, vis = true, raf = 0;
  const loop = ms => { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (!vis || document.hidden) return; if (reduced && need-- <= 0) return; draw(dt, ms / 1000); };
  const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; need = 3; }); io.observe(canvas);
  resize(); raf = requestAnimationFrame(loop);
  document.fonts?.ready.then(() => { paintBoard(); need = 3; });
  return { setChart, setFrame, setPlanets, setText, setView, select, zoomBy, reserveRight: w => { right = w; need = 3; }, resize, stop: () => cancelAnimationFrame(raf), draw };
}
