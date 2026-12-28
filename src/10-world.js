// =============================================================== ROUTE: one 55+ km canyon folded three times across a 20 km map
// control points: x km, z km, half width of the canyon floor (m), meander amplitude 0..1
const CP = [
  [-9.0, -6.2, 190, 0], [-6.6, -6.9, 170, 1], [-3.6, -5.9, 130, 1], [-0.6, -6.8, 78, 1], [2.4, -6.0, 66, 1], [5.0, -6.6, 120, 0.7],
  [7.3, -4.7, 1000, 0], [7.2, -1.7, 620, 0], [4.8, 0.1, 160, 0.7], [2.0, -0.6, 120, 1], [-1.0, 0.6, 170, 1], [-4.0, -0.3, 92, 1], [-6.5, 0.5, 170, 0.5],
  [-8.0, 2.7, 950, 0], [-6.9, 5.2, 420, 0], [-4.3, 6.4, 74, 0.8], [-1.4, 5.6, 60, 1], [1.6, 6.8, 66, 1], [4.4, 5.8, 90, 0.7], [7.0, 6.2, 1050, 0], [8.4, 6.5, 1000, 0],
];
const HALF = 10240, DS = 10;
const path = (() => {
  const crv = new THREE.CatmullRomCurve3(CP.map(([x, z]) => V3(x * 1000, 0, z * 1000)), false, 'centripetal');
  const n0 = 6000, raw = [], p = V3(), t = V3(); let L = 0, last = null;
  const cpS = [];
  for (let i = 0; i <= n0; i++) {
    const u = i / n0 * (CP.length - 1), k = Math.min(CP.length - 2, Math.floor(u)), f = u - k, g = f * f * (3 - 2 * f);
    crv.getPoint(i / n0, p); crv.getTangent(i / n0, t);
    if (last) L += p.distanceTo(last); last = p.clone();
    const am = lerp(CP[k][3], CP[k + 1][3], g), off = am * (215 * Math.sin(L / 2350 * Math.PI * 2) + 120 * Math.sin(L / 3900 * Math.PI * 2 + 1.1));
    raw.push([p.x - t.z * off, p.z + t.x * off, Math.exp(lerp(Math.log(CP[k][2]), Math.log(CP[k + 1][2]), g))]);
  }
  // resample to constant 10 m steps, then relax so no bend is tighter than the jet can fly
  const X = [], Z = [], W = []; let acc = 0; X.push(raw[0][0]); Z.push(raw[0][1]); W.push(raw[0][2]);
  for (let i = 1; i < raw.length; i++) { const a = raw[i - 1], b = raw[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = DS - acc; while (d <= l) { const f = d / l; X.push(lerp(a[0], b[0], f)); Z.push(lerp(a[1], b[1], f)); W.push(lerp(a[2], b[2], f)); d += DS; } acc = l - (d - DS); }
  const n = X.length, H = new Float32Array(n), K = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = Math.max(0, i - 3), b = Math.min(n - 1, i + 3); H[i] = Math.atan2(Z[b] - Z[a], X[b] - X[a]); }
  let minR = 1e9; for (let i = 12; i < n - 12; i++) { let d = H[i + 10] - H[i - 10]; d = Math.atan2(Math.sin(d), Math.cos(d)); K[i] = d / (20 * DS); minR = Math.min(minR, 1 / Math.abs(K[i])); }
  for (const [x, z] of CP) { let b = 1e18, bi = 0; for (let i = 0; i < n; i++) { const d = (X[i] - x * 1000) ** 2 + (Z[i] - z * 1000) ** 2; if (d < b) { b = d; bi = i; } } cpS.push(bi * DS); }
  const mm = (a, f) => a.reduce((q, v) => f(q, v));
  return { X: Float64Array.from(X), Z: Float64Array.from(Z), W: Float32Array.from(W), H, K, n, len: (n - 1) * DS, cpS, minR, minX: mm(X, Math.min), maxX: mm(X, Math.max), minZ: mm(Z, Math.min), maxZ: mm(Z, Math.max) };
})();
const pathAt = (s, o = {}) => { const f = clamp(s / DS, 0, path.n - 1.001), i = Math.floor(f), t = f - i; o.x = lerp(path.X[i], path.X[i + 1], t); o.z = lerp(path.Z[i], path.Z[i + 1], t); o.h = path.H[i]; o.w = lerp(path.W[i], path.W[i + 1], t); o.k = path.K[i]; return o; };
// nearest station: local search around a hint, or the whole route
function nearestS(x, z, hint = -1, span = 1500) {
  let b = 1e18, bi = 0; const a0 = hint < 0 ? 0 : Math.max(0, Math.floor((hint - span) / DS)), a1 = hint < 0 ? path.n - 1 : Math.min(path.n - 1, Math.ceil((hint + span) / DS));
  for (let i = a0; i <= a1; i += 4) { const d = (path.X[i] - x) ** 2 + (path.Z[i] - z) ** 2; if (d < b) { b = d; bi = i; } }
  const c = bi; for (let i = Math.max(0, c - 4); i <= Math.min(path.n - 1, c + 4); i++) { const d = (path.X[i] - x) ** 2 + (path.Z[i] - z) ** 2; if (d < b) { b = d; bi = i; } }
  return { s: bi * DS, d: Math.sqrt(b) };
}
const TRJ = (() => { const N = Math.floor(path.n / 4), pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = path.X[i * 4]; pos[i * 3 + 2] = path.Z[i * 4]; } return { N, pos }; })(); // for the cockpit map
const BASIN = [6, 13, 19].map((i) => ({ x: CP[i][0] * 1000, z: CP[i][1] * 1000, s: path.cpS[i] }));
const TARGET = { x: BASIN[2].x + 250, z: BASIN[2].z + 120 };

// buttes standing in the open basins, kept clear of the flight line
const BUTTES = (() => {
  const r = seeded(77), out = [];
  for (const [b, n] of [[BASIN[0], 9], [BASIN[1], 8], [BASIN[2], 7]]) {
    for (let k = 0, tries = 0; k < n && tries < 400; tries++) {
      const a = r() * 6.283, d = 300 + r() * 1000, x = b.x + Math.cos(a) * d, z = b.z + Math.sin(a) * d, R = 55 + r() * 95;
      if (nearestS(x, z).d < R * 1.7 + 95 || out.some((q) => Math.hypot(q.x - x, q.z - z) < (q.r + R) * 1.7) || Math.hypot(x - TARGET.x, z - TARGET.z) < 620) continue;
      out.push({ x, z, r: R, h: 170 + r() * 230 }); k++;
    }
  }
  return out;
})();

