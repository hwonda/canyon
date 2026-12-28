// =============================================================== PERFORMANCE: fewer draw calls for the jet, and quality levels for weak devices
// joins the parts of the jet that never move against each other. Which ones move is found by flexing every control once and seeing what changed.
function mergeJet() {
  const all = []; jet.traverse((o) => { if (o !== jet) all.push(o); }); const { pos: _p, quat: _q, vel: _v, ...keep } = J, q0 = J.quat.clone(), dyn = new Set([jet, pilot.userData.head]);
  const snap = () => all.map((o) => { o.updateMatrix(); return o.matrix.clone(); }), same = (a, b) => a.elements.every((v, i) => Math.abs(v - b.elements[i]) < 1e-7);
  const rest = () => { Object.assign(J, { v: 250, n: 1, aoa: 2, thr: 0.8, ab: 0, p: 0, q: 0, r: 0 }); J.quat.identity(); for (let i = 0; i < 12; i++) animateJet(0.5, i * 0.5); };
  rest(); const a = snap(); let t = 10;
  for (const s of [{ n: 7, aoa: 16, thr: 1, ab: 1, p: 3, q: 1, r: 0.8, v: 390 }, { n: -3, aoa: 0, thr: 0.3, p: -3, q: -1, r: -0.8, v: 130 }]) { Object.assign(J, s); J.quat.setFromEuler(new THREE.Euler(s.n * 0.13, 0.4 * s.n, 0.05 * s.n)); for (let i = 0; i < 8; i++) { animateJet(0.4, t += 0.37); snap().forEach((m, k) => { if (!same(m, a[k])) dyn.add(all[k]); }); } }
  rest(); Object.assign(J, keep); J.quat.copy(q0); jetReset(); jet.position.set(0, 0, 0); jet.quaternion.identity(); jet.updateMatrixWorld(true);
  const groups = new Map(), shade = [], M = new THREE.Matrix4();
  const plain = (g) => { g = g.clone(); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; }, flip = (g) => { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; } };
  for (const o of all) {
    if (!o.isMesh || o.isInstancedMesh || o.userData.fx || Array.isArray(o.material) || o.children.length || Object.keys(o.geometry.morphAttributes).length) continue; let r = o, hid = false; for (let q = o; q && q !== scene; q = q.parent) if (!q.visible) hid = true; if (hid) continue; while (!dyn.has(r)) r = r.parent;
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', o.geometry.attributes.position); if (o.geometry.index) g.setIndex(o.geometry.index); shade.push(plain(g).applyMatrix4(o.matrixWorld)); }
    if (r === o) continue; const at = Object.entries(o.geometry.attributes).map(([k, v]) => `${k}${v.itemSize}${v.normalized}${v.array.constructor.name}`).sort().join(), key = [r.id, o.material.uuid, o.layers.mask, o.castShadow, o.receiveShadow, o.renderOrder, at].join('|'); if (!groups.has(key)) groups.set(key, { r, list: [] }); groups.get(key).list.push(o);
  }
  let n = 0; for (const { r, list } of groups.values()) { if (list.length < 2) continue; const inv = r.matrixWorld.clone().invert(); const g = mergeGeometries(list.map((o) => { const q = plain(o.geometry); M.multiplyMatrices(inv, o.matrixWorld); q.applyMatrix4(M); if (M.determinant() < 0) flip(q); return q; })); if (!g) continue; const f = list[0], m = new THREE.Mesh(g, f.material); m.castShadow = f.castShadow; m.receiveShadow = f.receiveShadow; m.renderOrder = f.renderOrder; m.layers.mask = f.layers.mask; r.add(m); for (const o of list) { o.parent.remove(o); n++; } }
  // the shadow the jet throws on rock and water is a small blurred silhouette: one joined copy is enough for it
  const sg = mergeGeometries(shade); if (sg) { jet.traverse((o) => { if (o.isMesh) o.layers.disable(4); }); const m = new THREE.Mesh(sg, jetShMat); m.layers.set(4); m.frustumCulled = false; m.userData.fx = true; jet.add(m); }
  return n;
}

