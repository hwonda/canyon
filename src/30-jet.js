// =============================================================== F/A-18E SUPER HORNET (metres, nose +x, up +y, right +z)
// Rebuilt from reference photos (round 5). Station st = distance aft of the nose tip; model x = 9.15 - st (18.31 m overall).
// Measured on flight_side.jpg (right profile, 50.0 px/m from nose tip x=957 to stabilator tip x=42; camera ~7 deg above)
// and on the underside jet in flares.jpg (29.5 px/m along the axis, 28.5 px/m across, from the 13.62 m span).
//   item                              reference (photo)          used in model
//   nose tip                          st 0                        st 0
//   radome joint                      st 1.6                      st 1.65
//   windscreen base / bow             st 3.34 / 3.8               3.34 / 3.8
//   canopy top (height)               st 4.74, +1.30 m            4.74, +1.30
//   canopy aft end                    st 6.4                      6.4
//   LEX apex (leaves fuselage)        st 4.38, half-width 0.50    4.35, 0.52
//   LEX edge half-width @ st 6.0/7.35/8.7    1.23 / 1.64-1.80 / 2.0    1.23 / 1.66 / 2.05
//   intake lip (top, inner)           st 5.0-5.1                  5.05 (caret raked to 5.6 at the bottom outer corner)
//   wing LE meets LEX                 st 9.62, half-span 2.74     9.62, 2.74
//   dogtooth (snag) on LE             st 10.74, half-span 4.82    10.73 / 10.62, 4.82
//   wing tip LE / TE                  st 11.37 / 13.44, 6.55      11.37 / 13.44, 6.55
//   wing root TE                      st 13.65, half-span 1.2     13.65
//   span incl. tip launchers/missiles 13.62 m                     13.62 m
//   fin root LE / TE                  st 12.54 / 15.48            12.45 / 15.48 (+ fillet from 11.3)
//   fin tip LE / TE                   st 14.71 / 16.14            14.71 / 16.14
//   fin height above root (cant 20)   2.1 near / 2.5 far (proj.)  2.45 along the cant (2.30 projected)
//   stabilator root LE                st 14.47                    14.6
//   stabilator tip LE / outer TE      st 17.12 / 17.86, 3.45      17.12 / 17.86, 3.45
//   stabilator aft tip                st 18.31, half-span 3.0     18.31, 3.0
//   nozzle exit                       st 16.75 (side; underside view hidden by the flare)   16.8
//   fuselage depth @ st 2.1 / 8.1     0.91 / ~1.40 (excl. canopy)  0.91 / 1.35
//   fuselage half-width @ st 2.26 / 3.96   0.47 / 0.54            0.47 / 0.54
//   aft fuselage half-width @ st 13-14     1.05-1.2                1.16-1.08
//   centreline tank                   st 5.9-10.44, dia 0.80      5.9-10.45, 0.80
const jet = new THREE.Group();
scene.add(jet);
const JET_INV = { value: new THREE.Matrix4() };
const X = (st) => 9.15 - st;
function paintMaterial(top, bottom, opts = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0.12, clearcoat: 0.12, clearcoatRoughness: 0.55, ...opts });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uJetInv = JET_INV; sh.uniforms.uSunVis = SUNVIS;
    sh.uniforms.uTop = { value: new THREE.Color(top) }; sh.uniforms.uBot = { value: new THREE.Color(bottom) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uJetInv; varying vec3 vOP; varying vec3 vON;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nmat4 jm = uJetInv * modelMatrix; vOP = (jm * vec4(transformed,1.0)).xyz; vON = normalize(mat3(jm) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform vec3 uTop; uniform vec3 uBot; uniform float uSunVis; varying vec3 vOP; varying vec3 vON;
float jh(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float jn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(jh(i), jh(i+vec3(1,0,0)), f.x), mix(jh(i+vec3(0,1,0)), jh(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(jh(i+vec3(0,0,1)), jh(i+vec3(1,0,1)), f.x), mix(jh(i+vec3(0,1,1)), jh(i+vec3(1,1,1)), f.x), f.y), f.z); }
float pline(float v, float s){ float d = abs(fract(v/s + 0.5) - 0.5)*s; float w = fwidth(v)*0.7 + 0.003; return 1.0 - smoothstep(w*0.5, w*1.5, d); }
float lineAt(float v, float c){ float w = fwidth(v)*0.8 + 0.004; return 1.0 - smoothstep(w*0.5, w*1.5, abs(v - c)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{
  vec3 n = normalize(vON);
  // two-tone low-vis grey: darker on top, lighter underneath, soft countershading on the sides
  vec3 c = mix(uBot, uTop, smoothstep(-0.35, 0.45, n.y));
  float w = jn(vOP*1.7)*0.6 + jn(vOP*6.0)*0.4;
  c *= 0.95 + 0.08*w;
  // touch-up patches in a slightly different grey
  float patchN = jn(vOP*0.8 + 3.0);
  c = mix(c, c*vec3(0.92,0.95,1.0), smoothstep(0.73, 0.76, patchN)*0.7);
  // exhaust staining on the aft fuselage and around the nozzles
  float aft = 1.0 - smoothstep(-7.75, -4.9, vOP.x);
  c *= 1.0 - 0.26*aft*(0.55 + 0.45*jn(vOP*vec3(0.8, 4.0, 4.0)));
  c = mix(c, c*vec3(1.02, 0.98, 0.93), aft*0.4);
  // panel lines: frame stations, longerons, wing fold, gear doors and access panels underneath
  float pl = pline(vOP.x + 0.08*sin(vOP.z*2.0), 1.2) * step(abs(n.x), 0.8) * 0.8;
  pl = max(pl, pline(vOP.z + vOP.y*0.4, 0.9) * step(abs(n.z), 0.75) * 0.45);
  pl = max(pl, lineAt(abs(vOP.z), 4.72) * step(abs(vOP.y), 0.5) * step(2.0, abs(vOP.z)));
  float under = step(n.y, -0.55);
  float doorM = (lineAt(abs(vOP.z), 0.34) + lineAt(abs(vOP.z), 0.12)) * step(-1.6, vOP.x) * step(vOP.x, 0.9) * under * step(abs(vOP.z), 0.9);
  float doorN = (lineAt(abs(vOP.z), 0.18)) * step(5.4, vOP.x) * step(vOP.x, 7.2) * under;
  float doorX = (lineAt(vOP.x, -1.6) + lineAt(vOP.x, 0.9)) * under * step(abs(vOP.z), 0.34) + (lineAt(vOP.x, 5.4) + lineAt(vOP.x, 7.2)) * under * step(abs(vOP.z), 0.18);
  pl = max(pl, max(max(doorM, doorN), doorX));
  // anti-slip walkways on the LEX tops
  float lexTop = step(0.75, n.y) * step(0.62, abs(vOP.z)) * step(abs(vOP.z), 1.55) * step(1.0, vOP.x) * step(vOP.x, 4.4) * step(0.2, vOP.y);
  float walk = lexTop * (1.0 - smoothstep(0.0, 0.03, abs(abs(vOP.z) - 0.95)) ) ;
  float walkPad = lexTop * step(abs(abs(vOP.z) - 1.1), 0.12) * step(1.5, vOP.x) * step(vOP.x, 3.4);
  c = mix(c, c*0.72, walkPad*0.8);
  c = mix(c, vec3(0.7), walk*0.22);
  c *= 1.0 - 0.17*pl;
  diffuseColor.rgb *= c;
}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (jn(vOP*3.1) - 0.5)*0.22, 0.2, 1.0);')
      .replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uSunVis;');
  };
  return m;
}
const JM = {
  paint: paintMaterial(0x5f6770, 0x8d949b),
  paintDS: paintMaterial(0x5f6770, 0x8d949b, { side: THREE.DoubleSide }),
  paintDark: paintMaterial(0x4f565e, 0x5f666d, { roughness: 0.66 }),
  radome: paintMaterial(0x69717a, 0x7d848b, { roughness: 0.5 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x3d3f43, metalness: 0.85, roughness: 0.42 }),
  petal: new THREE.MeshStandardMaterial({ color: 0x4a4540, metalness: 0.8, roughness: 0.48, side: THREE.DoubleSide }),
  dark: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, metalness: 0.2, roughness: 0.8 }),
  duct: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.9, side: THREE.BackSide }),
  glass: (() => { const m = new THREE.MeshPhysicalMaterial({ color: 0x8f8a68, metalness: 0.08, roughness: 0.03, transparent: true, opacity: 0.4, clearcoat: 1, clearcoatRoughness: 0.02,
    ior: 1.5, specularIntensity: 1, iridescence: 0.3, iridescenceIOR: 1.4, envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide });
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>',
      'float frz = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0); diffuseColor.a = mix(diffuseColor.a, 0.93, frz);\n#include <opaque_fragment>'); };
    return m; })(),
  frame: new THREE.MeshStandardMaterial({ color: 0x3a3f45, metalness: 0.3, roughness: 0.6, side: THREE.DoubleSide }),
  combiner: new THREE.MeshPhysicalMaterial({ color: 0x9fe8b8, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide }),
  helmet: new THREE.MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.45 }),
  visor: new THREE.MeshPhysicalMaterial({ color: 0x111214, metalness: 0.7, roughness: 0.08, clearcoat: 1 }),
  visorCover: new THREE.MeshStandardMaterial({ color: 0xc9c5ba, roughness: 0.5 }),
  mask: new THREE.MeshStandardMaterial({ color: 0x2c2e30, roughness: 0.55 }),
  hose: new THREE.MeshStandardMaterial({ color: 0x3a4a3e, roughness: 0.7 }),
  suit: new THREE.MeshStandardMaterial({ color: 0x6b6f52, roughness: 0.85 }),
  vest: new THREE.MeshStandardMaterial({ color: 0x4f5440, roughness: 0.8 }),
  strap: new THREE.MeshStandardMaterial({ color: 0x2a2b25, roughness: 0.7 }),
  glove: new THREE.MeshStandardMaterial({ color: 0x5a4a38, roughness: 0.7 }),
  seat: new THREE.MeshStandardMaterial({ color: 0x23262a, roughness: 0.7, metalness: 0.2 }),
  cushion: new THREE.MeshStandardMaterial({ color: 0x3d4a3a, roughness: 0.9 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xd9b52a, roughness: 0.5 }),
  tank: paintMaterial(0x737b83, 0x8d949b),
  bomb: new THREE.MeshStandardMaterial({ color: 0x5e6a4e, roughness: 0.6, metalness: 0.2 }),
  missile: new THREE.MeshStandardMaterial({ color: 0xc8c8c4, roughness: 0.45, metalness: 0.2 }),
  slime: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 1.1, 0.4) }),
  navR: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.15, 0.1) }),
  navG: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 2.2, 0.5) }),
  navW: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.0) }),
  strobe: new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 4, 4) }),
};
const castAll = (o) => o.traverse((m) => { if (m.isMesh && !m.userData.fx) { m.castShadow = true; m.receiveShadow = true; } });