// =============================================================== HEIGHTFIELD (generated on the GPU, read back for collision)
const NM = PHONE ? 3072 : 4096, CELL = HALF * 2 / NM, FARH = 40960, NF = 2048;
const HGLSL = `
uniform sampler2D tField; uniform vec4 uButte[${BUTTES.length}]; uniform vec4 uPad;
vec4 pf(vec2 p){ vec2 c = clamp(p, vec2(-${HALF - 20}.0), vec2(${HALF - 20}.0)); vec4 f = texF(tField, c/${HALF * 2}.0 + 0.5); f.x += length(p - c); return f; }
// hard caprock over soft slopes: each layer is a bench followed by a cliff, at the same elevation everywhere
float strata(float b){
  float L[9]; L[0]=14.0; L[1]=78.0; L[2]=176.0; L[3]=262.0; L[4]=352.0; L[5]=452.0; L[6]=560.0; L[7]=690.0; L[8]=860.0;
  if (b <= L[0]) return b;
  for (int i = 0; i < 8; i++) if (b < L[i+1]) { float w = L[i+1]-L[i], t = (b-L[i])/w; float c = clamp((t-0.52)/0.40, 0.0, 1.0); c = c*c*(3.0-2.0*c); return L[i] + w*(0.24*min(t/0.55, 1.0) + 0.76*c); }
  return b; }
float river(vec4 f){ float nar = 1.0 - smoothstep(60.0, 150.0, f.z); float c = f.z*mix(0.45, 0.15, nar)*sin(f.y/560.0 + 0.6*sin(f.y/1700.0)); return abs(f.w - c) - mix(24.0, 30.0, nar); }
float H(vec2 p){
  vec4 f0 = pf(p);
  float k = smoothstep(0.55, 1.5, f0.x/f0.z);
  vec2 w = vec2(fbm(p*0.0021+3.0, 3), fbm(p*0.0021+17.0, 3))*170.0 + vec2(gn(p*0.012), gn(p*0.012+7.0))*16.0;
  vec4 f = pf(p + w*k);
  float nar = 1.0 - smoothstep(60.0, 150.0, f.z), e = f.x - f.z;
  e += (ridged(p*0.0031 + 2.0, 3) - 0.62)*mix(260.0, 120.0, nar)*smoothstep(-10.0, 90.0, e);
  // plateau with mesas
  float P = 440.0 + 90.0*fbm(p*0.00042, 3);
  float mz = fbm(p*0.00052 + 9.0, 4);
  P += 120.0*smoothstep(0.10, 0.17, mz) + 150.0*smoothstep(0.24, 0.30, mz);
  float far = smoothstep(9000.0, 26000.0, length(p)); P += far*(260.0*ridged(p*0.00017, 4) + 380.0*smoothstep(0.12, 0.3, fbm(p*0.00016 + 4.0, 4)));
  float run = mix(400.0, 215.0, nar);
  float b = 9.0 + 520.0*max(e, 0.0)/run;
  // side canyons cut back into the plateau
  float t = abs(gn(p*0.00062 + 31.0) + 0.16*gn(p*0.0031)), tf = 26.0 + 0.13*max(e, 0.0);
  float tr = tf + max(0.0, t*1500.0 - 34.0)*1.15; b = min(b, max(tr, 9.0));
  float t2 = abs(gn(p*0.0013 + 71.0) + 0.12*gn(p*0.006)); b = min(b, 70.0 + 0.42*max(e, 0.0) + max(0.0, t2*760.0 - 12.0)*1.3);
  // buttes
  for (int i = 0; i < ${BUTTES.length}; i++) { vec4 q = uButte[i]; vec2 dq = p - q.xy; float r0 = length(dq); if (r0 > q.z*3.2) continue; float r = r0*(1.0 + 0.22*gn(p*0.012 + q.x) + 0.12*gn(p*0.035)); b = max(b, 9.0 + q.w*pow(clamp((q.z*2.3 - r)/(q.z*1.5), 0.0, 1.0), 1.25)); }
  float km = 60.0; { float hh = max(km - abs(b - P), 0.0)/km; b = min(b, P) - hh*hh*km*0.25; }
  float wob = 15.0*gn(p*0.0028 + 5.0) + 5.0*gn(p*0.013);
  float h = b > 14.0 ? max(strata(b + wob) - wob*0.6, 9.0) : b;
  float slopeW = smoothstep(14.0, 60.0, b);
  h += slopeW*(15.0*(ridged(p*0.019, 3) - 0.62) + 3.2*fbm(p*0.07, 3)) + (1.0 - slopeW)*(3.2*fbm(p*0.0045, 3) + 0.5*gn(p*0.06));
  { float pd = length(p - uPad.xy); h = mix(h, uPad.w, 1.0 - smoothstep(uPad.z*0.75, uPad.z, pd)); }
  // river: cut bank, bed below the water plane (y = 0)
  float rd = river(f0) + 5.0*gn(p*0.02);
  float inC = 1.0 - smoothstep(2.0, 60.0, f0.x - f0.z);
  h = mix(h, min(h, 1.2 + max(rd, 0.0)*0.42), inC);
  h = mix(h, min(h, -5.0), smoothstep(5.0, -10.0, rd)*inC);
  return h; }
`;
const HM = { h: new Float32Array(NM * NM), far: new Float32Array(NF * NF), tex: null, farTex: null, bake: null, farBake: null, field: null };
const WU = { tHeight: { value: null }, tFar: { value: null }, tBake: { value: null }, tFarBake: { value: null }, tField: { value: null } };
function sampleH(x, z) {
  let A = HM.h, N = NM, u = (x + HALF) / CELL - 0.5, v = (z + HALF) / CELL - 0.5;
  if (u < 0 || v < 0 || u >= NM - 1 || v >= NM - 1) { A = HM.far; N = NF; u = clamp((x + FARH) / (FARH * 2 / NF) - 0.5, 0, NF - 1.001); v = clamp((z + FARH) / (FARH * 2 / NF) - 0.5, 0, NF - 1.001); }
  const i = u | 0, j = v | 0, fu = u - i, fv = v - j, k = j * N + i;
  return (A[k] * (1 - fu) + A[k + 1] * fu) * (1 - fv) + (A[k + N] * (1 - fu) + A[k + N + 1] * fu) * fv;
}
function normalAt(x, z, o = V3()) { const e = 5; return o.set(sampleH(x - e, z) - sampleH(x + e, z), 2 * e, sampleH(x, z - e) - sampleH(x, z + e)).normalize(); }
const groundH = (x, z) => Math.max(0, sampleH(x, z));
function losClear(a, b, margin = 2) { const n = Math.ceil(clamp(a.distanceTo(b) / 40, 6, 90)); for (let i = 1; i < n; i++) { const t = i / n; if (sampleH(lerp(a.x, b.x, t), lerp(a.z, b.z, t)) > lerp(a.y, b.y, t) + margin) return false; } return true; }
function sunVis(x, y, z) { let r = 1; for (let t = 12; t < 2600; t *= 1.22) { const h = sampleH(x + SUN_DIR.x * t, z + SUN_DIR.z * t), yy = y + SUN_DIR.y * t; if (yy > 1000) break; r = Math.min(r, 14 * (yy - h) / t); if (r <= 0) return 0; } return clamp(r); }