// level: 0 lowest .. 3 high.  k: terrain detail, far: how far plants and boulders reach, sh: shadow map of the jet, fx: bloom steps, rays and motion blur, hud: sharpness and rate of the instruments
const LEVELS = [
  { dpr: 1, msaa: 0, scale: 0.6, k: 1.35, far: 0.5, sh: 512, mips: 3, rays: false, hud: 1, skip: 2, aniso: 2 },
  { dpr: 1, msaa: 0, scale: 0.75, k: 1.75, far: 0.7, sh: 1024, mips: 4, rays: false, hud: 1.25, skip: 2, aniso: 4 },
  { dpr: 1, msaa: 2, scale: 0.85, k: 2.3, far: 1, sh: 2048, mips: 6, rays: true, hud: 2, skip: 1, aniso: 8 },
  { dpr: 1.5, msaa: 4, scale: 1, k: 2.3, far: 1, sh: 2048, mips: 6, rays: true, hud: 2, skip: 1, aniso: 8 },
];
if (PHONE) [[1.25, 0.72], [1.25, 0.85], [1.5, 1], [2.25, 1]].forEach(([d, s], i) => Object.assign(LEVELS[i], { dpr: d, scale: s }));
const LV = { min: 0, low: 1, mid: 2, high: 3 };
function setLevel(i, scale) {
  const L = LEVELS[i], auto = OPT.quality === 'auto'; QUAL.level = i; QUAL.dpr = auto && i === 3 ? (PHONE ? 2 : 1.25) : L.dpr; QUAL.msaa = L.msaa; QUAL.mips = L.mips; QUAL.rays = L.rays; QUAL.hud = L.hud; QUAL.skip = L.skip; QUAL.far = L.far; TERR.K = L.k; POST.scale = scale || L.scale;
  if (sun.shadow.mapSize.x !== L.sh) { sun.shadow.mapSize.set(L.sh, L.sh); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  for (const k in IMG) if (IMG[k].anisotropy !== L.aniso && !k.startsWith('sky')) { IMG[k].anisotropy = L.aniso; const h = renderer.properties.get(IMG[k]).__webglTexture, x = h && gl.getExtension('EXT_texture_filter_anisotropic'); if (x) { renderer.state.bindTexture(gl.TEXTURE_2D, h); gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(L.aniso, gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); renderer.state.unbindTexture(); } } // set on the live texture: sending the picture again would stall the game
  sizePost(true); sizeHud();
}
// automatic quality: resolution first, then the next level down. Climbs back only to levels that have not already proved too heavy
const AUTO = { acc: 0, n: 0, hold: 0, bad: 9, half: false };
const startLevel = () => { if (OPT.auto >= 0) return OPT.auto; let r = ''; try { const e = gl.getExtension('WEBGL_debug_renderer_info'); r = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; } catch (e) { /* hidden by the browser */ } if (/swiftshader|llvmpipe|basic render/i.test(r)) return 0; if ((navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2) return 0; return PHONE || (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4 ? 2 : 3; };
function applyQuality() { AUTO.acc = AUTO.n = 0; AUTO.hold = 0; AUTO.bad = 9; AUTO.half = false; if (OPT.quality === 'auto') { const i = startLevel(); setLevel(i, i === 3 ? 1 : undefined); } else setLevel(LV[OPT.quality] ?? 2); }
function adapt(raw) {
  if (OPT.quality !== 'auto' || document.hidden || raw > 0.25 || AUTO.half || OPT.fps === '30') return; AUTO.acc += raw; if (++AUTO.n < 45) return; const ms = AUTO.acc / AUTO.n * 1000; AUTO.acc = AUTO.n = 0; AUTO.ms = ms; const i = QUAL.level, keep = () => { OPT.auto = QUAL.level; store.save(); };
  if (ms > 21) {
    AUTO.hold = 14; const floor = i ? 0.7 : 0.45; if (POST.scale > floor + 0.01) { POST.scale = Math.max(floor, POST.scale * (ms > 30 ? 0.78 : 0.9)); sizePost(true); }
    else if (i > 0) { AUTO.bad = i; setLevel(ms > 45 ? 0 : i - 1); keep(); } else if (ms > 24) AUTO.half = true; // nothing left to drop: an even 30 beats an uneven 40
  } else if (ms < 17.4 && --AUTO.hold < 0) { AUTO.hold = 14; if (POST.scale < 0.99) { POST.scale = Math.min(1, POST.scale * 1.1); sizePost(true); } else if (i < 3 && i + 1 < AUTO.bad) { setLevel(i + 1, 0.8); keep(); } }
}
const frameGap = () => (OPT.fps === '30' || AUTO.half ? 31 : 0); // milliseconds to let pass between frames