// ---------------------------------------------------------------- generic loft: rings of points -> indexed mesh
function loftGeo(rings, closed = true, capStart = false, capEnd = false, skip = null) {
  const n = rings[0].length, pos = [], idx = [];
  for (const r of rings) for (const p of r) pos.push(p[0], p[1], p[2]);
  const m = closed ? n : n - 1;
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < m; j++) {
    if (skip && skip(i, j)) continue;
    const a = i * n + j, b = i * n + ((j + 1) % n), c = (i + 1) * n + j, d = (i + 1) * n + ((j + 1) % n);
    idx.push(a, c, b, b, c, d);
  }
  const cap = (ri, flip) => {
    const r = rings[ri]; let cx = 0, cy = 0, cz = 0; for (const p of r) { cx += p[0]; cy += p[1]; cz += p[2]; }
    const ci = pos.length / 3; pos.push(cx / n, cy / n, cz / n);
    for (let j = 0; j < m; j++) { const a = ri * n + j, b = ri * n + ((j + 1) % n); if (flip) idx.push(ci, a, b); else idx.push(ci, b, a); }
  };
  if (capStart) cap(0, false); if (capEnd) cap(rings.length - 1, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const tableAt = (T, st) => {
  if (st <= T[0][0]) return T[0].slice(1);
  for (let i = 0; i < T.length - 1; i++) if (st <= T[i + 1][0]) {
    const t = (st - T[i][0]) / (T[i + 1][0] - T[i][0]), u = t * t * (3 - 2 * t), w = lerp(t, u, 0.55);
    return T[i].slice(1).map((v, k) => lerp(v, T[i + 1][k + 1], w));
  }
  return T[T.length - 1].slice(1);
};

// ---------------------------------------------------------------- fuselage: superelliptic sections + dorsal spine + engine tunnel
const BODY = [ // st, yTop(incl. spine), yBot, halfWidth, yWidest, expUpper, expLower, spine, tunnel
  [0.0, 0.0, 0.0, 0.0, 0.0, 2, 2, 0, 0],
  [0.12, 0.085, -0.075, 0.085, 0.005, 2, 2, 0, 0],
  [0.6, 0.255, -0.185, 0.235, 0.03, 2, 2, 0, 0],
  [1.1, 0.40, -0.245, 0.33, 0.06, 2.1, 2.1, 0, 0],
  [1.65, 0.505, -0.29, 0.405, 0.08, 2.2, 2.2, 0, 0],
  [2.3, 0.60, -0.325, 0.47, 0.10, 2.4, 2.4, 0, 0],
  [3.0, 0.70, -0.36, 0.51, 0.14, 2.7, 2.6, 0, 0],
  [3.4, 0.76, -0.38, 0.53, 0.20, 3.2, 2.7, 0, 0],
  [4.4, 0.82, -0.41, 0.58, 0.36, 4.0, 2.8, 0, 0],
  [5.2, 0.84, -0.43, 0.61, 0.40, 4.0, 2.9, 0, 0],
  [6.0, 0.86, -0.45, 0.62, 0.40, 3.6, 3.0, 0, 0],
  [6.45, 0.88, -0.45, 0.63, 0.38, 3.2, 3.0, 0.02, 0],
  [7.1, 0.90, -0.46, 0.64, 0.34, 3.2, 3.0, 0.05, 0],
  [8.1, 0.94, -0.47, 0.66, 0.30, 3.2, 3.0, 0.12, 0],
  [9.1, 0.96, -0.48, 0.74, 0.25, 3.2, 3.2, 0.2, 0.02],
  [10.1, 0.91, -0.49, 0.94, 0.18, 3.3, 3.4, 0.22, 0.08],
  [11.1, 0.81, -0.50, 1.10, 0.12, 3.4, 3.6, 0.22, 0.14],
  [12.1, 0.63, -0.50, 1.12, 0.07, 3.4, 3.6, 0.18, 0.18],
  [13.1, 0.36, -0.48, 1.06, 0.03, 3.4, 3.4, 0.12, 0.2],
  [14.1, 0.16, -0.45, 0.94, 0.0, 3.2, 3.2, 0.07, 0.2],
  [15.1, 0.05, -0.42, 0.78, -0.04, 3.0, 3.0, 0.03, 0.18],
  [16.2, -0.06, -0.34, 0.48, -0.12, 2.6, 2.6, 0.0, 0.1],
  [16.9, -0.12, -0.25, 0.28, -0.17, 2.4, 2.4, 0.0, 0.04],
];
const BODY_END = 16.9;
// Each ring = lower skin from the right sill round the belly to the left sill (NL points) + the upper strip across the top
// (NU points). Inside the canopy range the upper strip *is* the glass, so the glass edge is exactly the fuselage sill.
const SILL_F = 0.84, NL = 34, NU = 24;
const CANT = [ // st, bubble / dorsal-fairing top y, cap on the arch half-width
  [3.34, 0.765, 9], [3.8, 1.10, 9], [4.3, 1.255, 9], [4.74, 1.30, 9], [5.4, 1.275, 9], [6.0, 1.17, 9], [6.45, 1.05, 0.62], [7.2, 1.02, 0.46], [8.1, 0.99, 0.36], [8.8, 0.95, 0.3],
];
const CAN0 = 3.34, CANB = 3.8, CAN1 = 6.45;
function bodyFrame(st) {
  const P = tableAt(BODY, st), [yT, yB, hw, yW, eU, eL, spine] = P, H = yT - spine - yW;
  return { P, H, ySill: yW + SILL_F * H, zS: hw * Math.pow(1 - Math.pow(SILL_F, eU), 1 / eU) };
}
function upperY(st, z, F) {
  const [yT, yB, hw, yW, eU, eL, spine] = F.P;
  let y = yW + F.H * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(z) / Math.max(hw, 1e-4)), eU)), 1 / eU) + spine * Math.exp(-((z / 0.27) ** 2));
  if (st >= CAN0 && st <= 8.8) {
    const [yt, wcap] = tableAt(CANT, st), zA = Math.min(F.zS, wcap);
    if (Math.abs(z) < zA) y = Math.max(y, F.ySill + (yt - F.ySill) * Math.pow(1 - Math.pow(Math.abs(z) / zA, 2.3), 1 / 2.3) - smooth(7.9, 8.8, st) * 0.6);
  }
  return y;
}
function bodyRing(st) {
  const F = bodyFrame(st), [yT, yB, hw, yW, eU, eL, spine, tun] = F.P, ring = [];
  const as = Math.asin(Math.pow(SILL_F, eU / 2)), span = Math.PI + 2 * as;
  for (let j = 0; j < NL; j++) {
    const a = as - span * j / (NL - 1), c = Math.cos(a), sn = Math.sin(a), e = sn >= 0 ? eU : eL;
    const z = hw * Math.sign(c) * Math.pow(Math.abs(c), 2 / e);
    let y = sn >= 0 ? yW + F.H * Math.pow(sn, 2 / e) : yW - (yW - yB) * Math.pow(-sn, 2 / e);
    if (sn < 0) y += tun * Math.exp(-((z / 0.36) ** 2)) * Math.min(1, -sn * 3);
    ring.push([X(st), y, z]);
  }
  for (let k = 1; k <= NU; k++) { const z = F.zS * Math.cos(Math.PI - Math.PI * k / (NU + 1)); ring.push([X(st), upperY(st, z, F), z]); }
  return ring;
}
// point on the canopy surface: t = 0 left sill .. 1 right sill (exactly the loft's upper strip), plus its outward normal
function canPt(st, t) {
  const F = bodyFrame(st), z = -F.zS * Math.cos(Math.PI * t), p = new THREE.Vector3(X(st), upperY(st, z, F), z);
  const e = 0.004, F2 = bodyFrame(st + e), z2 = -F2.zS * Math.cos(Math.PI * t), q = new THREE.Vector3(X(st + e), upperY(st + e, z2, F2), z2);
  const t2 = Math.min(1, t + e), z3 = -F.zS * Math.cos(Math.PI * t2), w = new THREE.Vector3(X(st), upperY(st, z3, F), z3);
  const t1 = Math.max(0, t - e), z4 = -F.zS * Math.cos(Math.PI * t1), v = new THREE.Vector3(X(st), upperY(st, z4, F), z4);
  const n = new THREE.Vector3().subVectors(w, v).cross(new THREE.Vector3().subVectors(q, p)).normalize();
  if (n.y < 0 && Math.abs(n.z) < 0.9) n.negate();
  if (Math.abs(n.z) >= 0.9 && Math.sign(n.z) !== Math.sign(z || 1)) n.negate();
  return { p, n };
}
const bodyStations = (() => {
  const a = []; for (let i = 0; i <= 92; i++) { const t = i / 92; a.push(BODY_END * (t < 0.12 ? 0.12 * Math.pow(t / 0.12, 1.6) : t)); }
  for (let i = 0; i <= 34; i++) a.push(lerp(CAN0, CAN1, i / 34));
  a.push(CANB); return [...new Set(a.map((v) => +v.toFixed(5)))].sort((p, q) => p - q).filter((v, i, arr) => i === 0 || v - arr[i - 1] > 0.004 || [CAN0, CANB, CAN1].includes(v));
})();
const canopyG = new THREE.Group();
{
  const N = NL + NU, rings = bodyStations.map((st) => bodyRing(Math.max(st, 0.0005)));
  const inGlass = (i) => bodyStations[i] >= CAN0 - 1e-6 && bodyStations[i + 1] <= CAN1 + 1e-6;
  const g = loftGeo(rings, true, false, true, (i, j) => inGlass(i) && (j >= NL - 1));
  jet.add(new THREE.Mesh(g, JM.paintDS));
  const rr = bodyStations.filter((st) => st <= 1.65).map((st) => bodyRing(Math.max(st, 0.0005)).map(([x, y, z]) => [x, y * 1.004, z * 1.004]));
  jet.add(new THREE.Mesh(loftGeo(rr, true), JM.radome)); // radome tone break
  // glass = the same vertices as the loft's upper strip, so it meets the sill with no gap, step or overhang
  const strip = (st) => { const ring = bodyRing(st); return [ring[NL - 1], ...ring.slice(NL, N), ring[0]]; };
  const wsSt = bodyStations.filter((st) => st >= CAN0 - 1e-6 && st <= CANB + 1e-6), cnSt = bodyStations.filter((st) => st >= CANB - 1e-6 && st <= CAN1 + 1e-6);
  const wind = new THREE.Mesh(loftGeo(wsSt.map(strip), false), JM.glass); wind.renderOrder = 3; wind.userData.fx = true;
  const glass = new THREE.Mesh(loftGeo(cnSt.map(strip), false), JM.glass); glass.renderOrder = 3; glass.userData.fx = true;
  canopyG.add(wind, glass); canopyG.userData.glass = [glass, wind];
  // frames: thin strips lying on the glass, following its curvature
  const band = (st0, st1, t0, t1, ns, nt, off) => {
    const rows = []; for (let i = 0; i <= ns; i++) { const st = lerp(st0, st1, i / ns), r = [];
      for (let k = 0; k <= nt; k++) { const { p, n } = canPt(st, lerp(t0, t1, k / nt)); p.addScaledVector(n, off); r.push([p.x, p.y, p.z]); } rows.push(r); }
    const geo = loftGeo(rows, false); return new THREE.Mesh(geo, JM.frame);
  };
  canopyG.add(band(CAN0 - 0.01, CAN0 + 0.035, 0, 1, 1, 40, 0.005));       // windscreen base frame
  canopyG.add(band(CANB - 0.035, CANB + 0.035, 0, 1, 2, 40, 0.008));     // windscreen bow
  canopyG.add(band(CAN1 - 0.1, CAN1 + 0.005, 0, 1, 2, 40, 0.007));      // aft canopy frame, blending into the dorsal fairing
  for (const [t0, t1] of [[0, 0.03], [0.97, 1]]) canopyG.add(band(CAN0, CAN1, t0, t1, 40, 2, 0.005)); // sill rails
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, bodyFrame(6.0).zS * 1.9), JM.dark); deck.position.set(X(6.0), bodyFrame(6.0).ySill - 0.03, 0); canopyG.add(deck);
  jet.add(canopyG);
}
// engine nacelles under the aft fuselage, with the tunnel between them
const NAC = [ // st, yCentre, radiusZ, radiusY
  [10.4, -0.22, 0.26, 0.2], [11.6, -0.27, 0.42, 0.33], [13.5, -0.30, 0.43, 0.34], [15.2, -0.32, 0.43, 0.37], [16.35, -0.33, 0.415, 0.405],
];
for (const s of [1, -1]) {
  const rings = [];
  for (let i = 0; i <= 40; i++) {
    const st = lerp(10.4, 16.35, i / 40), [yc, rz, ry] = tableAt(NAC, st), r = [];
    for (let j = 0; j < 40; j++) { const a = j / 40 * Math.PI * 2; r.push([X(st), yc + ry * Math.sin(a), s * 0.52 + rz * Math.cos(a)]); }
    rings.push(r);
  }
  jet.add(new THREE.Mesh(loftGeo(rings, true, false, true), JM.paintDS));
}
// tail hook between the nozzles
{ const h = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 0.09), JM.paintDark); h.position.set(X(15.9), -0.43, 0); h.rotation.z = 0.05; jet.add(h);
  const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.12), JM.metal); t.position.set(X(16.68), -0.46, 0); jet.add(t); }

// ---------------------------------------------------------------- LEX: broad, thin, drooping slightly outboard, blended into the wing
const LEXT = [ // st, edge half-width, edge y, root y, root thickness
  [4.35, 0.5, 0.40, 0.42, 0.01], [5.0, 0.82, 0.37, 0.41, 0.06], [6.0, 1.23, 0.33, 0.40, 0.10], [7.35, 1.66, 0.27, 0.37, 0.14],
  [8.7, 2.05, 0.18, 0.33, 0.17], [9.62, 2.70, 0.10, 0.28, 0.18], [10.1, 3.6, 0.03, 0.22, 0.12],
];
function lexRing(st, s) {
  const [zE, yE, yR, t] = tableAt(LEXT, st), zR = 0.36, r = [], N = 12;
  for (let k = 0; k <= N; k++) { const f = k / N; r.push([X(st), lerp(yR, yE, f) + t * 0.55 * Math.pow(1 - f, 0.75), s * lerp(zR, zE, Math.pow(f, 0.9))]); }
  for (let k = N - 1; k >= 1; k--) { const f = k / N; r.push([X(st), lerp(yR, yE, f) - t * 0.45 * Math.pow(1 - f, 0.9), s * lerp(zR, zE, Math.pow(f, 0.9))]); }
  return r;
}
for (const s of [1, -1]) {
  const rings = []; for (let i = 0; i <= 44; i++) rings.push(lexRing(lerp(4.35, 10.1, i / 44), s));
  const g = loftGeo(rings, true, false, false); if (s < 0) { const ix = g.index.array; for (let k = 0; k < ix.length; k += 3) { const t = ix[k]; ix[k] = ix[k + 1]; ix[k + 1] = t; } g.computeVertexNormals(); }
  jet.add(new THREE.Mesh(g, JM.paintDS));
}