async function buildHeight() {
  // route distance field: distance, station, floor width, signed offset
  const step = 6, n = Math.floor((path.n - 1) / step) + 1, d = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const k = Math.min(path.n - 1, i * step); d.set([path.X[k], path.Z[k], k * DS, path.W[k]], i * 4); }
  const seg = new THREE.DataTexture(d, n, 1, THREE.RGBAFormat, THREE.FloatType); seg.needsUpdate = true;
  const NFD = 1024, frt = new THREE.WebGLRenderTarget(NFD, NFD, { type: THREE.FloatType, magFilter: FLIN ? THREE.LinearFilter : THREE.NearestFilter, minFilter: FLIN ? THREE.LinearFilter : THREE.NearestFilter, depthBuffer: false });
  const fm = fsMat({ tSeg: { value: seg } }, `precision highp float; varying vec2 vUv; uniform sampler2D tSeg;
    void main(){ vec2 p = (vUv - 0.5)*${HALF * 2}.0; float best = 1e12; vec4 o = vec4(0.0); vec4 a = texelFetch(tSeg, ivec2(0,0), 0);
      for (int i = 1; i < ${n}; i++) { vec4 b = texelFetch(tSeg, ivec2(i,0), 0); vec2 ab = b.xy - a.xy, ap = p - a.xy; float t = clamp(dot(ap, ab)/dot(ab, ab), 0.0, 1.0); vec2 q = ap - ab*t; float dd = dot(q, q);
        if (dd < best) { best = dd; vec2 u = normalize(ab); o = vec4(0.0, mix(a.z, b.z, t), mix(a.w, b.w, t), -ap.x*u.y + ap.y*u.x); } a = b; }
      o.x = sqrt(best); gl_FragColor = o; }`);
  const tiles = async (mat, rt, N, T, msg, p0, p1) => {
    rt.scissorTest = true; let k = 0; const all = (N / T) ** 2;
    for (let y = 0; y < N; y += T) for (let x = 0; x < N; x += T) { rt.scissor.set(x, y, T, T); blit(mat, rt); gl.flush(); if (++k % 4 === 0) { loadMsg(msg, lerp(p0, p1, k / all)); await nextFrame(); } }
    rt.scissorTest = false;
  };
  await tiles(fm, frt, NFD, 256, '협곡 경로 계산', 0.05, 0.15);
  HM.field = frt; WU.tField.value = frt.texture;
  // heights, tile by tile
  const T = 1024, hrt = new THREE.WebGLRenderTarget(T, T, { type: THREE.FloatType, depthBuffer: false, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter });
  const hu = { tField: { value: frt.texture }, uButte: { value: BUTTES.map((b) => new THREE.Vector4(b.x, b.z, b.r, b.h)) }, uPad: { value: new THREE.Vector4(TARGET.x, TARGET.z, 420, 9) }, uOrg: { value: new THREE.Vector2() }, uC: { value: CELL } };
  const hm = fsMat(hu, `precision highp float; uniform vec2 uOrg; uniform float uC; ${GLSL_NOISE} ${HGLSL} void main(){ vec2 p = uOrg + gl_FragCoord.xy*uC; gl_FragColor = vec4(H(p), 0.0, 0.0, 1.0); }`);
  const buf = new Float32Array(T * T * 4);
  const grab = async (out, N, c, half, msg, p0, p1) => {
    hu.uC.value = c; let k = 0; const all = (N / T) ** 2;
    for (let y = 0; y < N; y += T) for (let x = 0; x < N; x += T) {
      hu.uOrg.value.set(-half + x * c, -half + y * c); blit(hm, hrt); renderer.readRenderTargetPixels(hrt, 0, 0, T, T, buf);
      for (let j = 0; j < T; j++) for (let i = 0, a = j * T * 4, b = (y + j) * N + x; i < T; i++, a += 4) out[b + i] = buf[a];
      loadMsg(msg, lerp(p0, p1, ++k / all)); await nextFrame();
    }
  };
  await grab(HM.h, NM, CELL, HALF, '협곡 지형 생성', 0.15, 0.4); await grab(HM.far, NF, FARH * 2 / NF, FARH, '먼 산맥 생성', 0.4, 0.45);
  hrt.dispose(); seg.dispose();
  const half = (a) => { const o = new Uint16Array(a.length); for (let i = 0; i < a.length; i++) o[i] = THREE.DataUtils.toHalfFloat(a[i]); return o; };
  const ft = (a, N) => { const t = new THREE.DataTexture(FLIN ? a : half(a), N, N, THREE.RedFormat, FLIN ? THREE.FloatType : THREE.HalfFloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  HM.tex = WU.tHeight.value = ft(HM.h, NM); HM.farTex = WU.tFar.value = ft(HM.far, NF);
  const brt = (N) => new THREE.WebGLRenderTarget(N, N, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: 8 });
  HM.bake = brt(NM); HM.farBake = brt(NF); WU.tBake.value = HM.bake.texture; WU.tFarBake.value = HM.farBake.texture;
}
// normal.xz, sun visibility (soft), sky visibility -> one RGBA8 map. Re-run when the time of day changes.
let bakeMat = null;
async function bakeLight(p0 = 0.5, p1 = 0.75) {
  if (!bakeMat) bakeMat = fsMat({ tH: { value: null }, tF: { value: HM.farTex }, uHalf: { value: 0 }, uC: { value: 0 }, uSunDir: ATMO.uSunDir }, `precision highp float; varying vec2 vUv; uniform sampler2D tH, tF; uniform float uHalf, uC; uniform vec3 uSunDir;
    float hh(vec2 p){ vec2 u = p/(2.0*uHalf)+0.5; if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0)))) return texture2D(tF, clamp(p/${FARH * 2}.0+0.5, 0.0, 1.0)).r; return texture2D(tH, u).r; }
    void main(){ vec2 p = (vUv-0.5)*2.0*uHalf; float h = hh(p);
      vec3 n = normalize(vec3(hh(p-vec2(uC,0))-hh(p+vec2(uC,0)), 2.0*uC, hh(p-vec2(0,uC))-hh(p+vec2(0,uC))));
      float vis = 1.0, t = uC*1.6; h = max(h, 0.0);
      for (int i = 0; i < 80; i++) { float y = h + 1.5 + uSunDir.y*t; if (y > 1150.0) break; vis = min(vis, 22.0*(y - hh(p + uSunDir.xz*t))/t); if (vis <= 0.0) break; t += uC*0.9 + t*0.045; }
      float ao = 0.0; for (int a = 0; a < 12; a++) { float an = float(a)*0.5236 + 0.2; vec2 dr = vec2(cos(an), sin(an)); float m = 0.0; float r = uC*2.5; for (int k = 0; k < 6; k++) { m = max(m, (hh(p + dr*r) - h)/r); r *= 2.1; } ao += 1.0 - m/sqrt(1.0+m*m); }
      gl_FragColor = vec4(n.xz*0.5+0.5, clamp(vis, 0.0, 1.0), ao/12.0); }`);
  for (const [rt, tex, half, N, T] of [[HM.bake, HM.tex, HALF, NM, 512], [HM.farBake, HM.farTex, FARH, NF, 1024]]) {
    bakeMat.uniforms.tH.value = tex; bakeMat.uniforms.uHalf.value = half; bakeMat.uniforms.uC.value = half * 2 / N;
    rt.scissorTest = true; rt.texture.generateMipmaps = false; let k = 0;
    for (let y = 0; y < N; y += T) for (let x = 0; x < N; x += T) { rt.scissor.set(x, y, T, T); if (x + T >= N && y + T >= N) rt.texture.generateMipmaps = true; blit(bakeMat, rt); gl.flush(); if (++k % 4 === 0) { loadMsg('햇빛과 그림자 계산', lerp(p0, p1, k / 68)); await nextFrame(); } }
    rt.scissorTest = false;
  }
  renderer.setRenderTarget(null);
}