// ---------------------------------------------------------------- caret intakes under the LEX, splitter plates, dark ducts
const INL = { zin: 0.71, zoT: 1.19, zoB: 1.08, yT: 0.27, yB: -0.44 };
const lipSt = (y, z) => 5.4 + (INL.yT - y) * 0.55 + (z - INL.zin) * 0.35;
function intakeRing(u, s, inset = 0) {
  // rounded trapezoid, merging into the nacelle by u=1
  const zin = lerp(INL.zin, 0.56, u) + inset, zoT = lerp(INL.zoT, 1.02, u) - inset, zoB = lerp(INL.zoB, 0.98, u) - inset;
  const yT = lerp(INL.yT, 0.12, u) - inset, yB = lerp(INL.yB, -0.47, u) + inset, rc = 0.07;
  const C = [[zin, yT], [zoT, yT], [zoB, yB], [zin, yB]], r = [];
  for (let c = 0; c < 4; c++) {
    const A = C[c], B = C[(c + 1) % 4];
    for (let k = 0; k < 6; k++) { const f = k / 6; const z = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f); const st = lerp(lipSt(y, z), 10.6, u); r.push([X(st), y, s * z]); }
  }
  // soften corners
  return r.map((p, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]; return i % 6 === 0 ? [p[0], (a[1] + b[1] + p[1] * 2) / 4, (a[2] + b[2] + p[2] * 2) / 4] : p; });
}
for (const s of [1, -1]) {
  const outer = [], inner = [];
  for (let i = 0; i <= 30; i++) { const u = Math.pow(i / 30, 1.3); outer.push(intakeRing(u, s)); }
  for (let i = 0; i <= 8; i++) inner.push(intakeRing(i / 8 * 0.22, s, 0.05));
  const go = loftGeo(outer, true); const gi = loftGeo(inner, true, false, true);
  if (s < 0) for (const g of [go, gi]) { const ix = g.index.array; for (let k = 0; k < ix.length; k += 3) { const t = ix[k]; ix[k] = ix[k + 1]; ix[k + 1] = t; } g.computeVertexNormals(); }
  jet.add(new THREE.Mesh(go, JM.paintDS));
  jet.add(new THREE.Mesh(gi, new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 0.95, side: THREE.DoubleSide })));
  // lip ring (lip thickness)
  const lip = loftGeo([intakeRing(0, s, 0.0), intakeRing(0.004, s, 0.05)], true); jet.add(new THREE.Mesh(lip, JM.paintDS));
  // splitter plate standing off the fuselage side (boundary-layer diverter gap behind it)
  const sp = []; for (const [st, y] of [[5.2, 0.28], [6.6, 0.28], [6.6, -0.45], [5.62, -0.45]]) sp.push([X(st), y]);
  const shp = new THREE.Shape(sp.map(([x, y]) => new THREE.Vector2(x, y)));
  const sg = new THREE.ExtrudeGeometry(shp, { depth: 0.025, bevelEnabled: false }); sg.translate(0, 0, -0.0125);
  const spl = new THREE.Mesh(sg, JM.paint); spl.position.z = s * 0.69; jet.add(spl);
  for (const yy of [0.12, -0.2]) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.025, 0.1), JM.paintDark); d.position.set(X(6.3), yy, s * 0.65); jet.add(d); } // diverter ribs
}

// ---- pilot (round 10, distance-tuned): helmet + visor + mask, torso with vest/harness colour bands, legs, seat, arms to the controls.
// One vertex-coloured material, 4 draw calls (seat+legs, torso, head, instanced arms/gloves), ~2.5k triangles, no per-frame re-tessellation.
const pilot = new THREE.Group(); jet.add(pilot);
const pilotHead = new THREE.Group();
const PILOT = (() => {
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2, DEG = Math.PI / 180;
  const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.05 });
  const C = { suit: 0x5c6447, gsuit: 0x726b4d, vest: 0x464b35, strap: 0x2f3228, metal: 0x74777b, shell: 0xd9d9d3, housing: 0x8f928d, roll: 0x1c1d1f,
    visor: 0x1c160b, maskC: 0x3b3f38, skin: 0xc08f72, boot: 0x1b1815, seat: 0x2c2f32, pad: 0x3e4838, rail: 0x5a5d61, glove: 0x55432f, board: 0xdcd9ce };
  const col = new THREE.Color();
  const paint = (g, hex) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); col.setHex(hex); for (let i = 0; i < n; i++) col.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const tab = (rows) => (u) => { let i = 0; while (i < rows.length - 2 && u > rows[i + 1][0]) i++; const [ua, ...A] = rows[i], [ub, ...B] = rows[i + 1], k = sstep(ua, ub, u); return A.map((v, j) => v + (B[j] - v) * k); };
  // swept elliptical tube (indexed, smooth); colour(u, a) per vertex
  const _P = V3(), _T = V3(), _S = V3(), _N = V3();
  function sweep(pts, segs, nr, rad, color, side = V3(0, 0, 1)) {
    const curve = pts.getPointAt ? pts : new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const pos = [], cl = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs; curve.getPointAt(u, _P); curve.getTangentAt(u, _T);
      _S.copy(side).addScaledVector(_T, -side.dot(_T)).normalize(); _N.crossVectors(_T, _S).normalize();
      for (let j = 0; j < nr; j++) {
        const a = (j / nr) * TAU, r = rad(u, a), rw = Array.isArray(r) ? r[0] : r, rd = Array.isArray(r) ? r[1] : r;
        pos.push(_P.x + _S.x * rw * Math.cos(a) + _N.x * rd * Math.sin(a), _P.y + _S.y * rw * Math.cos(a) + _N.y * rd * Math.sin(a), _P.z + _S.z * rw * Math.cos(a) + _N.z * rd * Math.sin(a));
        col.setHex(typeof color === 'function' ? color(u, a) : color).toArray(cl, cl.length);
      }
    }
    for (let i = 0; i < segs; i++) for (let j = 0; j < nr; j++) { const a = i * nr + j, b = i * nr + ((j + 1) % nr), c = (i + 1) * nr + j, d = (i + 1) * nr + ((j + 1) % nr); idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.computeVertexNormals(); return g;
  }
  const ends = (u, k = 0.08) => Math.sqrt(Math.max(0.02, Math.min(1, u / k, (1 - u) / k)));
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  const xf = (g, hex, p, r, s) => { E.set(...(r || [0, 0, 0])); Q.setFromEuler(E); M4.compose(p || V3(), Q, V3(...(s || [1, 1, 1]))); g.applyMatrix4(M4); if (hex !== undefined) paint(g, hex); return g; };
  const merge = (list, parent) => { const m = new THREE.Mesh(mergeGeometries(list.map((g) => { const h = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'color'].includes(k)) h.deleteAttribute(k); return h; })), MAT); parent.add(m); return m; };
  const box = (w, h, d, hex, p, r) => xf(new THREE.BoxGeometry(w, h, d), hex, p, r);

  // ---------- seat + legs (static, pilot space: +x forward, +y up, +z pilot's right)
  const lower = [];
  const seatM = new THREE.Matrix4().compose(V3(4.24, 0.24, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.3)), V3(1, 1, 1));
  const sp = (g, hex, x, y, z) => { g.translate(x, y, z); g.applyMatrix4(seatM); lower.push(paint(g, hex)); };
  sp(new THREE.BoxGeometry(0.2, 0.27, 0.4), C.seat, -0.19, 0.94, 0);         // head box
  sp(new THREE.BoxGeometry(0.07, 0.2, 0.25), C.pad, -0.075, 0.89, 0);        // head pad
  sp(new THREE.BoxGeometry(0.08, 0.56, 0.36), C.pad, -0.085, 0.47, 0);       // back pad
  sp(new THREE.BoxGeometry(0.44, 0.13, 0.44), C.seat, 0.16, 0.045, 0);       // pan + cushion
  for (const s of [1, -1]) sp(new THREE.BoxGeometry(0.05, 1.06, 0.035), C.rail, -0.13, 0.52, s * 0.225);
  for (const s of [1, -1]) {
    const pts = [V3(4.22, 0.36, s * 0.095), V3(4.32, 0.37, s * 0.1), V3(4.55, 0.46, s * 0.12), V3(4.77, 0.5, s * 0.135), V3(4.98, 0.35, s * 0.14), V3(5.17, 0.19, s * 0.14)];
    const lr = tab([[0, 0.088, 0.075], [0.22, 0.09, 0.08], [0.5, 0.072, 0.064], [0.6, 0.06, 0.06], [0.78, 0.058, 0.058], [1, 0.044, 0.044]]);
    lower.push(sweep(pts, 14, 8, (u) => lr(u), (u) => (u > 0.1 && u < 0.84 ? C.gsuit : C.suit)));
    lower.push(sweep([V3(5.13, 0.23, s * 0.14), V3(5.2, 0.19, s * 0.14), V3(5.29, 0.29, s * 0.14)], 4, 6, (u) => [0.05 * ends(u, 0.25), 0.046 * ends(u, 0.25)], C.boot));
  }
  lower.push(box(0.24, 0.016, 0.16, C.board, V3(4.5, 0.53, 0.115), [0.12, 0, 0.27]));     // kneeboard
  merge(lower, pilot);

  // ---------- torso (leans about the lumbar pivot) with vest / harness / collar as colour bands
  const PV = V3(4.3, 0.4, 0);
  const upper = new THREE.Group(); upper.position.copy(PV); pilot.add(upper);
  const upperIn = new THREE.Group(); upperIn.position.copy(PV).negate(); upper.add(upperIn);
  upper.rotation.z = -0.07;
  const spine = new THREE.CatmullRomCurve3([V3(4.33, 0.3, 0), V3(4.3, 0.42, 0), V3(4.255, 0.58, 0), V3(4.215, 0.74, 0), V3(4.17, 0.86, 0), V3(4.14, 0.94, 0), V3(4.13, 1.0, 0)], false, 'centripetal');
  const tr = tab([[0, 0.15, 0.11], [0.12, 0.17, 0.13], [0.33, 0.165, 0.13], [0.55, 0.18, 0.14], [0.72, 0.19, 0.13], [0.84, 0.15, 0.1], [0.9, 0.08, 0.075], [1, 0.082, 0.078]]);
  const torsoCol = (u, a) => {
    if (u > 0.88) return C.suit;                                                  // collar / neck
    const ca = Math.cos(a), front = Math.sin(a) > 0;
    if (front && u > 0.25 && u < 0.86 && (Math.abs(ca - 0.42) < 0.1 || Math.abs(ca + 0.42) < 0.1)) return C.strap;   // harness straps
    if (front && Math.abs(u - 0.6) < 0.025 && Math.abs(ca) < 0.45) return C.strap;                                   // chest strap
    if (Math.abs(u - 0.18) < 0.03) return C.strap;                                                                  // lap belt
    return u > 0.3 && u < 0.86 ? C.vest : C.suit;
  };
  const upperG = [sweep(spine, 14, 12, (u, a) => { const [w, d] = tr(u); return [w, d * (Math.sin(a) > 0 ? 1.08 : 0.92)]; }, torsoCol)];
  for (const s of [1, -1]) upperG.push(box(0.05, 0.06, 0.03, C.metal, V3(4.27, 0.78, s * 0.085), [0, 0, -0.3]));      // koch fittings
  const shoulders = [];
  for (const s of [1, -1]) { const o = new THREE.Object3D(); o.position.set(4.16, 0.84, s * 0.152); upperIn.add(o); shoulders.push(o); }
  merge(upperG, upperIn);

  // ---------- head: helmet shell with housing/tape bands, visor, edge roll as a colour band, face, mask, short hose
  pilotHead.position.set(4.11, 0.955, 0); upperIn.add(pilotHead);
  const head = [];
  const HC = V3(-0.012, 0.086, 0), HA = 0.149, HB = 0.13, HCz = 0.124;
  const elMin = (th) => { const t = Math.abs(th); return (lerp(5, -50, sstep(38 * DEG, 66 * DEG, t)) + lerp(0, 4, sstep(115 * DEG, 180 * DEG, t))) * DEG; };
  const shellPt = (th, el, off = 0) => { const ear = Math.exp(-(((Math.abs(th) - 92 * DEG) / (22 * DEG)) ** 2 + ((el + 26 * DEG) / (20 * DEG)) ** 2)) * 0.016, k = 1 + (ear + off) / 0.14;
    return V3(HC.x + HA * k * Math.cos(el) * Math.cos(th), HC.y + HB * k * Math.sin(el), HC.z + HCz * k * Math.cos(el) * Math.sin(th)); };
  {
    const NA = 22, NE = 8, pos = [], cl = [], idx = [];
    for (let i = 0; i < NA; i++) {
      const th = -Math.PI + (i / NA) * TAU, e0 = elMin(th);
      for (let j = 0; j <= NE; j++) {
        const f = j / NE, el = e0 + (90 * DEG - e0) * f, p = shellPt(th, el); pos.push(p.x, p.y, p.z);
        const hs = Math.abs(th) < 78 * DEG && el > 4 * DEG && el < 40 * DEG;
        col.setHex(j === 0 ? C.roll : hs ? C.housing : Math.abs(Math.abs(th) - 150 * DEG) < 9 * DEG && j > 1 && j < 5 ? 0x7f8a92 : C.shell).toArray(cl, cl.length);
      }
    }
    for (let i = 0; i < NA; i++) for (let j = 0; j < NE; j++) { const a = i * (NE + 1) + j, b = ((i + 1) % NA) * (NE + 1) + j; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.computeVertexNormals(); head.push(g);
    const vp = [], vi = [], VA = 9, VE = 3;
    for (let i = 0; i <= VA; i++) { const th = (-70 + (140 * i) / VA) * DEG; for (let j = 0; j <= VE; j++) { const p = shellPt(th, (-27 + (35 * j) / VE) * DEG, 0.013); vp.push(p.x, p.y, p.z); } }
    for (let i = 0; i < VA; i++) for (let j = 0; j < VE; j++) { const a = i * (VE + 1) + j, b = a + VE + 1; vi.push(a, a + 1, b, b, a + 1, b + 1); }
    const vg = new THREE.BufferGeometry(); vg.setIndex(vi); vg.setAttribute('position', new THREE.Float32BufferAttribute(vp, 3)); vg.computeVertexNormals(); head.push(paint(vg, C.visor));
  }
  head.push(xf(new THREE.SphereGeometry(1, 10, 7), C.skin, V3(0.012, 0.03, 0), [0, 0, -0.1], [0.1, 0.115, 0.076]));    // face / head
  head.push(sweep([V3(0.03, -0.11, 0), V3(0.02, -0.02, 0)], 1, 8, () => [0.05, 0.052], C.skin));                       // neck
  const maskAx = new THREE.CatmullRomCurve3([V3(0.084, -0.012, 0), V3(0.112, -0.024, 0), V3(0.14, -0.04, 0)]);
  const mR = tab([[0, 0.04, 0.049], [0.5, 0.032, 0.035], [1, 0.016, 0.017]]);
  head.push(sweep(maskAx, 4, 8, (u, a) => { const [w, d] = mR(u); return [w * (1 + 0.28 * Math.min(0, Math.sin(a))) * ends(1 - u * 0.5, 0.1), d * ends(1 - u * 0.5, 0.1)]; }, (u) => (u < 0.12 ? C.roll : C.maskC)));
  head.push(sweep([V3(0.145, -0.055, 0), V3(0.15, -0.12, 0.01), V3(0.11, -0.2, 0.03), V3(0.07, -0.25, 0.04)], 8, 5, (u) => (u * 8 % 2 < 1 ? 0.0135 : 0.016), 0x4a5040));   // hose
  merge(head, pilotHead);
  pilot.userData.head = pilotHead; pilot.userData.upper = upper;

  // ---------- arms + gloves: one instanced capsule (6 instances), matrices set per frame (no geometry rebuild)
  const cap = paint(new THREE.CapsuleGeometry(1, 2, 2, 8), 0xffffff);   // total length 4, radius 1
  cap.deleteAttribute('uv');
  const arms = new THREE.InstancedMesh(cap, MAT, 6); arms.frustumCulled = false; arms.castShadow = true; pilot.add(arms);
  [C.suit, C.suit, C.suit, C.suit, C.glove, C.glove].forEach((h, i) => arms.setColorAt(i, col.setHex(h)));
  const hands = [];
  function attachHands(stickGrip, lever) {
    const mk = (parent, c, rx, w) => { const g = new THREE.Object3D(); g.position.copy(c); g.rotation.x = rx; parent.add(g); const wr = new THREE.Object3D(); wr.position.copy(w); parent.add(wr); return { g, wr }; };
    hands.push(mk(stickGrip, V3(-0.008, 0.0, 0.012), 0, V3(-0.056, -0.085, 0.039)));
    hands.push(mk(lever, V3(-0.012, 0.172, -0.022), Math.PI / 2, V3(-0.065, 0.178, -0.022)));
  }
  const inv = new THREE.Matrix4(), Sp = V3(), Wp = V3(), Ep = V3(), D = V3(), Pp = V3(), Y = V3(0, 1, 0), dq = new THREE.Quaternion(), mm = new THREE.Matrix4(), sc = V3();
  const poles = [V3(-0.15, -1, 0.75).normalize(), V3(-0.15, -1, -0.75).normalize()], L1 = 0.315, L2 = 0.3;
  const limb = (i, a, b, r) => { D.subVectors(b, a); const L = D.length(); dq.setFromUnitVectors(Y, D.normalize()); mm.compose(Pp.addVectors(a, b).multiplyScalar(0.5), dq, sc.set(r, (L + r) / 4, r)); arms.setMatrixAt(i, mm); };
  function updateArms() {
    if (!hands.length) return;
    inv.copy(pilot.matrixWorld).invert();
    for (let k = 0; k < 2; k++) {
      const h = hands[k];
      shoulders[k].getWorldPosition(Sp).applyMatrix4(inv); h.wr.getWorldPosition(Wp).applyMatrix4(inv);
      D.subVectors(Wp, Sp); const dist = Math.min(D.length(), (L1 + L2) * 0.995); D.normalize();
      const x = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist), hh = Math.sqrt(Math.max(0, L1 * L1 - x * x));
      Pp.copy(poles[k]).addScaledVector(D, -poles[k].dot(D)).normalize(); Ep.copy(Sp).addScaledVector(D, x).addScaledVector(Pp, hh);
      const E2 = Ep.clone(); limb(k * 2, Sp, E2, 0.052); limb(k * 2 + 1, E2, Wp, 0.042);
      mm.multiplyMatrices(inv, h.g.matrixWorld).multiply(M4.makeScale(0.04, 0.028, 0.042)); arms.setMatrixAt(4 + k, mm);
    }
    arms.instanceMatrix.needsUpdate = true;
  }
  function lean(Jc, dt) {
    upper.rotation.x = damp(upper.rotation.x, clamp(-Jc.p * 0.035, -0.06, 0.06), 3, dt);
    upper.rotation.z = damp(upper.rotation.z, -0.07 - clamp((Jc.n - 1) * 0.004, -0.01, 0.03), 4, dt);
  }
  return { attachHands, updateArms, lean, MAT, upper, arms };
})();
function flat(ptsXZ, thick, bevel, mat) {
  const sh = new THREE.Shape(ptsXZ.map(([x, z]) => new THREE.Vector2(x, z)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.9, bevelSegments: 3, curveSegments: 8 });
  g.rotateX(Math.PI / 2); g.translate(0, thick / 2, 0);
  return new THREE.Mesh(g, mat);
}

// ---------------------------------------------------------------- wings: lofted thin airfoil, dogtooth, LEF / TEF / aileron, tip launcher
const DOG = 4.82, TIPZ = 6.55, ROOTZ = 1.0;
const stLE = (z) => (z <= DOG ? 9.62 + (z - 2.74) * 0.532 : 10.62 + (z - DOG) * 0.4335);
const stTE = (z) => 13.65 - (z - 1.2) * 0.039;
const wingY = (z) => 0.06 - (z - ROOTZ) * Math.tan(3.5 * DEG);
const xTE = (z) => X(stTE(z));
const naca = (x, tc) => 5 * tc * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
function wingPiece(z0, z1, u0, u1, nz = 10, nu = 10) {
  const rings = [];
  for (let i = 0; i <= nz; i++) {
    const z = lerp(z0, z1, i / nz), le = stLE(z), te = stTE(z), c = te - le, tc = lerp(0.05, 0.034, (z - ROOTZ) / (TIPZ - ROOTZ)), r = [];
    const us = []; for (let k = 0; k <= nu; k++) { const t = k / nu; us.push(lerp(u0, u1, u0 === 0 ? t * t : t)); }
    for (let k = nu; k >= 0; k--) { const u = us[k]; r.push([X(le + u * c), wingY(z) + naca(Math.max(u, 1e-4), tc) * c, z]); }
    for (let k = 1; k < nu; k++) { const u = us[k]; r.push([X(le + u * c), wingY(z) - naca(Math.max(u, 1e-4), tc) * c, z]); }
    rings.push(r);
  }
  return loftGeo(rings, true, true, true);
}
function hingedPiece(parent, geo, A, B, mat) {
  const piv = new THREE.Group(); piv.position.copy(A); geo.translate(-A.x, -A.y, -A.z);
  piv.add(new THREE.Mesh(geo, mat)); parent.add(piv);
  piv.userData.axis = new THREE.Vector3().subVectors(B, A).normalize();
  piv.userData.set = (rad) => piv.quaternion.setFromAxisAngle(piv.userData.axis, rad);
  return piv;
}
const hingePt = (z, u) => { const le = stLE(z), c = stTE(z) - le; return new THREE.Vector3(X(le + u * c), wingY(z), z); };
const surf = {};
const wingRefs = {};
for (const s of [1, -1]) {
  const w = new THREE.Group(); w.scale.z = s; jet.add(w);
  const add = (g, m = JM.paint) => { const me = new THREE.Mesh(g, m); w.add(me); return me; };
  const LEFU = 0.14, TEU = 0.75, FL1 = 1.35, AIL1 = 6.4;
  add(wingPiece(ROOTZ, FL1, 0, 1, 3));
  add(wingPiece(FL1, DOG, LEFU, TEU, 12));
  add(wingPiece(DOG, TIPZ, LEFU, TEU, 8));
  add(wingPiece(AIL1, TIPZ, TEU, 1, 2));
  const lefG = new THREE.Group(); w.add(lefG);
  const lefA = hingePt(FL1, LEFU), lefB = hingePt(DOG, LEFU);
  const lef = hingedPiece(lefG, wingPiece(FL1, DOG, 0, LEFU, 12), lefA, lefB, JM.paint);
  lef.add(new THREE.Mesh(wingPiece(DOG, TIPZ, 0, LEFU, 8).translate(-lefA.x, -lefA.y, -lefA.z), JM.paint));
  const flap = hingedPiece(w, wingPiece(FL1, DOG, TEU, 1, 10), hingePt(FL1, TEU), hingePt(DOG, TEU), JM.paint);
  const ail = hingedPiece(w, wingPiece(DOG, AIL1, TEU, 1, 8), hingePt(DOG, TEU), hingePt(AIL1, TEU), JM.paint);
  // wingtip launcher rail + AIM-9
  const ry = wingY(6.62);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.13, 0.11), JM.paintDark); rail.position.set(X(12.2), ry, 6.62); w.add(rail);
  const aim = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 2.9, 14), JM.missile); body.rotation.z = Math.PI / 2; aim.add(body);
  const seeker = new THREE.Mesh(new THREE.SphereGeometry(0.064, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), JM.glass); seeker.rotation.z = -Math.PI / 2; seeker.position.x = 1.45; aim.add(seeker);
  for (let k = 0; k < 4; k++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.005, 0.22), JM.missile); fin.position.x = -1.25; fin.rotation.x = k * Math.PI / 2 + Math.PI / 4; fin.geometry.translate(0, 0, 0.11); aim.add(fin); }
  for (let k = 0; k < 4; k++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.004, 0.12), JM.missile); fin.position.x = 1.0; fin.rotation.x = k * Math.PI / 2 + Math.PI / 4; fin.geometry.translate(0, 0, 0.06); aim.add(fin); }
  aim.position.set(X(12.0), ry - 0.14, 6.66); w.add(aim);
  const tipA = new THREE.Object3D(); tipA.position.set(X(13.5), ry, 6.6); w.add(tipA);
  const nav = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), s > 0 ? JM.navG : JM.navR); nav.position.set(X(11.6), ry, 6.5); nav.userData.fx = true; w.add(nav);
  const tipSlime = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.05), JM.slime); tipSlime.position.set(X(12.6), ry + 0.08, 6.45); tipSlime.userData.fx = true; w.add(tipSlime);
  // pylons: toed out and canted like the real ones; GBU inboard, tank outboard
  const mkPyl = (z, len) => { const y = wingY(z); const p = flat([[X(stLE(z) + 0.5), -0.05], [X(stLE(z) + 0.5 + len), -0.05], [X(stLE(z) + 0.4 + len), 0.05], [X(stLE(z) + 0.7), 0.05]], 0.44, 0.02, JM.paintDark);
    p.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(p); g.position.set(0, y - 0.28, z); g.rotation.y = 0.07; g.rotation.x = -0.06; w.add(g); return g; };
  mkPyl(2.9, 2.2); mkPyl(4.35, 2.1);
  const gbu = new THREE.Group();
  const gb = new THREE.Mesh(new THREE.LatheGeometry([[0, 1.9], [0.12, 1.7], [0.2, 1.2], [0.2, -0.6], [0.14, -1.3], [0, -1.35]].map(([r, y]) => new THREE.Vector2(r, y)), 18), JM.bomb);
  gb.rotation.z = -Math.PI / 2; gbu.add(gb);
  for (let k = 0; k < 4; k++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.006, 0.3), JM.bomb); fin.position.x = -1.0; fin.rotation.x = k * Math.PI / 2 + Math.PI / 4; fin.geometry.translate(0, 0, 0.2); gbu.add(fin); }
  gbu.position.set(X(11.0), wingY(2.9) - 0.76, 2.95); gbu.rotation.y = 0.07; w.add(gbu);
  // outboard AIM-120 (the reference photos carry missiles out here, not tanks)
  const amr = new THREE.Group();
  const ab = new THREE.Mesh(new THREE.CylinderGeometry(0.089, 0.089, 3.4, 14), JM.missile); ab.rotation.z = Math.PI / 2; amr.add(ab);
  const an = new THREE.Mesh(new THREE.ConeGeometry(0.089, 0.42, 14), JM.missile); an.rotation.z = -Math.PI / 2; an.position.x = 1.9; amr.add(an);
  for (let k = 0; k < 4; k++) { const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.005, 0.2), JM.missile); f1.position.x = 0.55; f1.rotation.x = k * Math.PI / 2 + Math.PI / 4; f1.geometry.translate(0, 0, 0.13); amr.add(f1);
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.005, 0.17), JM.missile); f2.position.x = -1.55; f2.rotation.x = k * Math.PI / 2 + Math.PI / 4; f2.geometry.translate(0, 0, 0.12); amr.add(f2); }
  amr.position.set(X(11.0), wingY(4.35) - 0.48, 4.38); amr.rotation.y = 0.07; w.add(amr);
  wingRefs[s > 0 ? 'R' : 'L'] = { w, tip: tipA, gbu };
  if (s > 0) Object.assign(surf, { lefR: lef, flapR: flap, ailR: ail }); else Object.assign(surf, { lefL: lef, flapL: flap, ailL: ail });
}
{ // centreline 480 gal tank with the Block III IRST sensor in its nose + pylon
  const t = new THREE.Mesh(new THREE.LatheGeometry([[0, 2.27], [0.17, 2.22], [0.3, 2.0], [0.38, 1.0], [0.40, 0], [0.37, -1.2], [0.2, -2.05], [0, -2.27]].map(([r, y]) => new THREE.Vector2(r, y)), 24), JM.tank);
  t.rotation.z = -Math.PI / 2; t.position.set(X(8.17), -1.14, 0); jet.add(t);
  const irst = new THREE.Group(); irst.position.set(X(8.17) + 2.18, -1.14, 0); jet.add(irst);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.12, 24, 1, true), JM.paintDark); band.rotation.z = Math.PI / 2; band.position.x = -0.22; irst.add(band);
  const win = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x1a1d22, metalness: 0.6, roughness: 0.12, clearcoat: 1, flatShading: true }));
  win.rotation.z = -Math.PI / 2; win.position.x = 0.04; irst.add(win);
  const p = flat([[X(7.0), -0.06], [X(9.6), -0.06], [X(9.4), 0.06], [X(7.2), 0.06]], 0.42, 0.02, JM.paintDark); p.rotation.x = Math.PI / 2; p.position.set(0, -0.62, 0); jet.add(p);
}
// Block III satcom / datalink antenna fairing on the spine behind the canopy (shape assumed)
{ const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.9, 6, 16), JM.paint); f.rotation.z = Math.PI / 2; f.scale.set(0.55, 1, 1.15); f.position.set(X(7.75), 0.99, 0); jet.add(f); }
// small details: AoA probes, IFR probe fairing, gun port, antennas
for (const s of [1, -1]) { const pr = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.22, 6), JM.metal); pr.rotation.x = s * Math.PI / 2; pr.position.set(X(2.1), 0.05, s * 0.5); jet.add(pr); }
{ const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 1.1, 4, 10), JM.paint); f.rotation.z = Math.PI / 2; f.position.set(X(3.0), 0.5, 0.37); f.scale.set(1, 1, 0.8); jet.add(f); }
{ const g = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.08), JM.dark); g.position.set(X(1.75), 0.5, 0); jet.add(g); }
for (const [st, y, h] of [[9.3, 0.94, 0.2], [7.6, -0.6, 0.18]]) { const a = flat([[0, 0], [-0.35, 0], [-0.28, h], [-0.2, h]].map(([x, z]) => [x + X(st), z]), 0.025, 0, JM.paintDark); a.rotation.x = -Math.PI / 2; a.position.y = y; if (y < 0) a.rotation.x = Math.PI / 2; jet.add(a); }