// =============================================================== ROCK SHADING (terrain, arches and boulders use the same function)
const GLSL_MAP = `
uniform highp sampler2D tHeight, tFar; uniform sampler2D tBake, tFarBake; uniform highp sampler2D tField;
float edgeW(vec2 p){ vec2 a = abs(p); return smoothstep(${HALF - 500}.0, ${HALF - 40}.0, max(a.x, a.y)); }
float hMap(vec2 p){ float w = edgeW(p); float a = w < 1.0 ? textureLod(tHeight, p/${HALF * 2}.0+0.5, 0.0).r : 0.0; return w > 0.0 ? mix(a, textureLod(tFar, p/${FARH * 2}.0+0.5, 0.0).r, w) : a; }
`;
const GLSL_ROCK = `
uniform sampler2D tCliff, tCliffN, tFace, tFaceN, tGround, tGroundN, tSand; uniform float uHQ;
uniform sampler2D uJetSh; uniform mat4 uJetShM;
vec3 lay(float y){ // sandstone column: colour depends only on elevation
  float a = vn(vec2(y*0.021, 3.5)), b = vn(vec2(y*0.075, 9.5)), c = vn(vec2(y*0.33, 1.5));
  vec3 red = vec3(0.42, 0.165, 0.085), org = vec3(0.53, 0.255, 0.125), crm = vec3(0.56, 0.39, 0.255), pur = vec3(0.29, 0.135, 0.105);
  vec3 col = mix(red, org, smoothstep(0.25, 0.75, a)); col = mix(col, crm, smoothstep(0.62, 0.82, b)*0.75); col = mix(col, pur, smoothstep(0.72, 0.9, 1.0-b)*0.6);
  col = mix(col, vec3(0.60, 0.45, 0.31), smoothstep(395.0, 440.0, y)*(1.0-smoothstep(470.0, 520.0, y))*0.55);
  return col*(0.82 + 0.36*c); }
float cloudSh(vec2 p){ return 1.0 - 0.55*smoothstep(0.08, 0.34, fbm(p*0.00033 + vec2(uTime*0.004, uTime*0.0015), 3)); }
float jetShadow(vec3 wp){ vec4 q = uJetShM*vec4(wp, 1.0); vec2 u = q.xy; if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0))) || q.z < 0.0) return 1.0;
  float b = 0.004 + min(q.z, 1.0)*0.02, s = 0.0; for (int i = 0; i < 5; i++) for (int j = 0; j < 5; j++) s += texture2D(uJetSh, u + (vec2(float(i), float(j)) - 2.0)*b*0.5).r; return 1.0 - 0.9*s/25.0; }
void rock(vec3 wp, vec3 N, float moist, out vec3 alb, out vec3 n){
  float dist = length(wp - cameraPosition); float slope = 1.0 - N.y;
  float brk = vn(wp.xz*0.05)*0.5 + vn(wp.xz*0.17)*0.5;
  float cl = smoothstep(0.20, 0.42, slope + 0.10*(brk - 0.5));
  float yw = wp.y + 16.0*gn(wp.xz*0.0021) + 3.0*gn(wp.xz*0.017);
  vec3 L = lay(yw); n = N;
  vec3 cliff = vec3(0.0);
  float nearW = 1.0 - smoothstep(250.0, 900.0, dist), midW = 1.0 - smoothstep(1500.0, 5000.0, dist);
  if (cl > 0.01) {
    vec2 bw = pow(abs(N.xz), vec2(4.0)); bw /= bw.x + bw.y + 1e-4;
    vec2 uX = vec2(wp.z, wp.y), uZ = vec2(wp.x, wp.y); vec3 c1 = vec3(0.0), c2 = vec3(0.0); vec2 d1 = vec2(0.0), d2 = vec2(0.0);
    float fm = smoothstep(0.40, 0.62, vn(vec2(wp.x + wp.z, wp.y*0.4)*0.012 + 4.0));     // some walls split into vertical slabs
    vec3 a = texture2D(tCliff, uX/64.0).rgb*bw.x + texture2D(tCliff, uZ/64.0).rgb*bw.y;
    vec3 v = texture2D(tFace, uX/52.0).rgb*bw.x + texture2D(tFace, uZ/52.0).rgb*bw.y;
    float la = dot(a, vec3(0.333))/0.13, lv = dot(v, vec3(0.333))/0.26;
    float lum = mix(la, lv, fm*0.8);
    if (nearW > 0.0) { vec3 q = texture2D(tCliff, uX/13.0 + 0.37).rgb*bw.x + texture2D(tCliff, uZ/13.0 + 0.37).rgb*bw.y; lum *= mix(1.0, dot(q, vec3(0.333))/0.13, 0.6*nearW); }
    vec3 nx = texture2D(tCliffN, uX/64.0).xyz*2.0-1.0, nz = texture2D(tCliffN, uZ/64.0).xyz*2.0-1.0;
    vec3 fx = texture2D(tFaceN, uX/52.0).xyz*2.0-1.0, fz = texture2D(tFaceN, uZ/52.0).xyz*2.0-1.0;
    nx = mix(nx, fx, fm*0.8); nz = mix(nz, fz, fm*0.8);
    if (nearW > 0.0) { nx.xy += (texture2D(tCliffN, uX/13.0 + 0.37).xy*2.0-1.0)*0.8*nearW; nz.xy += (texture2D(tCliffN, uZ/13.0 + 0.37).xy*2.0-1.0)*0.8*nearW; }
    vec3 dn = vec3(0.0, nx.y, nx.x)*bw.x + vec3(nz.x, nz.y, 0.0)*bw.y;
    n = normalize(N + dn*1.15*cl*mix(0.45, 1.0, midW));
    cliff = L*clamp(mix(1.0, lum, 0.85), 0.25, 2.2);
    float along = wp.x*N.z - wp.z*N.x; // horizontal coordinate on the wall
    float streak = vn(vec2(along*0.09, wp.y*0.008))*0.6 + vn(vec2(along*0.31, wp.y*0.02))*0.4;
    cliff *= mix(vec3(1.0), vec3(0.52, 0.44, 0.42), smoothstep(0.55, 0.85, streak)*0.7);
    cliff = mix(cliff, cliff*vec3(1.25, 1.12, 0.98), smoothstep(0.62, 0.9, 1.0 - streak)*0.4);
  }
  vec3 g1 = texture2D(tGround, wp.xz/11.0).rgb, sd = texture2D(tSand, wp.xz/17.0).rgb;
  vec3 gm = texture2D(tGround, wp.xz/97.0 + 0.3).rgb;
  float sandy = smoothstep(0.42, 0.62, vn(wp.xz*0.011) + 0.25*(1.0 - smoothstep(0.02, 0.12, slope)) - 0.1);
  float lg = 0.92*mix(dot(gm, vec3(0.333))/0.16, dot(mix(g1, sd*0.55, sandy), vec3(0.333))/0.16, mix(0.35, 0.8, nearW));
  vec3 soil = mix(vec3(0.36, 0.19, 0.105), vec3(0.45, 0.275, 0.165), sandy); soil = mix(soil, L, 0.35);
  soil *= clamp(mix(1.0, lg, 0.9), 0.35, 1.9)*(0.85 + 0.3*vn(wp.xz*0.0037));
  // sage and dry grass read as mottling from far away
  float veg = smoothstep(0.50, 0.75, vn(wp.xz*0.23)*0.5 + vn(wp.xz*0.055)*0.5)*(1.0 - smoothstep(0.10, 0.30, slope));
  soil = mix(soil, vec3(0.205, 0.205, 0.115)*(0.7+0.6*brk), veg*0.55);
  soil = mix(soil, mix(vec3(0.085, 0.10, 0.038), vec3(0.20, 0.165, 0.075), smoothstep(0.25, 0.75, vn(wp.xz*0.031)*0.6 + brk*0.4))*(0.55 + 0.9*brk)*clamp(lg, 0.5, 1.5), moist*(0.55 + 0.45*smoothstep(0.3, 0.6, vn(wp.xz*0.013))));
  if (nearW > 0.0) { vec3 q = texture2D(tGroundN, wp.xz/11.0).xyz*2.0-1.0; n = normalize(n + vec3(q.x, 0.0, -q.y)*0.8*nearW*(1.0-cl)); }
  alb = mix(soil, cliff, cl);
}
`;
const ROCKU = { tCliff: { value: null }, tCliffN: { value: null }, tFace: { value: null }, tFaceN: { value: null }, tGround: { value: null }, tGroundN: { value: null }, tSand: { value: null }, uHQ: { value: 1 } };