// ---------------------------------------------------------------- thin airfoil surface between a leading-edge and a trailing-edge line
function foilSurf(n, at, nu = 10) {
  const rings = [];
  for (let i = 0; i <= n; i++) {
    const A = at(i / n), r = [], us = [], c = Math.hypot(A.te[0] - A.le[0], A.te[1] - A.le[1], A.te[2] - A.le[2]);
    for (let k = 0; k <= nu; k++) { const t = k / nu; us.push(lerp(A.u0, A.u1, A.u0 === 0 ? t * t : t)); }
    const P = (u, sg) => { const th = naca(Math.max(u, 1e-4), A.tc) * c * sg; return [lerp(A.le[0], A.te[0], u) + A.n[0] * th, lerp(A.le[1], A.te[1], u) + A.n[1] * th, lerp(A.le[2], A.te[2], u) + A.n[2] * th]; };
    for (let k = nu; k >= 0; k--) r.push(P(us[k], 1));
    for (let k = 1; k < nu; k++) r.push(P(us[k], -1));
    rings.push(r);
  }
  return loftGeo(rings, true, true, true);
}
// ---------------------------------------------------------------- vertical tails: swept trapezoids canted 20 deg out, clipped tips, root fairings, hinged rudders
const FIN = { H: 2.5, rootLE: 12.41, tipLE: 14.46, rootTE: 15.35, tipTE: 15.89, clip: 0.16, r0: 0.28, r1: 1.45, rc: 0.56 };
const finLE = (h) => FIN.rootLE + (FIN.tipLE - FIN.rootLE) * h / FIN.H, finTE = (h) => FIN.rootTE + (FIN.tipTE - FIN.rootTE) * h / (FIN.H - FIN.clip);
const tails = [];
for (const s of [1, -1]) {
  const fin = new THREE.Group(); fin.position.set(0, 0.11, s * 0.98); fin.rotation.x = s * 20 * DEG; jet.add(fin);
  const st = (f) => { const hL = f * FIN.H, hT = f * (FIN.H - FIN.clip); return { le: [X(finLE(hL)), hL, 0], te: [X(finTE(hT)), hT, 0], n: [0, 0, 1], tc: lerp(0.055, 0.034, f) }; };
  const ur = (f) => { const a = st(f); return 1 - FIN.rc / Math.hypot(a.te[0] - a.le[0], a.te[1] - a.le[1]); };
  const fr0 = FIN.r0 / FIN.H, fr1 = FIN.r1 / FIN.H;
  const piece = (f0, f1, u0f, u1f, n) => foilSurf(n, (t) => { const f = lerp(f0, f1, t); return { ...st(f), u0: u0f(f), u1: u1f(f) }; });
  const z0 = () => 0, one = () => 1;
  for (const g of [piece(-0.04, fr0, z0, one, 2), piece(fr0, fr1, z0, ur, 6), piece(fr1, 1, z0, one, 10)]) fin.add(new THREE.Mesh(g, JM.paint));
  // root fairing running forward along the nacelle top
  fin.add(new THREE.Mesh(foilSurf(5, (t) => { const h = lerp(-0.04, 0.34, t), le = lerp(11.2, finLE(0.34), Math.pow(t, 0.55)); return { le: [X(le), h, 0], te: [X(finTE(h) - 0.2), h, 0], n: [0, 0, 1], tc: lerp(0.06, 0.05, t), u0: 0, u1: 1 }; }), JM.paint));
  const hp = (f) => { const a = st(f), u = ur(f); return new THREE.Vector3(lerp(a.le[0], a.te[0], u), lerp(a.le[1], a.te[1], u), 0); };
  const rud = hingedPiece(fin, piece(fr0 + 0.004, fr1 - 0.004, ur, one, 6), hp(fr0), hp(fr1), JM.paint);
  const slime = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.02), JM.slime); slime.position.set(X(14.4), 1.5, s * 0.07); slime.userData.fx = true; fin.add(slime);
  const tipA = new THREE.Object3D(); tipA.position.set(X(15.4), FIN.H, 0); fin.add(tipA);
  if (s > 0) { const sb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), JM.strobe); sb.position.set(X(16.0), FIN.H - 0.18, 0); sb.userData.fx = true; fin.add(sb); }
  tails.push({ fin, rud, tip: tipA });
  if (s > 0) surf.rudR = rud; else surf.rudL = rud;
}
// all-moving stabilators: large, slight anhedral, clipped tips well aft of the nozzles, real airfoil sections
const STAB = [[14.6, 1.05], [17.12, 3.45], [17.86, 3.45], [18.31, 3.0], [17.25, 1.05]];
const stabTE = (z) => (z <= 3.0 ? lerp(17.25, 18.31, (z - 1.05) / 1.95) : lerp(18.31, 17.86, (z - 3.0) / 0.45));
for (const s of [1, -1]) {
  const g = new THREE.Group(); g.scale.z = s; g.rotation.x = s * 0.05; jet.add(g);
  const px = X(15.9), pz = 1.12;
  const piv = new THREE.Group(); piv.position.set(px, -0.44, pz); g.add(piv);
  piv.add(new THREE.Mesh(foilSurf(16, (f) => { const z = lerp(1.05, 3.45, f); return { le: [X(lerp(14.6, 17.12, f)) - px, 0, z - pz], te: [X(stabTE(z)) - px, 0, z - pz], n: [0, 1, 0], tc: lerp(0.045, 0.03, f), u0: 0, u1: 1 }; }), JM.paint));
  piv.userData.set = (r) => piv.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -r);
  if (s > 0) surf.stabR = piv; else surf.stabL = piv;
}
for (const s of [1, -1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.02), JM.slime); sl.position.set(X(2.6), 0.15, s * 0.495); sl.rotation.y = s * 0.1; sl.userData.fx = true; jet.add(sl); }
const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), JM.strobe); strobe.position.set(X(10.6), -0.5, 0); strobe.userData.fx = true; jet.add(strobe);
{ const tl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), JM.navW); tl.position.set(X(16.7), -0.12, 0); tl.userData.fx = true; jet.add(tl); }
// variable convergent-divergent nozzles: 14 overlapping outer flaps with inner divergent flaps riding on them,
// shroud ring blending out of the nacelle, flameholder and turbine face inside. Group origin sits 0.82 ahead of the exit.
// Exit plane: side photo shows the petal edge at st 16.75; the underside photo puts it ~3.0 m behind the stabilator
// root LE (which gives 17.45 with its own root reading). Model: st 17.0, 1.31 m ahead of the stabilator tips.
const NOZ_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.5, envMapIntensity: 0.5, side: THREE.DoubleSide });
function petalGeo(R0, L, wAng, taper, c0, c1, n = 6, m = 5) {
  const pos = [], col = [], idx = [], A = new THREE.Color(c0), B = new THREE.Color(c1), c = new THREE.Color();
  for (let i = 0; i <= m; i++) { const t = i / m, x = -L * t, w = wAng * (1 - taper * t);
    for (let j = 0; j <= n; j++) { const ph = (j / n - 0.5) * w; pos.push(x, R0 * Math.cos(ph) - R0, R0 * Math.sin(ph)); c.lerpColors(A, B, Math.pow(t, 0.8)); col.push(c.r, c.g, c.b); } }
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const nozzles = [];
for (const s of [1, -1]) {
  const g = new THREE.Group(); g.position.set(X(17.0) + 0.82, -0.33, s * 0.52); jet.add(g);
  // shroud ring ("turkey feather" root) continuing the nacelle skin
  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.445, 0.34, 36, 1, true), NOZ_MAT); shroud.rotation.z = Math.PI / 2; shroud.position.x = -0.09; g.add(shroud);
  { const cg = shroud.geometry, cc = []; for (let i = 0; i < cg.attributes.position.count; i++) { const k = new THREE.Color(0x4e4c49); cc.push(k.r, k.g, k.b); } cg.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); }
  const liner = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.2, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x0b0a09, side: THREE.BackSide, roughness: 0.9 })); liner.rotation.z = Math.PI / 2; liner.position.x = 0.3; g.add(liner);
  { const parts = [new THREE.TorusGeometry(0.22, 0.025, 8, 28).rotateY(Math.PI / 2)]; for (let k = 0; k < 8; k++) parts.push(new THREE.BoxGeometry(0.02, 0.36, 0.03).rotateX(k * Math.PI / 8));
    const fh = new THREE.Mesh(mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p.index ? p.toNonIndexed() : p; })), JM.metal); fh.position.x = 0.43; g.add(fh); } // flameholder ring + struts
  const hot = new THREE.Mesh(new THREE.CircleGeometry(0.37, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.03, 0.012, 0.006) })); hot.rotation.y = -Math.PI / 2; hot.position.x = 0.75; hot.userData.fx = true; g.add(hot);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32, 0, Math.PI * 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.008, 0.004), transparent: true, opacity: 0.0 })); ring.rotation.y = -Math.PI / 2; ring.position.x = -0.2; ring.userData.fx = true; g.add(ring);
  const petals = [], PN = 14, wA = Math.PI * 2 / PN * 1.16;
  const outerG = petalGeo(0.43, 0.6, wA, 0.16, 0x4a4641, 0x2a282f), innerG = petalGeo(0.36, 0.42, wA * 1.04, -0.05, 0x23201f, 0x4a372c);
  const petalPair = mergeGeometries([outerG.toNonIndexed(), innerG.toNonIndexed().applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(-0.14, -0.07, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.12)), new THREE.Vector3(1, 1, 1)))]);
  for (let k = 0; k < PN; k++) {
    const holder = new THREE.Group(); holder.rotation.x = (k + (k % 2) * 0.0) / PN * Math.PI * 2; holder.position.x = -0.25; g.add(holder);
    const hinge = new THREE.Group(); hinge.position.y = 0.43 + (k % 2) * 0.006; holder.add(hinge);
    hinge.add(new THREE.Mesh(petalPair, NOZ_MAT)); // outer flap + inner divergent flap in one draw
    petals.push(hinge);
  }
  g.userData = { hot, petals, liner, glowRing: ring };
  nozzles.push(g);
}
// merge static meshes that share a material (fewer draw calls)
function mergeStatic(parent) {
  const byMat = new Map();
  for (const o of [...parent.children]) if (o.isMesh && !o.userData.fx && o.material !== JM.glass && o.material !== NOZ_MAT) { if (!byMat.has(o.material)) byMat.set(o.material, []); byMat.get(o.material).push(o); }
  for (const [mat, list] of byMat) {
    if (list.length < 2) continue;
    const geos = list.map((o) => { o.updateMatrix(); const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrix);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); return g; });
    const m = new THREE.Mesh(mergeGeometries(geos), mat); parent.add(m); list.forEach((o) => parent.remove(o));
  }
}
// ---------------------------------------------------------------- markings: generic low-vis insignia, modex, NAVY, intake warning chevrons
function decalTex(draw, w = 256, h = 128) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const LOWVIS = 'rgba(58,64,72,0.85)';
const insigniaTex = decalTex((x, w, h) => {
  x.strokeStyle = LOWVIS; x.fillStyle = LOWVIS; x.lineWidth = 5;
  const cx = w / 2, cy = h / 2, r = h * 0.36;
  x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke();
  x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.38 : r * 0.95; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.stroke();
  x.strokeRect(cx + r * 0.95, cy - r * 0.25, r * 1.25, r * 0.5); x.strokeRect(cx - r * 2.2, cy - r * 0.25, r * 1.25, r * 0.5);
});
const textTex = (txt, px = 92, w = 256, h = 128) => decalTex((x) => { x.fillStyle = LOWVIS; x.font = `700 ${px}px Inter, Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 4); }, w, h);
const modexTex = textTex('106'), navyTex = textTex('NAVY', 84, 320, 128);
const chevTex = decalTex((x, w, h) => { for (let k = 0; k < 3; k++) { x.fillStyle = k % 2 ? 'rgba(240,240,236,0.9)' : 'rgba(176,40,34,0.9)'; x.beginPath(); const o = k * 34; x.moveTo(20 + o, 10); x.lineTo(70 + o, 64); x.lineTo(20 + o, 118); x.lineTo(44 + o, 118); x.lineTo(94 + o, 64); x.lineTo(44 + o, 10); x.closePath(); x.fill(); } }, 160, 128);
function decal(tex, x, y, z, ry, sw, sh, rx = 0, parent = jet) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.userData.fx = true; parent.add(m); return m;
}
const bodyZ = (st, y) => { const r = bodyRing(st).slice(0, NL); for (let k = 0; k < r.length - 1; k++) { const a = r[k], b = r[k + 1]; if (a[2] > 0 && (a[1] - y) * (b[1] - y) <= 0) return lerp(a[2], b[2], (y - a[1]) / ((b[1] - a[1]) || 1)); } return 0.6; };
for (const s of [1, -1]) {
  const ry = s > 0 ? 0 : Math.PI;
  decal(insigniaTex, X(4.75), -0.1, s * (bodyZ(4.75, -0.1) + 0.03), ry, 0.92, 0.46);
  decal(modexTex, X(2.8), 0.36, s * (bodyZ(2.8, 0.36) + 0.012), ry, 0.62, 0.31);
  decal(navyTex, X(13.6), -0.32, s * 1.02, ry, 0.95, 0.38);
  decal(chevTex, X(6.1), -0.08, s * 1.14, ry + s * 0.08, 0.3, 0.24);
  decal(modexTex, X(15.2), 2.15, s * 0.07, ry, 0.44, 0.22, 0, tails[s > 0 ? 0 : 1].fin);
}
{ const d = decal(insigniaTex, X(12.2), wingY(5.4) + 0.06, -5.4, 0, 1.3, 0.65, -Math.PI / 2); d.rotation.z = Math.PI / 2; }
{ const d = decal(insigniaTex, X(12.2), wingY(5.4) - 0.06, 5.4, 0, 1.3, 0.65, Math.PI / 2); d.rotation.z = -Math.PI / 2; }
for (const p of [jet, wingRefs.L.w, wingRefs.R.w, ...tails.map((t) => t.fin)]) mergeStatic(p);
castAll(jet);
const EYE = new THREE.Vector3(4.27, 1.07, 0);
// =============================================================== COCKPIT INTERIOR (Super Hornet layout)
const cockpit = (() => {
  const G = new THREE.Group(); jet.add(G);
  const M = {
    tub: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.85, metalness: 0.1, side: THREE.DoubleSide }),
    panel: new THREE.MeshStandardMaterial({ color: 0x23272b, roughness: 0.8, metalness: 0.1 }),
    bezel: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6, metalness: 0.2 }),
    btn: new THREE.MeshStandardMaterial({ color: 0x3a3e44, roughness: 0.5 }),
    grip: new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.55 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0x9a9ea4, roughness: 0.25, metalness: 0.9 }),
    mirror: new THREE.MeshStandardMaterial({ color: 0x8a97a6, roughness: 0.15, metalness: 0.9, envMapIntensity: 0.8 }),
    red: new THREE.MeshStandardMaterial({ color: 0xb0261c, roughness: 0.5 }),
  };
  const box = (w, h, d, mat, x, y, z, parent = G) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; };
  // tub walls, floor, aft bulkhead (the loft is single-sided, so the cockpit needs its own interior)
  box(1.8, 0.02, 0.98, M.tub, 4.45, 0.04, 0);
  for (const s of [1, -1]) box(1.8, 0.72, 0.02, M.tub, 4.45, 0.4, s * 0.5);
  box(0.02, 0.72, 0.98, M.tub, 3.58, 0.4, 0);
  box(0.02, 0.32, 0.98, M.tub, 5.42, 0.18, 0); box(0.3, 0.02, 0.98, M.tub, 5.28, 0.32, 0);
  // side consoles with switch-panel canvases
  function consoleTex(seed) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d');
    x.fillStyle = '#25292e'; x.fillRect(0, 0, 512, 96);
    let r = seed; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    let px0 = 4;
    while (px0 < 500) {
      const w = 60 + Math.floor(rnd() * 70);
      x.fillStyle = '#2f343a'; x.fillRect(px0, 4, w - 5, 88); x.strokeStyle = '#0d0f11'; x.lineWidth = 2; x.strokeRect(px0, 4, w - 5, 88);
      for (let k = 0; k < 4; k++) { const px = px0 + 10 + rnd() * (w - 26), py = 14 + k * 20;
        if (rnd() < 0.5) { x.fillStyle = '#111'; x.beginPath(); x.arc(px, py, 6, 0, 7); x.fill(); x.fillStyle = '#ddd'; x.fillRect(px - 1, py - 6, 2, 6); }
        else { x.fillStyle = '#0c0c0c'; x.fillRect(px - 4, py - 5, 8, 10); x.fillStyle = '#bbb'; x.fillRect(px - 1.5, py - 8, 3, 7); }
        x.fillStyle = 'rgba(230,230,230,0.6)'; x.fillRect(px + 9, py - 1, 12, 2); }
      px0 += w;
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  for (const s of [1, -1]) {
    const con = box(1.05, 0.38, 0.15, M.panel, 4.42, 0.28, s * 0.41);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.16), new THREE.MeshStandardMaterial({ map: consoleTex(s > 0 ? 7 : 13), roughness: 0.7 }));
    top.rotation.x = -Math.PI / 2; top.position.set(4.42, 0.472, s * 0.41); G.add(top);
    // a few raised knobs that catch light
    for (let k = 0; k < 8; k++) { const kn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.014, 10), M.grip); kn.position.set(4.0 + k * 0.1, 0.48, s * (0.37 + (k % 3) * 0.025)); G.add(kn); }
  }
  // main instrument panel (tilted back 14 deg) + glare shield
  const P = new THREE.Group(); P.position.set(5.12, 0.58, 0); P.rotation.z = 14 * DEG; G.add(P);
  box(0.03, 0.46, 0.58, M.panel, 0, -0.01, 0, P);
  box(0.3, 0.035, 0.62, M.panel, 5.1, 0.842, 0);   // glare shield, trimmed and lowered (round 10)
  box(0.12, 0.05, 0.58, M.panel, 5.17, 0.812, 0);  // short coaming lip over the panel top
  const screens = {};
  function display(name, w, h, cw, ch, z, y, bezelBtns = 0) {
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const bz = box(0.012, h + 0.04, w + 0.04, M.bezel, -0.018, y, z, P);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: true }));
    scr.rotation.y = -Math.PI / 2; scr.position.set(-0.026, y, z); scr.userData.fx = true; P.add(scr);
    for (let k = 0; k < bezelBtns; k++) {
      const f = (k % 5) / 4 - 0.5, side = Math.floor(k / 5);
      const bx = [[f * w, h / 2 + 0.013], [w / 2 + 0.013, -f * h], [-f * w, -h / 2 - 0.013], [-w / 2 - 0.013, f * h]][side];
      box(0.012, 0.012, 0.016, M.btn, -0.026, y + bx[1], z + bx[0], P);
    }
    const anchor = new THREE.Object3D(); anchor.position.set(-0.03, y, z); P.add(anchor);
    screens[name] = { c, ctx, tex, anchor };
  }
  // Block III Advanced Cockpit System: one ~10 x 19 in touchscreen large-area display (LAD) + up-front control display under the HUD
  display('lad', 0.483, 0.254, 2048, 1076, 0, -0.03, 0);
  display('ufcd', 0.15, 0.07, 256, 120, 0, 0.155, 0);
  display('caution', 0.08, 0.045, 160, 88, -0.2, 0.155, 0);
  // the old DDI / centre pages are now windows on the LAD: draw them off-screen and composite
  const offscreen = (name, cw, ch, y, z) => { const c = document.createElement('canvas'); c.width = cw * 2; c.height = ch * 2; const ctx = c.getContext('2d'); ctx.scale(2, 2); const anchor = new THREE.Object3D(); anchor.position.set(-0.03, y, z); P.add(anchor); screens[name] = { c, ctx, tex: {}, anchor }; };
  offscreen('ddiL', 256, 256, 0.024, -0.18); offscreen('ddiR', 256, 256, -0.095, -0.18); offscreen('mpcd', 320, 256, -0.014, 0.0);
  { const anchor = new THREE.Object3D(); anchor.position.set(-0.03, -0.036, 0.182); P.add(anchor); screens.stores = { anchor }; }
  // UFC keypad below the UFCD
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) box(0.01, 0.016, 0.022, M.btn, -0.024, 0.18 - r * 0.022, -0.14 + k * 0.026, P);
  // standby instruments (round) right of the centre display
  const standby = new THREE.Group(); P.add(standby);
  const SB = {};
  {
    const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, x, t }; };
    const face = (labels, unit, arc, maxV, step, minor) => canvasTex(160, 160, (x) => {
      x.fillStyle = '#0b0c0d'; x.beginPath(); x.arc(80, 80, 78, 0, 7); x.fill(); x.strokeStyle = '#e6e6e0'; x.fillStyle = '#e6e6e0'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let v = 0; v <= maxV + 1e-6; v += minor) { const a = -Math.PI / 2 + (v / maxV) * arc, big = Math.abs(v / step - Math.round(v / step)) < 1e-6; x.lineWidth = big ? 3 : 1.5; x.beginPath(); x.moveTo(80 + Math.cos(a) * (big ? 56 : 62), 80 + Math.sin(a) * (big ? 56 : 62)); x.lineTo(80 + Math.cos(a) * 70, 80 + Math.sin(a) * 70); x.stroke(); }
      x.font = 'bold 17px monospace'; labels.forEach(([v, t]) => { const a = -Math.PI / 2 + (v / maxV) * arc; x.fillText(t, 80 + Math.cos(a) * 43, 80 + Math.sin(a) * 43); });
      x.font = '12px monospace'; x.fillStyle = '#9aa0a0'; x.fillText(unit, 80, 108);
    });
    const dial = (tex, z) => { const d = new THREE.Mesh(new THREE.CircleGeometry(0.028, 28), new THREE.MeshBasicMaterial({ map: tex })); d.rotation.y = -Math.PI / 2; d.position.set(-0.024, 0.155, z); d.userData.fx = true; P.add(d);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.004, 6, 24), M.bezel); rim.rotation.y = Math.PI / 2; rim.position.set(-0.022, 0.155, z); P.add(rim); return d; };
    const needle = (z, len, col = 0xf2f2ea) => { const g = new THREE.Group(); g.position.set(-0.0262, 0.155, z); P.add(g);
      const n = new THREE.Mesh(new THREE.BoxGeometry(0.0012, len, 0.0026), new THREE.MeshBasicMaterial({ color: col })); n.position.y = len * 0.42; n.userData.fx = true; g.add(n);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.002, 10), new THREE.MeshBasicMaterial({ color: 0x222222 })); hub.rotation.z = Math.PI / 2; hub.userData.fx = true; g.add(hub); return g; };
    // airspeed: 0-800 kt over 330 deg
    dial(face([[0, '0'], [100, '1'], [200, '2'], [300, '3'], [400, '4'], [500, '5'], [600, '6'], [700, '7']], 'KT x100', Math.PI * 1.83, 800, 100, 50).t, 0.11);
    SB.asi = needle(0.11, 0.024);
    // attitude ball: sky/ground card that slides with pitch and turns with bank
    const adi = canvasTex(128, 512, (x) => {
      x.fillStyle = '#3f86c2'; x.fillRect(0, 0, 128, 256); x.fillStyle = '#6b4a2a'; x.fillRect(0, 256, 128, 256); x.fillStyle = '#fff'; x.fillRect(0, 254, 128, 4);
      x.font = 'bold 14px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let d = -80; d <= 80; d += 10) { if (!d) continue; const y = 256 - d * (256 / 90); x.fillRect(64 - (d % 20 ? 10 : 22), y - 1, d % 20 ? 20 : 44, 2); if (!(d % 20)) { x.fillText(Math.abs(d), 18, y); x.fillText(Math.abs(d), 110, y); } }
    });
    adi.t.wrapS = THREE.ClampToEdgeWrapping; adi.t.center.set(0.5, 0.5);
    SB.adi = adi.t; dial(adi.t, 0.17);
    const ac = new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.0025, 0.03), new THREE.MeshBasicMaterial({ color: 0xffcc33 })); ac.position.set(-0.0262, 0.155, 0.17); ac.userData.fx = true; P.add(ac);
    // radar altimeter (AGL): 1000 ft per turn needle + 4-digit drum
    dial(face([[0, '0'], [100, '1'], [200, '2'], [300, '3'], [400, '4'], [500, '5'], [600, '6'], [700, '7'], [800, '8'], [900, '9']], 'AGL FT', Math.PI * 2 * 0.999, 1000, 100, 20).t, 0.23);
    SB.alt = needle(0.23, 0.022);
    SB.drum = canvasTex(96, 32, () => {}); SB.drumV = -1;
    const dr = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.0075), new THREE.MeshBasicMaterial({ map: SB.drum.t })); dr.rotation.y = -Math.PI / 2; dr.position.set(-0.0258, 0.147, 0.23); dr.userData.fx = true; P.add(dr);
    SB.v = { asi: 0, alt: 0, p: 0, r: 0 };
  }
  const standbyA = new THREE.Object3D(); standbyA.position.set(-0.03, 0.155, 0.17); P.add(standbyA);
  // master arm + lights left; landing gear handle lower left
  box(0.012, 0.03, 0.09, M.bezel, -0.02, -0.205, 0.17, P);
  const lights = []; for (let k = 0; k < 3; k++) { const l = box(0.006, 0.016, 0.018, new THREE.MeshBasicMaterial({ color: 0x221a08 }), -0.028, -0.205, 0.145 + k * 0.025, P); lights.push(l); }
  const gearH = new THREE.Group(); gearH.position.set(-0.02, -0.205, -0.22); P.add(gearH);
  box(0.06, 0.012, 0.012, M.chrome, -0.03, 0, 0, gearH);
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 16), new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.4 })); wheel.rotation.z = Math.PI / 2; wheel.position.x = -0.065; gearH.add(wheel);
  const gearA = new THREE.Object3D(); gearA.position.x = -0.065; gearH.add(gearA);
  // HUD combiner on the coaming
  const hud = new THREE.Group(); hud.position.set(5.0, 0.868, 0); G.add(hud);
  box(0.12, 0.05, 0.2, M.bezel, 0.03, 0.0, 0, hud);
  const comb = [];
  for (const dx of [0, 0.025]) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.24), new THREE.MeshBasicMaterial({ color: 0x5f9a78, transparent: true, opacity: 0.045, fog: false, depthWrite: false, side: THREE.DoubleSide })); c.rotation.y = Math.PI / 2; c.rotation.x = 0; c.position.set(-0.02 + dx, 0.202, 0); c.userData.fx = true; hud.add(c); comb.push(c); }
  // mirrors on the canopy bow
  for (const t of [0.22, 0.5, 0.78]) { const { p, n } = canPt(3.86, t); p.addScaledVector(n, -0.045); const m = box(0.075, 0.032, 0.008, M.mirror, p.x, p.y, p.z); m.lookAt(EYE); }
  // centre stick with shaped grip
  const stick = new THREE.Group(); stick.position.set(4.72, 0.16, 0); G.add(stick);
  const boot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.08, 12), M.grip); boot.position.y = 0.02; stick.add(boot);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.34, 10), M.chrome); shaft.position.y = 0.2; stick.add(shaft);
  const grip = new THREE.Group(); grip.position.y = 0.4; grip.rotation.z = 0.15; stick.add(grip);
  const gb = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.09, 4, 10), M.grip); gb.scale.set(1.15, 1, 0.9); grip.add(gb);
  box(0.02, 0.012, 0.016, M.btn, 0.012, 0.075, 0, grip);          // trim hat
  box(0.012, 0.012, 0.012, M.red, -0.01, 0.072, 0.016, grip);     // weapon release
  box(0.012, 0.03, 0.01, M.btn, 0.03, 0.02, 0, grip);              // trigger
  box(0.03, 0.006, 0.02, M.btn, -0.02, -0.05, 0.0, grip);          // paddle switch
  const stickHand = new THREE.Object3D(); stickHand.position.set(-0.005, 0.01, 0.02); grip.add(stickHand);
  // twin throttles on the left console
  const throttle = new THREE.Group(); throttle.position.set(4.45, 0.47, -0.4); G.add(throttle);
  const thrLevers = [];
  for (const dz of [-0.022, 0.022]) {
    const lv = new THREE.Group(); lv.position.z = dz; throttle.add(lv);
    box(0.014, 0.13, 0.012, M.chrome, 0, 0.065, 0, lv);
    const tg = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.05, 4, 10), M.grip); tg.rotation.x = Math.PI / 2; tg.position.set(0.0, 0.14, 0); tg.scale.set(1.1, 0.9, 1); lv.add(tg);
    thrLevers.push(lv);
  }
  const thrHand = new THREE.Object3D(); thrHand.position.set(0.0, 0.16, 0.01); thrLevers[1].add(thrHand);
  box(0.25, 0.006, 0.06, M.bezel, 0.03, 0.0, 0, throttle);
  box(0.004, 0.02, 0.07, M.red, 0.07, 0.01, 0, throttle); // A/B detent
  // rudder pedals
  const pedals = [];
  for (const s of [1, -1]) { const p = box(0.03, 0.12, 0.08, M.grip, 5.32, 0.16, s * 0.14); pedals.push(p); }
  // ejection handle stripes
  const ejTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#111' : '#e0b828'; x.fillRect(i * 8, 0, 8, 8); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const ej = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.01, 6, 24, Math.PI * 1.4), new THREE.MeshStandardMaterial({ map: ejTex, roughness: 0.5 })); ej.position.set(4.28, 0.36, 0); ej.rotation.set(0, Math.PI / 2, Math.PI * 0.8); G.add(ej);
  PILOT.attachHands(grip, thrLevers[1]);   // gloves wrap the grips; arms are swept to them every frame
  G.traverse((o) => { if (o.isMesh && !o.userData.fx) { o.castShadow = false; o.receiveShadow = true; } });
  const hw = new THREE.Vector3(), inv = new THREE.Matrix4();
  const st = { pitch: 0, roll: 0, thr: 0.8, yaw: 0 };
  function update(Jc, dt) {
    const k = 1 - Math.exp(-12 * dt);
    { const att = attitude(), kt = Jc.v * MS2KT, agl = Math.max(0, aglOf(Jc.pos) * M2FT), v = SB.v, kk = 1 - Math.exp(-8 * dt);
      v.asi = lerp(v.asi, kt, kk); v.alt = lerp(v.alt, agl, kk); v.p = lerp(v.p, att.pitch, kk); v.r = v.r + (((att.bank - v.r + 540) % 360) - 180) * kk;
      SB.asi.rotation.x = clamp(v.asi / 800, 0, 1) * Math.PI * 1.83; SB.alt.rotation.x = (v.alt % 1000) / 1000 * Math.PI * 2;
      SB.adi.repeat.set(1, 0.36); SB.adi.offset.set(0, clamp(v.p, -85, 85) / 180); SB.adi.rotation = v.r * DEG;
      const dv = Math.round(v.alt / 10) * 10;
      if (dv !== SB.drumV) { SB.drumV = dv; const x = SB.drum.x; x.fillStyle = '#050505'; x.fillRect(0, 0, 96, 32); x.fillStyle = '#f2f2ea'; x.font = 'bold 24px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(Math.min(9999, dv)).padStart(4, '0'), 48, 17); SB.drum.t.needsUpdate = true; }
    }
    st.pitch = lerp(st.pitch, clamp(Jc.q * 0.9 + (Jc.n - 1) * 0.012, -0.25, 0.32), k);
    st.roll = lerp(st.roll, clamp(Jc.p * 0.07, -0.3, 0.3), k);
    st.thr = lerp(st.thr, Jc.thr, k);
    st.yaw = lerp(st.yaw, clamp(-Jc.r * 1.5, -1, 1), k);
    stick.rotation.set(st.roll, 0, st.pitch, 'XZY');
    // throttle travel: idle (-30 deg) .. MIL detent (+12) .. full A/B (+26)
    const t = Jc.thr, ang = t <= 0.85 ? lerp(-30, 12, clamp((t - 0.3) / 0.55)) : lerp(12, 26, (t - 0.85) / 0.15);
    thrLevers.forEach((l) => (l.rotation.z = -ang * DEG));
    pedals[0].position.x = 5.32 + st.yaw * 0.04; pedals[1].position.x = 5.32 - st.yaw * 0.04;
    jet.updateMatrixWorld(true);
    PILOT.updateArms();
  }
  // ---- live displays (low update rate)
  const routeImg = (() => {
    const c = document.createElement('canvas'); c.width = 320; c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#1c1a14'; x.fillRect(0, 0, 320, 256);
    const pad = 900, w = path.maxX - path.minX + pad * 2, h = path.maxZ - path.minZ + pad * 2, sc = Math.min(300 / w, 200 / h);
    const map = (X, Z) => [160 + (X - (path.minX + path.maxX) / 2) * sc, 140 + (Z - (path.minZ + path.maxZ) / 2) * sc];
    x.strokeStyle = 'rgba(200,150,90,0.35)'; x.lineWidth = 7; x.beginPath();
    for (let i = 0; i < path.n; i += 40) { const [a, b] = map(path.X[i], path.Z[i]); i ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
    x.strokeStyle = '#4fd3ff'; x.lineWidth = 1.6; x.beginPath();
    for (let i = 0; i < TRJ.N; i += 20) { const [a, b] = map(TRJ.pos[i * 3], TRJ.pos[i * 3 + 2]); i ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
    const [tx, tz] = map(TARGET.x, TARGET.z); x.strokeStyle = '#ff5e5b'; x.lineWidth = 2; x.beginPath(); x.arc(tx, tz, 7, 0, 7); x.stroke();
    return { c, map };
  })();
  function drawDisplays(I) {
    // left DDI: attitude page
    { const { ctx: x } = screens.ddiL; const W = 256, H = 256; x.save(); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
      x.translate(W / 2, H / 2); x.rotate(-I.bank * DEG); const py = I.pitch * 3.2;
      x.fillStyle = '#1f5f9e'; x.fillRect(-300, -600 + py, 600, 600); x.fillStyle = '#6b4320'; x.fillRect(-300, py, 600, 600);
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.fillStyle = '#fff'; x.font = '12px monospace'; x.textAlign = 'center';
      for (let a = -40; a <= 40; a += 10) { const yy = py - a * 3.2; x.beginPath(); x.moveTo(a ? -36 : -120, yy); x.lineTo(a ? 36 : 120, yy); x.stroke(); if (a) x.fillText(Math.abs(a), 52, yy + 4); }
      x.restore(); x.strokeStyle = '#ffd24a'; x.lineWidth = 3; x.beginPath(); x.moveTo(78, 128); x.lineTo(112, 128); x.lineTo(120, 138); x.moveTo(178, 128); x.lineTo(144, 128); x.lineTo(136, 138); x.stroke();
      x.fillStyle = '#7dff9a'; x.font = 'bold 16px monospace'; x.textAlign = 'left'; x.fillText(Math.round(I.kts), 8, 24); x.textAlign = 'right'; x.fillText(Math.round(I.agl) + 'R', 248, 24);
      x.textAlign = 'center'; x.fillText(String(Math.round(I.hdg)).padStart(3, '0'), 128, 24); x.fillText('G ' + I.n.toFixed(1), 128, 246);
      x.font = '11px monospace'; x.fillStyle = '#9fb'; x.fillText('ADI', 128, 230); screens.ddiL.tex.needsUpdate = true; }
    // right DDI: engine page
    { const { ctx: x } = screens.ddiR; x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#7dff9a'; x.font = 'bold 13px monospace'; x.textAlign = 'center';
      const n2 = 62 + 38 * clamp((I.thr - 0.3) / 0.55), egt = 420 + 430 * clamp((I.thr - 0.3) / 0.55) + 70 * I.ab, ff = 1100 + 8200 * clamp((I.thr - 0.3) / 0.55) + 26000 * I.ab, noz = I.ab > 0.02 ? 30 + 55 * I.ab : 8 + 12 * clamp((I.thr - 0.6) / 0.25);
      const rows = [['N2 %', n2.toFixed(0)], ['EGT C', egt.toFixed(0)], ['FF PPH', (ff / 1000).toFixed(1) + 'K'], ['NOZ %', noz.toFixed(0)]];
      x.fillText('ENG', 128, 22); x.fillText('L', 84, 46); x.fillText('R', 172, 46);
      rows.forEach(([k, v], i) => { const y = 78 + i * 38; x.fillStyle = '#9fb'; x.fillText(k, 128, y); x.fillStyle = '#fff'; x.fillText(v, 84, y); x.fillText(v, 172, y); });
      x.fillStyle = I.ab > 0.02 ? '#ffb347' : '#2b3a2e'; x.fillRect(78, 222, 100, 22); x.fillStyle = '#000'; x.fillText('A/B', 128, 238); screens.ddiR.tex.needsUpdate = true; }
    // centre display: moving map
    { const { ctx: x } = screens.mpcd; x.drawImage(routeImg.c, 0, 0); const [jx, jz] = routeImg.map(I.x, I.z);
      x.save(); x.translate(jx, jz); x.rotate(I.hdgRad); x.fillStyle = '#ffd24a'; x.beginPath(); x.moveTo(0, -9); x.lineTo(6, 7); x.lineTo(0, 3); x.lineTo(-6, 7); x.closePath(); x.fill(); x.restore();
      x.fillStyle = '#9fb'; x.font = '12px monospace'; x.textAlign = 'left'; x.fillText('TSD  ' + I.phase, 8, 18); x.textAlign = 'right'; x.fillText('TGT ' + I.tgtKm.toFixed(1), 312, 18); screens.mpcd.tex.needsUpdate = true; }
    // Block III LAD: the pages above become windows on one large touchscreen
    { const { ctx: x } = screens.lad; const W = 1024, H = 538; x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#04060a'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#0d1520'; x.fillRect(0, 0, W, 24); x.font = 'bold 14px monospace'; x.textBaseline = 'middle';
      ['SA', 'TSD', 'ENG', 'STORES', 'FUEL', 'IRST', 'D/L'].forEach((t, i) => { x.fillStyle = i === 1 ? '#3a6f94' : '#16212d'; x.fillRect(8 + i * 86, 3, 80, 18); x.fillStyle = '#cfe6ff'; x.textAlign = 'center'; x.fillText(t, 48 + i * 86, 13); });
      x.textAlign = 'right'; x.fillStyle = '#7dff9a'; x.fillText('BLK III  ' + I.time, W - 10, 13);
      const win = (src, dx, dy, dw, dh, title) => { if (src) x.drawImage(src, dx, dy, dw, dh); x.strokeStyle = '#2b4458'; x.lineWidth = 2; x.strokeRect(dx, dy, dw, dh);
        x.fillStyle = 'rgba(12,20,28,0.9)'; x.fillRect(dx + 1, dy + 1, 76, 18); x.fillStyle = '#9fd4ff'; x.textAlign = 'left'; x.fillText(title, dx + 6, dy + 10); };
      win(screens.ddiL.c, 8, 32, 246, 246, 'ADI'); win(screens.ddiR.c, 8, 284, 246, 246, 'ENG'); win(screens.mpcd.c, 262, 32, 510, 408, 'TSD');
      // data-link strip under the map
      win(null, 262, 446, 510, 84, 'D/L'); x.fillStyle = '#7dff9a'; x.font = '13px monospace'; x.textAlign = 'left';
      x.fillText('TTNT  NET OK   TRK 0   SATCOM  LINK', 274, 486); x.fillText('PHASE ' + I.phase + '   TGT ' + I.tgtKm.toFixed(1) + ' KM', 274, 510);
      // stores / fuel / IRST window
      win(null, 780, 32, 236, 498, 'STORES'); x.font = 'bold 14px monospace';
      const rows = [['AIM-9X', 'L1 R1', 2], ['AIM-120', 'L3 R3', 2], ['GBU', 'L4 R4', I.gbu], ['TANK', 'C 480', 1], ['IRST', I.ab > 0.02 ? 'STBY' : 'SRCH', 1]];
      rows.forEach(([k, v, n], i) => { const y = 70 + i * 34; x.fillStyle = n ? '#e8f4ff' : '#4b5866'; x.fillText(k, 792, y); x.textAlign = 'right'; x.fillText(n ? v : 'REL', 1006, y); x.textAlign = 'left'; });
      const fuel = Math.max(0, 14200 - I.secs * 23 - 120 * I.ab * I.secs * 0.05);
      x.fillStyle = '#9fd4ff'; x.fillText('FUEL', 792, 270); x.fillStyle = '#7dff9a'; x.font = 'bold 26px monospace'; x.fillText((fuel / 1000).toFixed(1) + 'K', 792, 302);
      x.font = '13px monospace'; x.fillStyle = '#9fd4ff'; x.fillText('INT ' + Math.round(fuel - 3200), 792, 330); x.fillText('EXT 3200', 792, 350);
      x.fillStyle = '#16212d'; x.fillRect(792, 372, 212, 14); x.fillStyle = '#4fd3ff'; x.fillRect(792, 372, 212 * clamp(fuel / 14200), 14);
      x.fillStyle = '#9fd4ff'; x.fillText('G ' + I.n.toFixed(1) + '   ' + Math.round(I.kts) + ' KT', 792, 420); x.fillText(Math.round(I.agl) + ' FT AGL', 792, 444);
      screens.lad.tex.needsUpdate = true; }
    // UFCD scratchpad
    { const { ctx: x } = screens.ufcd; x.fillStyle = '#04120a'; x.fillRect(0, 0, 256, 144); x.fillStyle = '#7dff9a'; x.font = 'bold 26px monospace'; x.textAlign = 'center';
      x.fillText('HDG ' + String(Math.round(I.hdg)).padStart(3, '0'), 128, 42); x.font = 'bold 22px monospace'; x.fillText('T ' + I.time, 128, 82);
      x.font = '12px monospace'; x.fillStyle = '#5fbf7a'; ['ILS', 'TCN', 'D/L', 'BCN', 'ON'].forEach((s, i) => x.fillText(s, 26 + i * 51, 114)); screens.ufcd.tex.needsUpdate = true; }
    // caution panel
    { const { ctx: x } = screens.caution; x.fillStyle = '#080808'; x.fillRect(0, 0, 160, 88); x.font = 'bold 15px monospace'; x.textAlign = 'center';
      const lamp = (on, txt, y, col) => { x.fillStyle = on ? col : '#1d1d1d'; x.fillRect(8, y, 144, 32); x.fillStyle = on ? '#111' : '#3a3a3a'; x.fillText(txt, 80, y + 22); };
      lamp(I.altLow, 'ALT LOW', 6, '#ffb000'); lamp(I.overG, 'OVER-G', 48, '#ff4a3a'); screens.caution.tex.needsUpdate = true; }
    lights[0].material.color.setHex(I.ab > 0.02 ? 0xffa030 : 0x221a08); lights[1].material.color.setHex(0x30ff60); lights[2].material.color.setHex(I.altLow || I.overG ? 0xff3020 : 0x221a08);
  }
  const anchors = { hud: comb[0], lad: screens.lad.anchor, ddiL: screens.ddiL.anchor, ddiR: screens.ddiR.anchor, ufcd: screens.ufcd.anchor, mpcd: screens.mpcd.anchor, stores: screens.stores.anchor, stick: grip, throttle: thrLevers[0], gear: gearA, standby: standbyA, eject: ej, mirrors: G.children.find((o) => o.material === M.mirror) || hud, pedals: pedals[0] };
  return { G, update, drawDisplays, anchors, comb, hud };
})();

// =============================================================== EFFECTS
const FXU = { uTime: { value: 0 } };
// afterburner plume: cone along -x from nozzle exit
function flameMat(inner) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: FXU.uTime, uAB: { value: 0 }, uPow: { value: 0 }, uInner: { value: inner ? 1 : 0 } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uTime, uAB, uPow, uInner; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        float a = 1.0 - vUv.y;
        float rim = abs(dot(normalize(vN), normalize(vV)));
        float core = pow(rim, uInner > 0.5 ? 2.6 : 1.3);
        float fade = (1.0 - smoothstep(0.25, 1.0, a)) * smoothstep(0.0, 0.04, a);
        float diam = 0.6 + 0.9 * pow(0.5 + 0.5 * cos(a * 6.2832 * 5.2), 5.0) * (1.0 - a);
        float flick = 0.86 + 0.14 * sin(uTime * 63.0 + a * 37.0) * sin(uTime * 23.0 + a * 11.0);
        vec3 hot = uInner > 0.5 ? vec3(1.6, 1.15, 1.6) : vec3(2.4, 0.95, 0.28);
        vec3 tail = uInner > 0.5 ? vec3(2.0, 0.7, 0.4) : vec3(1.2, 0.35, 0.08);
        vec3 c = mix(hot, tail, a);
        float i = core * fade * flick * (uInner > 0.5 ? diam : 1.0) * mix(0.0, 1.0, uAB * uAB) * uPow;
        gl_FragColor = vec4(c * i, 1.0);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
let _glowTex = null;
function glowTex() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); _glowTex = new THREE.CanvasTexture(c); return _glowTex;
}
// heat-haze emitters write distortion strength into an offscreen mask (layer 2 only, never drawn in the main pass)
const hazeConeGeo = (() => { const g = new THREE.CylinderGeometry(0.45, 1.6, 1, 24, 1, true); g.translate(0, -0.5, 0); g.rotateZ(-Math.PI / 2); return g; })();
function hazeMat() {
  return new THREE.ShaderMaterial({
    uniforms: { uAmt: { value: 0 }, uTime: FXU.uTime },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform float uAmt; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float a = 1.0 - vUv.y; float rim = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float f = smoothstep(0.0, 0.08, a) * (1.0 - smoothstep(0.35, 1.0, a)); gl_FragColor = vec4(uAmt * rim * f, 0.0, 0.0, 1.0); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
const flames = [];
for (const n of nozzles) {
  const g = new THREE.Group(); g.position.x = -0.82; n.add(g);
  const mk = (r0, r1, inner) => { const geo = new THREE.CylinderGeometry(r0, r1, 1, 28, 1, true); geo.translate(0, -0.5, 0); geo.rotateZ(-Math.PI / 2); const m = new THREE.Mesh(geo, flameMat(inner)); m.userData.fx = true; m.frustumCulled = false; g.add(m); return m; };
  const outer = mk(0.42, 0.16, false), core = mk(0.26, 0.04, true);
  const diamonds = [];
  for (let k = 0; k < 5; k++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.9, 2.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    d.userData.fx = true; d.scale.set(1.8, 1, 1); g.add(d); diamonds.push(d);
  }
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: new THREE.Color(2.2, 1.25, 0.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  flash.userData.fx = true; flash.position.x = -0.25; g.add(flash);
  const hz = new THREE.Mesh(hazeConeGeo, hazeMat()); hz.userData.fx = true; hz.layers.set(2); hz.frustumCulled = false; g.add(hz);
  flames.push({ g, outer, core, diamonds, hot: n.userData.hot, flash, haze: hz, nozzle: n });
}
// vapour: shared noisy shader
const vaporMat = (kind) => new THREE.ShaderMaterial({
  uniforms: { uTime: FXU.uTime, uAmt: { value: 0 }, uKind: { value: kind } },
  vertexShader: `varying vec3 vP; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    void main(){ vP = position; vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform float uTime, uAmt, uKind; varying vec3 vP; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
    float h(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
    float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
      return mix(mix(mix(h(i), h(i+vec3(1,0,0)), f.x), mix(h(i+vec3(0,1,0)), h(i+vec3(1,1,0)), f.x), f.y),
                 mix(mix(h(i+vec3(0,0,1)), h(i+vec3(1,0,1)), f.x), mix(h(i+vec3(0,1,1)), h(i+vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      float a = 0.0;
      vec3 q = vec3(vP.x * 1.3 + uTime * 26.0, vP.y * 3.0, vP.z * 2.4);
      float n = n3(q) * 0.6 + n3(q * 2.7) * 0.4;
      if (uKind < 0.01) { // LEX vortex tube (sheets use uKind 0.32..1)
        float rim = abs(dot(normalize(vN), normalize(vV)));
        float along = 1.0 - vUv.y;
        a = pow(rim, 2.0) * smoothstep(0.0, 0.12, along) * (1.0 - smoothstep(0.55, 1.0, along)) * (0.35 + 0.9 * n);
      } else { // wing upper-surface condensation sheet
        float z = abs(vP.z);
        float le = 0.988 - 0.532 * z, te = -4.547 + 0.039 * z;
        float inW = smoothstep(1.0, 1.6, z) * (1.0 - smoothstep(5.6, 6.3, z));
        float chord = (1.0 - smoothstep(le - 0.5, le + 0.1, vP.x)) * smoothstep(te + 0.6, te + 1.6, vP.x);
        float fus = (1.0 - smoothstep(0.6, 1.4, z)) * (1.0 - smoothstep(0.2, 1.6, vP.x)) * smoothstep(-3.5, -1.0, vP.x) * 0.7;
        a = max(inW * chord, fus) * (0.25 + 1.0 * n) * uKind;
      }
      gl_FragColor = vec4(vec3(1.0, 1.0, 1.02) * 1.15, clamp(a * uAmt, 0.0, 0.85));
    }`,
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
});
const vapor = { lex: [], sheet: [] };
for (const s of [1, -1]) {
  const geo = new THREE.CylinderGeometry(0.12, 0.9, 9, 20, 1, true); geo.translate(0, -4.5, 0); geo.rotateZ(-Math.PI / 2);
  const m = new THREE.Mesh(geo, vaporMat(0)); m.position.set(3.7, 0.44, s * 1.0); m.rotation.y = s * -0.2; m.rotation.x = 0; m.userData.fx = true; m.renderOrder = 4;
  jet.add(m); vapor.lex.push(m);
}
for (let k = 0; k < 5; k++) {
  const geo = new THREE.PlaneGeometry(7, 13, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(-1.6, 0, 0);
  const m = new THREE.Mesh(geo, vaporMat(1 - k * 0.17)); m.position.y = 0.2 + k * 0.14; m.userData.fx = true; m.renderOrder = 4;
  jet.add(m); vapor.sheet.push(m);
}
// wingtip vortex ribbons (world space)
class Ribbon {
  constructor(n = 60, width = 0.5) {
    this.n = n; this.w = width; this.pts = []; this.life = 0.6;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 2 * 3); this.al = new Float32Array(n * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aA', new THREE.BufferAttribute(this.al, 1));
    const idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      vertexShader: 'attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0), vA); }',
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.mesh.frustumCulled = false; this.mesh.userData.fx = true;
    scene.add(this.mesh);
  }
  reset() { this.pts.length = 0; }
  push(p, a, t) { this.pts.unshift({ p: p.clone(), a, t }); if (this.pts.length > this.n) this.pts.pop(); }
  update(cam, now) {
    const P = this.pts, tmp = new THREE.Vector3(), side = new THREE.Vector3(), dir = new THREE.Vector3();
    for (let i = 0; i < this.n; i++) {
      const k = Math.min(i, P.length - 1);
      if (k < 0) { this.al[i * 2] = this.al[i * 2 + 1] = 0; continue; }
      const q = P[k];
      const nb = P[Math.min(k + 1, P.length - 1)], pb = P[Math.max(k - 1, 0)];
      dir.subVectors(pb.p, nb.p); if (dir.lengthSq() < 1e-6) dir.set(1, 0, 0);
      tmp.subVectors(cam, q.p);
      side.crossVectors(dir, tmp).normalize();
      const age = (now - q.t) / this.life;
      const w = this.w * (1 + age * 4);
      const near = smooth(6, 40, tmp.length());
      const alpha = i < P.length ? q.a * Math.pow(clamp(1 - age), 1.5) * Math.min(1, i / 3) * near : 0;
      this.pos.set([q.p.x + side.x * w, q.p.y + side.y * w, q.p.z + side.z * w, q.p.x - side.x * w, q.p.y - side.y * w, q.p.z - side.z * w], i * 6);
      this.al[i * 2] = this.al[i * 2 + 1] = alpha * 0.55;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true; this.mesh.geometry.attributes.aA.needsUpdate = true;
  }
}
const ribbons = [new Ribbon(60, 0.11), new Ribbon(60, 0.11), new Ribbon(40, 0.22), new Ribbon(40, 0.22)];
const flapTipL = new THREE.Object3D(); flapTipL.position.set(xTE(4.08), 0.05, 4.08); wingRefs.L.w.add(flapTipL);
const flapTipR = new THREE.Object3D(); flapTipR.position.set(xTE(4.08), 0.05, 4.08); wingRefs.R.w.add(flapTipR);
const ribbonSrc = [wingRefs.L.tip, wingRefs.R.tip, flapTipL, flapTipR];