// =============================================================== TERRAIN: quadtree patches, one instanced draw, heights morphed in the vertex shader
const TERR = { K: 2.3, mesh: null, attr: null, count: 0, max: 900 };
const GRID = 64;
function buildTerrain() {
  Object.assign(ROCKU, { tCliff: { value: IMG.cliff }, tCliffN: { value: IMG.cliff_nor }, tFace: { value: IMG.face }, tFaceN: { value: IMG.face_nor }, tGround: { value: IMG.ground }, tGroundN: { value: IMG.ground_nor }, tSand: { value: IMG.sand } });
  const g = new THREE.InstancedBufferGeometry(), p = [], ix = [];
  for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) p.push(i, 0, j);
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) { const a = j * (GRID + 1) + i, b = a + 1, c = a + GRID + 1, d = c + 1; if ((i + j) & 1) ix.push(a, c, b, b, c, d); else ix.push(a, c, d, a, d, b); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  TERR.attr = new THREE.InstancedBufferAttribute(new Float32Array(TERR.max * 3), 3); TERR.attr.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aN', TERR.attr);
  TERR.mat = new THREE.ShaderMaterial({
    uniforms: { ...ATMO, ...WU, ...ROCKU, uK: { value: TERR.K }, uEyeXZ: { value: new THREE.Vector2() } },
    vertexShader: `attribute vec3 aN; uniform float uK; uniform vec2 uEyeXZ; varying vec3 vW; ${GLSL_MAP}
      void main(){ float c = aN.z/${GRID}.0; vec2 p = aN.xy + position.xz*c; float d = length(p - uEyeXZ);
        float m = clamp((d/(2.0*aN.z*uK) - 0.72)/0.25, 0.0, 1.0); p -= mod(position.xz, 2.0)*c*m;
        vW = vec3(p.x, hMap(p), p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vW; ${GLSL_NOISE} ${GLSL_MAP} ${GLSL_ATMO} ${GLSL_ROCK}
      void main(){ float w = edgeW(vW.xz); vec4 b = texture2D(tBake, vW.xz/${HALF * 2}.0+0.5); if (w > 0.0) b = mix(b, texture2D(tFarBake, vW.xz/${FARH * 2}.0+0.5), w);
        vec2 q = b.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q, q))), q.y);
        float moist = 0.0; if (vW.y < 34.0) { vec4 f = texF(tField, vW.xz/${HALF * 2}.0+0.5); moist = (1.0 - smoothstep(3.0, 15.0 + 9.0*vn(vW.xz*0.02), vW.y))*smoothstep(0.9, 1.6, vW.y)*(1.0-smoothstep(60.0, 200.0, f.x - f.z))*0.85; }
        vec3 alb, n; rock(vW, normalize(N), moist, alb, n);
        if (vW.y < 2.2) alb *= mix(0.42, 1.0, smoothstep(-0.4, 2.2, vW.y));       // wet bank
        float ao = b.w*b.w*0.35 + b.w*0.65; float vis = b.z*cloudSh(vW.xz)*jetShadow(vW);
        gl_FragColor = vec4(applyFog(lit(alb, n, vis, ao, vW), vW), 1.0); }`,
  });
  TERR.mesh = new THREE.Mesh(g, TERR.mat); TERR.mesh.frustumCulled = false; scene.add(TERR.mesh);
}
const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4(), _bx = new THREE.Box3();
function updateTerrain(cam) {
  const ex = cam.position.x, ez = cam.position.z, K = TERR.K, A = TERR.attr.array; let n = 0;
  cam.updateMatrixWorld(); _pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm);
  const rec = (x, z, s) => {
    _bx.min.set(x, -8, z); _bx.max.set(x + s, s > 5000 || Math.abs(x) > HALF - 400 || Math.abs(z) > HALF - 400 ? 1500 : 760, z + s);
    if (!_fr.intersectsBox(_bx)) return;
    const dx = Math.max(x - ex, 0, ex - x - s), dz = Math.max(z - ez, 0, ez - z - s), d = Math.hypot(dx, dz);
    if (s > 320 && d < s * K) { const h = s / 2; rec(x, z, h); rec(x + h, z, h); rec(x, z + h, h); rec(x + h, z + h, h); return; }
    if (n < TERR.max) { A[n * 3] = x; A[n * 3 + 1] = z; A[n * 3 + 2] = s; n++; }
  };
  for (let i = -2; i < 2; i++) for (let j = -2; j < 2; j++) rec(i * 20480, j * 20480, 20480);
  TERR.attr.needsUpdate = true; TERR.mesh.geometry.instanceCount = n; TERR.count = n;
  TERR.mat.uniforms.uEyeXZ.value.set(ex, ez); TERR.mat.uniforms.uK.value = K;
}

// =============================================================== SKY (photograph) + sun disc
let skyMat, skyMesh;
const GLSL_SKY = `uniform sampler2D tSky; uniform float uSkyRot, uSkyMul, uSkyTilt;
  vec3 skyTex(vec3 d){ float el = asin(clamp(d.y, -1.0, 1.0)); el = el - uSkyTilt*max(0.0, 1.0 - abs(el)/1.4); float v = (1.5707963 - el)/3.1415927*2048.0/1088.0; float u = atan(d.z, d.x)/6.2831853 + uSkyRot; vec3 c = textureGrad(tSky, vec2(u, 1.0 - v), vec2(0.0), vec2(0.0)).rgb; return pow(c, vec3(2.2))*4.0*uSkyMul; }
`;
const SKYU = { tSky: { value: null }, uSkyRot: { value: 0 }, uSkyMul: { value: 1 }, uSkyTilt: { value: 0 } };
function buildSky() {
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...ATMO, ...SKYU, uEnv: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `precision highp float; varying vec3 vD; uniform float uEnv; ${GLSL_ATMO} ${GLSL_SKY}
      void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d); float s = max(dot(d, uSunDir), 0.0);
        c = mix(hazeCol(d), c, smoothstep(-0.015, 0.13, d.y)*0.92 + 0.08*step(0.0, d.y));
        if (uEnv > 0.5) { c = mix(uBounce*1.1, c, smoothstep(-0.05, 0.22, d.y)); c += uSunCol*0.5*pow(s, 60.0); }
        else { c += uSunCol*(0.10*pow(s, 24.0) + 0.55*pow(s, 420.0)) + uSunCol*22.0*smoothstep(0.99996, 0.999985, s); }
        gl_FragColor = vec4(c, 1.0); }` });
  skyMesh = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), skyMat); skyMesh.frustumCulled = false; skyMesh.renderOrder = -10; scene.add(skyMesh);
}
const pmrem = new THREE.PMREMGenerator(renderer); let envRT = null;
function applyTime(name) {
  const S = SKY[name], el = S.elev * DEG;
  SUN_DIR.set(Math.cos(el) * Math.cos(S.az), Math.sin(el), Math.cos(el) * Math.sin(S.az));
  SKYU.tSky.value = IMG[S.key]; SKYU.uSkyRot.value = S.u - S.az / (Math.PI * 2); SKYU.uSkyMul.value = S.skyMul; SKYU.uSkyTilt.value = ((S.elev - (S.realElev ?? S.elev)) * DEG) * 1.19;
  ATMO.uSunCol.value.set(...S.sun).multiplyScalar(S.sunI); ATMO.uAmb.value.set(...S.amb).multiplyScalar(S.ambI); ATMO.uBounce.value.set(...S.bounce).multiplyScalar(S.sunI * 0.22);
  ATMO.uHaze.value.set(...S.haze); ATMO.uHazeSun.value.set(...S.hazeSun); ATMO.uFog.value = S.fog;
  sun.color.setRGB(...S.sun); sun.intensity = S.sunI * Math.PI; hemi.color.setRGB(...S.amb).lerp(new THREE.Color(0.5, 0.45, 0.4), 0.6); hemi.groundColor.setRGB(...S.bounce); hemi.intensity = 1.1;
  scene.fog.color.setRGB(...S.haze); scene.fog.density = S.fog * 0.9;
  const es = new THREE.Scene(), m = new THREE.Mesh(skyMesh.geometry, skyMat.clone()); m.material.uniforms = { ...skyMat.uniforms, uEnv: { value: 1 } }; es.add(m);
  if (envRT) envRT.dispose(); const ac = renderer.autoClear; renderer.autoClear = true; envRT = pmrem.fromScene(es, 0, 0.1, 5000); renderer.autoClear = ac; scene.environment = envRT.texture; scene.environmentIntensity = 0.7;
  WORLD.time = name; WORLD.S = S;
}
const WORLD = { time: null, S: SKY.day };

// =============================================================== RIVER: reflects the real canyon walls by marching the height map
let water;
function buildWater() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...ATMO, ...WU, ...SKYU, ...ROCKU },
    vertexShader: 'varying vec3 vW; void main(){ vW = vec3(position.x, 0.0, position.z); gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }',
    fragmentShader: `precision highp float; varying vec3 vW; ${GLSL_NOISE} ${GLSL_MAP} ${GLSL_ATMO} ${GLSL_SKY} ${GLSL_ROCK}
      void main(){ float h = hMap(vW.xz); if (h > 0.6) discard; float depth = max(0.0, -h); float dist = length(vW - cameraPosition);
        vec4 f = texF(tField, vW.xz/${HALF * 2}.0+0.5); vec4 bk = texture2D(tBake, vW.xz/${HALF * 2}.0+0.5);
        vec2 p = vW.xz; float t = uTime; float fade = 1.0/(1.0 + dist*0.004);
        vec2 g = vec2(gn(p*0.09 + t*0.35), gn(p*0.09 + 9.0 - t*0.3))*0.045 + vec2(gn(p*0.42 + t*0.9), gn(p*0.42 + 5.0 + t*0.8))*0.07*fade + vec2(gn(p*1.7 - t*1.6), gn(p*1.7 + 3.0 + t*1.7))*0.07*fade*fade;
        vec3 n = normalize(vec3(g.x, 1.0, g.y)); vec3 V = normalize(cameraPosition - vW); vec3 R = reflect(-V, n); R.y = abs(R.y) + 0.004; R = normalize(R);
        float fr = 0.03 + 0.97*pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 rc = skyTex(R); float s = 6.0; vec3 hp; bool hit = false;
        for (int i = 0; i < 26; i++) { hp = vW + R*s; if (hp.y > 760.0) break; if (hMap(hp.xz) > hp.y) { hit = true; break; } s *= 1.24; }
        if (hit) { vec4 hb = texture2D(tBake, hp.xz/${HALF * 2}.0+0.5); vec2 q = hb.xy*2.0-1.0; vec3 N = vec3(q.x, sqrt(max(0.0025, 1.0-dot(q,q))), q.y); vec3 a = mix(vec3(0.5,0.31,0.2), lay(hp.y), smoothstep(0.2, 0.45, 1.0-N.y)); rc = applyFog(lit(a, N, hb.z, hb.w, hp), hp); }
        float vis = bk.z*cloudSh(p);
        vec3 body = mix(vec3(0.16, 0.115, 0.06), vec3(0.035, 0.075, 0.06), smoothstep(0.3, 3.5, depth)); body *= uSunCol*0.32*vis*max(uSunDir.y,0.25) + uAmb*0.8*bk.w;
        vec3 c = mix(body, rc, fr) + uSunCol*vis*pow(max(dot(R, uSunDir), 0.0), 700.0)*14.0;
        float nar = 1.0 - smoothstep(60.0, 150.0, f.z); float rap = smoothstep(0.30, 0.62, vn(vec2(f.y*0.004, 2.0)))*nar;
        float foam = smoothstep(0.55, 0.0, depth + 0.35*gn(p*0.5 + t))*0.5 + rap*smoothstep(0.50, 0.85, vn(vec2(f.y*0.05 - t*0.7, f.w*0.22))*0.55 + vn(vec2(f.y*0.33 - t*2.6, f.w*0.9))*0.45)*0.7;
        c = mix(c, vec3(0.80, 0.78, 0.74)*(uSunCol*0.36*vis + uAmb*bk.w), clamp(foam*(0.15 + 0.6*vn(p*1.3 - t) + 0.7*vn(p*4.1 + t*1.3)), 0.0, 0.9)); c *= mix(1.0, jetShadow(vW), 0.6);
        gl_FragColor = vec4(applyFog(c, vW), clamp(smoothstep(0.0, 0.7, depth) + foam*0.6, 0.0, 1.0)); }` });
  const g = new THREE.PlaneGeometry(HALF * 2, HALF * 2, 1, 1); g.rotateX(-Math.PI / 2);
  water = new THREE.Mesh(g, m); water.frustumCulled = false; water.renderOrder = 1; scene.add(water);
}

// =============================================================== SCATTER: shrubs, trees and boulders placed by the vertex shader around the camera
const SCAT = [];
function cardTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = seeded(kind === 'leaf' ? 5 : 9);
  if (kind === 'shrub') {
    for (let k = 0; k < 420; k++) { const a = (r() - 0.5) * 2.5, L = 70 + r() * 150, bx = 128 + (r() - 0.5) * 40, g = 95 + r() * 120; x.strokeStyle = `rgb(${g},${g * 0.98},${g * 0.82})`; x.lineWidth = 1.4 + r() * 1.6; x.beginPath(); x.moveTo(bx, 254); x.quadraticCurveTo(bx + Math.sin(a) * L * 0.4, 254 - Math.cos(a) * L * 0.7, bx + Math.sin(a) * L, 254 - Math.cos(a) * L); x.stroke(); }
    for (let k = 0; k < 900; k++) { const a = (r() - 0.5) * 2.7, L = 70 + r() * 150, g = 110 + r() * 145; x.fillStyle = `rgb(${g},${g},${g * 0.86})`; x.beginPath(); x.ellipse(128 + Math.sin(a) * L, 254 - Math.cos(a) * L, 2 + r() * 4, 1.5 + r() * 2.4, r() * 6, 0, 7); x.fill(); }
  } else {
    for (let k = 0; k < 2300; k++) { const a = r() * 6.283, d = Math.pow(r(), 0.62) * 122 * (0.72 + 0.28 * Math.sin(a * 5 + 2 * Math.sin(a * 3))), px = 128 + Math.cos(a) * d, py = 128 + Math.sin(a) * d * 0.85, g = clamp(150 - (py - 128) * 0.7 + (r() - 0.5) * 110, 40, 255); x.fillStyle = `rgb(${g},${g},${g * 0.9})`; x.beginPath(); x.ellipse(px, py, 2 + r() * 3.4, 1.4 + r() * 2, r() * 6, 0, 7); x.fill(); }
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function scatter({ geo, cell, n, kind, tex, size }) {
  const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
  const id = new Float32Array(n * n * 2); let c = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { id[c++] = i - n / 2; id[c++] = j - n / 2; }
  // the ids are kept in square blocks, so whole blocks behind the camera or out of reach can be left out
  const B = 10, blocks = []; for (let j = 0; j < n; j += B) for (let i = 0; i < n; i += B) { const a = []; for (let v = j; v < Math.min(n, j + B); v++) for (let u = i; u < Math.min(n, i + B); u++) a.push(u - n / 2, v - n / 2); blocks.push({ a: new Float32Array(a), x0: i - n / 2, z0: j - n / 2, x1: Math.min(n, i + B) - n / 2, z1: Math.min(n, j + B) - n / 2 }); }
  const ids = new THREE.InstancedBufferAttribute(id, 2); ids.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aId', ids); g.instanceCount = n * n;
  const m = new THREE.ShaderMaterial({ side: kind === 'rock' ? THREE.FrontSide : THREE.DoubleSide, alphaToCoverage: kind !== 'rock',
    uniforms: { ...ATMO, ...WU, ...ROCKU, tCard: { value: tex || null }, uCell: { value: cell }, uEye: { value: V3() }, uFwd: { value: new THREE.Vector2() }, uR: { value: cell * n / 2 } },
    vertexShader: `precision highp float; attribute vec2 aId; ${kind === 'rock' ? '' : 'attribute float aKind;'} uniform float uCell, uR; uniform vec3 uEye; uniform vec2 uFwd; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; ${GLSL_NOISE} ${GLSL_MAP}
      void main(){ vec2 id = floor(uEye.xz/uCell) + aId; vec2 r = h22(id), r2 = h22(id + 71.7); vec2 p = (id + r)*uCell; vec2 dl = p - uEye.xz; float D = length(dl);
        gl_Position = vec4(3.0, 3.0, 3.0, 1.0); vW = vec3(0.0); vN = vec3(0.0,1.0,0.0); vUv = vec2(0.0); vVis = vAo = vK = 0.0; vTint = vec3(1.0);
        if (D > uR*0.98 || (D > 60.0 && dot(dl/D, uFwd) < 0.1*length(uFwd))) return;
        float h = hMap(p); if (h < 1.4) return;
        vec4 b = textureLod(tBake, p/${HALF * 2}.0+0.5, 1.0); vec2 q = b.xy*2.0-1.0; float ny = sqrt(max(0.0, 1.0-dot(q,q))); vec4 f = textureLod(tField, p/${HALF * 2}.0+0.5, 0.0);
        float edge = 1.0 - smoothstep(0.72, 0.98, D/uR); float S = 0.0;
        ${kind === 'shrub' ? `float wet = 1.0 - smoothstep(5.0, 16.0, h); float cl = smoothstep(0.30, 0.78, 0.6*vn(p*0.016) + 0.4*vn(p*0.055 + 9.0)); float den = (0.10 + 0.95*cl)*(0.55 + 0.45*wet); if (r2.x > den || ny < 0.80) return; S = (0.32 + 0.55*r2.y + 1.5*pow(r2.y, 7.0))*(1.0 + 0.7*wet)*(0.7 + 0.5*cl); vTint = mix(mix(vec3(0.36,0.34,0.21), vec3(0.50,0.36,0.19), r.y), mix(vec3(0.17,0.21,0.075), vec3(0.36,0.31,0.13), r.x), wet*(0.4 + 0.6*r2.y));` : ''}
        ${kind === 'tree' ? `float wet = (1.0 - smoothstep(6.0, 18.0, h))*smoothstep(2.0, 3.0, h); float rim = smoothstep(330.0, 420.0, h)*0.10 + 0.03; float den = max(wet*0.75*smoothstep(0.35, 0.6, vn(p*0.012)), rim); if (r2.x > den || ny < 0.86) return; if (f.x < 26.0 && wet > 0.1) return; S = mix(0.55 + 0.35*r2.y, 0.9 + 0.75*r2.y, wet); vTint = mix(vec3(0.11,0.13,0.065), mix(vec3(0.13,0.17,0.055), vec3(0.32,0.22,0.05), step(0.84, r.y)), wet)*(0.75 + 0.5*r2.x);` : ''}
        ${kind === 'rock' ? `float tal = smoothstep(0.97, 0.80, ny)*smoothstep(0.55, 0.72, ny); if (r2.x > 0.10 + 0.6*tal) return; S = 0.5 + 5.5*pow(r2.y, 5.0) + 1.3*tal*r.x;` : ''}
        S *= edge; if (S < 0.02) return;
        float a = r.x*6.2831; mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a)); vec3 o = position; vec3 nn = normal;
        ${kind === 'rock' ? 'o *= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); nn /= vec3(1.0 + 0.5*r.y, 0.65 + 0.35*r.x, 1.0); o.y -= 0.12;' : ''}
        o.xz = R*o.xz; nn.xz = R*nn.xz; o *= S;
        ${kind !== 'rock' ? 'vK = aKind; o.xz += vec2(sin(uTime*1.7 + p.x), cos(uTime*1.4 + p.y))*0.02*o.y;' : ''}
        vW = vec3(p.x, h - 0.06, p.y) + o; vN = normalize(nn); vUv = uv; vVis = b.z; vAo = b.w; gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0); }`.replace('precision highp float;', 'uniform float uTime;'),
    fragmentShader: `precision highp float; varying vec3 vW, vN, vTint; varying vec2 vUv; varying float vVis, vAo, vK; uniform sampler2D tCard; ${GLSL_NOISE} ${GLSL_ATMO} ${kind === 'rock' ? GLSL_ROCK : ''}
      void main(){ ${kind === 'rock' ? 'vec3 alb, n; vec3 N = normalize(vN); rock(vW, normalize(vec3(N.x, N.y*0.35, N.z)), 0.0, alb, n); gl_FragColor = vec4(applyFog(lit(alb, normalize(N + n*0.6), vVis, vAo*(0.6 + 0.4*N.y), vW), vW), 1.0);'
    : `vec4 t = texture2D(tCard, vUv); if (vK > 0.5) t = vec4(0.45, 0.36, 0.28, 1.0); ${kind === 'shrub' ? 't.a *= smoothstep(1.0, 0.62, length((vUv - vec2(0.5, 0.08))*vec2(2.0, 1.12)));' : 't.a *= smoothstep(1.02, 0.7, length(vUv - 0.5)*2.0) + step(0.5, vK);'} float a = (t.a - 0.42)/max(fwidth(t.a), 0.001) + 0.5; if (a < 0.05) discard;
        vec3 N = normalize(vN); vec3 alb = (vK > 0.5 ? t.rgb*0.4 : vTint*(0.18 + 1.5*t.r*t.r)); float back = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.0), 3.0);
        vec3 c = lit(alb, N, vVis, vAo, vW) + alb*uSunCol*vVis*(0.10 + 0.6*back) + alb*(uAmb*0.5 + uBounce*0.5); gl_FragColor = vec4(applyFog(c, vW), clamp(a, 0.0, 1.0)); `}
      }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; scene.add(mesh); SCAT.push({ mesh, m, g, ids, blocks, cell, R: cell * n / 2 }); return mesh;
}
function buildScatter() {
  const card = (w, h, x, y, z, ry, rx = 0, up = 0.75, uv = null) => { const g = new THREE.PlaneGeometry(w, h); g.rotateX(rx); g.rotateY(ry); const n = g.attributes.normal; g.translate(x, y, z); const p = g.attributes.position; for (let i = 0; i < 4; i++) { const v = V3(p.getX(i), (p.getY(i) - y) * 0.6, p.getZ(i)).normalize(); v.y += up; v.normalize(); n.setXYZ(i, v.x, v.y, v.z); } g.setAttribute('aKind', new THREE.Float32BufferAttribute([0, 0, 0, 0], 1)); return g; };
  const shrub = mergeGeometries([0, 1.05, 2.1].map((a) => card(1.7, 1.15, 0, 0.5, 0, a)));
  const r = seeded(31), parts = [];
  for (let k = 0; k < 26; k++) { const a = k * 2.4, e = (k / 25) * 1.9 - 0.75, q = Math.cos(e * 0.8) * (1.5 + 1.1 * r()); parts.push(card(2.5 + r() * 1.4, 2.1 + r() * 1.1, Math.cos(a) * q, 5.3 + e * 2.5, Math.sin(a) * q, r() * 6.28, (r() - 0.5) * 1.4, 0.35)); }
  const trunk = new THREE.CylinderGeometry(0.16, 0.34, 5, 6, 1, true); trunk.translate(0, 2.4, 0); trunk.setAttribute('aKind', new THREE.Float32BufferAttribute(new Array(trunk.attributes.position.count).fill(1), 1)); parts.push(trunk);
  const tree = mergeGeometries(parts);
  let rock = new THREE.IcosahedronGeometry(1, 2); { const p = rock.attributes.position, v = V3(); const h = (a, b, c) => { const q = Math.sin(a * 12.7 + b * 31.1 + c * 7.3) * 43.5; return q - Math.floor(q); };
    const cut = [...Array(9)].map((_, i) => ({ n: V3(h(i, 1, 2) - 0.5, h(i, 3, 4) - 0.5, h(i, 5, 6) - 0.5).normalize(), d: 0.62 + 0.22 * h(i, 7, 8) }));
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const c of cut) { const d = v.dot(c.n); if (d > c.d) v.addScaledVector(c.n, c.d - d); } p.setXYZ(i, v.x, v.y, v.z); } rock.computeVertexNormals(); }
  scatter({ geo: shrub, cell: 4.6, n: 170, kind: 'shrub', tex: cardTex('shrub') });
  scatter({ geo: tree, cell: 17, n: 150, kind: 'tree', tex: cardTex('leaf') });
  scatter({ geo: rock, cell: 13, n: 84, kind: 'rock' });
}
const _sf = V3();
function updateScatter(cam) { cam.getWorldDirection(_sf); const l = Math.hypot(_sf.x, _sf.z) || 1; for (const s of SCAT) { s.m.uniforms.uEye.value.copy(cam.position); s.m.uniforms.uFwd.value.set(_sf.x / l, _sf.z / l); if (Math.abs(_sf.y) > 0.75) s.m.uniforms.uFwd.value.set(0, 0); cullScatter(s, cam); } }
function cullScatter(s, cam) { // uses the view frustum that updateTerrain has just set
  const R = s.R * QUAL.far, c = s.cell, ex = cam.position.x, ez = cam.position.z, ox = Math.floor(ex / c), oz = Math.floor(ez / c), A = s.ids.array; let k = 0; s.m.uniforms.uR.value = R;
  for (const b of s.blocks) { const x0 = (ox + b.x0) * c, z0 = (oz + b.z0) * c, x1 = (ox + b.x1) * c, z1 = (oz + b.z1) * c, dx = Math.max(x0 - ex, 0, ex - x1), dz = Math.max(z0 - ez, 0, ez - z1); if (dx * dx + dz * dz > R * R) continue; _bx.min.set(x0 - 14, -10, z0 - 14); _bx.max.set(x1 + 14, 1000, z1 + 14); if (!_fr.intersectsBox(_bx)) continue; A.set(b.a, k); k += b.a.length; }
  s.g.instanceCount = k / 2; s.mesh.visible = k > 0; s.ids.clearUpdateRanges(); s.ids.addUpdateRange(0, k); s.ids.needsUpdate = true;
}
