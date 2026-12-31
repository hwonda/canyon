import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const $ = (id) => document.getElementById(id);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const DEG = Math.PI / 180, G0 = 9.81, M2FT = 3.28084, MS2KT = 1.94384;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const X1 = V3(1, 0, 0), Y1 = V3(0, 1, 0), Z1 = V3(0, 0, 1);
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const nextFrame = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
const QS = new URLSearchParams(location.search);
const PHONE = matchMedia('(pointer: coarse)').matches || QS.has('touch'); // smaller terrain map and render presets
const loadMsg = (t, p) => { if (!$('load-msg')) return; $('load-msg').textContent = _t(t); $('load-fill').style.transform = `scaleX(${p})`; };

// ---------------------------------------------------------------- saved options and records
const store = (() => {
  let d = {}; try { d = JSON.parse(localStorage.getItem('canyon2') || '{}'); } catch (e) { d = {}; }
  const o = Object.assign({ diff: 'normal', stage: '1', quality: 'auto', fps: 'auto', time: 'dusk', sens: 1, flip: false, vol: 0.5, music: 0.35, best: {} }, d);
  return { o, save() { try { localStorage.setItem('canyon2', JSON.stringify(o)); } catch (e) { /* storage may be blocked */ } } };
})();
const OPT = store.o;

// ---------------------------------------------------------------- renderer
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.NoToneMapping;           // the final pass does exposure, tone curve and sRGB
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = false;
const gl = renderer.getContext();
// phones: many GPUs (iPhone, Mali) cannot filter 32-bit float textures, so heights fall back to 16-bit and the route field is filtered in the shader
const FLIN = !!gl.getExtension('OES_texture_float_linear') && !QS.has('nolin'), FRT = !!gl.getExtension('EXT_color_buffer_float');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 1.2, 70000);

// ---------------------------------------------------------------- light rigs: the sky photograph fixes the sun height
const SKY = {
  day: { key: 'sky_day', u: 0.59509, elev: 47.86, az: 2.35, sun: [1.0, 0.93, 0.80], sunI: 2.75, amb: [0.40, 0.49, 0.64], ambI: 0.95, haze: [0.50, 0.57, 0.66], hazeSun: [0.88, 0.80, 0.66], fog: 0.000062, skyMul: 1.15, exp: 0.80, warm: 0.3, bounce: [0.36, 0.20, 0.12] },
  dusk: { key: 'sky_dusk', u: 0.59973, elev: 15, realElev: 7.69, az: 2.75, sun: [1.0, 0.64, 0.34], sunI: 3.1, amb: [0.34, 0.42, 0.56], ambI: 0.85, haze: [0.50, 0.47, 0.47], hazeSun: [0.98, 0.56, 0.37], fog: 0.000085, skyMul: 0.95, exp: 1.12, warm: 0.6, bounce: [0.34, 0.17, 0.09] },
};
const SUN_DIR = V3(0, 1, 0);
const sun = new THREE.DirectionalLight(0xffffff, 8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 10, far: 90 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xa9c3e3, 0x8a5a3c, 0.8); scene.add(hemi);
const SUNVIS = { value: 1 };
scene.fog = new THREE.FogExp2(0x9fb0c0, 0.00005);

// ---------------------------------------------------------------- shared GLSL
const ATMO = {
  uSunDir: { value: SUN_DIR }, uSunCol: { value: V3(1, 1, 1) }, uAmb: { value: V3(1, 1, 1) }, uBounce: { value: V3() },
  uHaze: { value: V3() }, uHazeSun: { value: V3() }, uFog: { value: 0.00006 }, uTime: { value: 0 },
  uFlashP: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uFlashC: { value: [V3(), V3()] },
  uJetSh: { value: null }, uJetShM: { value: new THREE.Matrix4() },
};
const GLSL_NOISE = `
${FLIN ? '#define texF(t, u) texture2D(t, u)' : `vec4 texF(highp sampler2D t, vec2 u){ vec2 s = vec2(textureSize(t, 0)), p = u*s - 0.5, f = fract(p); ivec2 i = ivec2(floor(p)), m = ivec2(s) - 1, z = ivec2(0);
  return mix(mix(texelFetch(t, clamp(i, z, m), 0), texelFetch(t, clamp(i + ivec2(1, 0), z, m), 0), f.x), mix(texelFetch(t, clamp(i + ivec2(0, 1), z, m), 0), texelFetch(t, clamp(i + ivec2(1, 1), z, m), 0), f.x), f.y); }`}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float gn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = h22(i)*2.0-1.0, b = h22(i+vec2(1,0))*2.0-1.0, c = h22(i+vec2(0,1))*2.0-1.0, d = h22(i+vec2(1,1))*2.0-1.0;
  return 1.35*mix(mix(dot(a,f), dot(b,f-vec2(1,0)), u.x), mix(dot(c,f-vec2(0,1)), dot(d,f-vec2(1,1)), u.x), u.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
const mat2 ROT = mat2(1.62, 1.18, -1.18, 1.62);
float fbm(vec2 p, int n){ float s = 0.0, a = 0.5; for (int i = 0; i < n; i++) { s += a*gn(p); p = ROT*p + vec2(17.3, -9.1); a *= 0.5; } return s; }
float ridged(vec2 p, int n){ float s = 0.0, a = 0.5; for (int i = 0; i < n; i++) { s += a*(1.0-abs(gn(p))); p = ROT*p + vec2(5.1, 3.7); a *= 0.5; } return s; }
`;
const GLSL_ATMO = `
uniform vec3 uSunDir, uSunCol, uAmb, uBounce, uHaze, uHazeSun; uniform float uFog, uTime;
uniform vec4 uFlashP[2]; uniform vec3 uFlashC[2];
vec3 hazeCol(vec3 vd){ float s = max(dot(vd, uSunDir), 0.0); return mix(uHaze, uHazeSun, 0.7*pow(s, 6.0)) ; }
vec3 applyFog(vec3 c, vec3 wp){
  vec3 V = wp - cameraPosition; float L = length(V); vec3 vd = V / max(L, 1e-3);
  float y = max(0.0, 0.5*(wp.y + cameraPosition.y));
  float f = 1.0 - exp(-L * uFog * (0.55 + 0.9*exp(-y/260.0)));
  return mix(c, hazeCol(vd), min(f, 0.97)); }
vec3 flashes(vec3 wp, vec3 n){ vec3 r = vec3(0.0); for (int i = 0; i < 2; i++) { vec3 d = uFlashP[i].xyz - wp; float l2 = dot(d, d); r += uFlashC[i] * (0.35 + 0.65*max(0.0, dot(n, d/sqrt(l2+1.0)))) / (1.0 + l2/(uFlashP[i].w*uFlashP[i].w)); } return r; }
vec3 lit(vec3 alb, vec3 n, float vis, float ao, vec3 wp){
  float nl = max(dot(n, uSunDir), 0.0);
  vec3 sky = uAmb * (0.55 + 0.45*n.y) * ao;
  vec3 bnc = uBounce * (0.65 - 0.35*n.y) * (0.35 + 0.65*ao);       // warm light thrown back by the opposite wall
  return alb * (uSunCol*nl*vis + sky + bnc + flashes(wp, n)); }
`;

// ---------------------------------------------------------------- images: separate files on a web server; the base64 bundle when the page is opened straight from disk
const IMG = {}, PICS = ['cliff', 'cliff_nor', 'face', 'face_nor', 'ground', 'ground_nor', 'sand'], DISK = location.protocol === 'file:'; let bundle = null;
const readBundle = () => (bundle ??= new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'assets/gfx.js'; s.onload = () => { res(window.__GFX); window.__GFX = null; }; s.onerror = () => rej(new Error(_t('assets/gfx.js 를 읽지 못했습니다'))); document.head.appendChild(s); }));
async function loadPic(k) {
  if (IMG[k]) return; const sky = k.startsWith('sky'), im = new Image(); let src = `assets/img/${PHONE && !sky ? 'small/' : ''}${k}.webp`; if (DISK) src = (await readBundle())[k];
  im.src = src; try { await im.decode(); } catch (e) { im.src = (await readBundle())[k]; await im.decode(); }
  const t = new THREE.Texture(im); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = k.endsWith('_nor') || sky ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (sky) { t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  t.needsUpdate = true; IMG[k] = t;
}
const loadImages = (time) => Promise.all([...PICS, SKY[time].key].map(loadPic)); // the other sky is fetched when it is asked for

// ---------------------------------------------------------------- full-screen helper
const fsTri = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); return g; })();
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsMesh = new THREE.Mesh(fsTri);
fsMesh.frustumCulled = false; fsScene.add(fsMesh);
const fsMat = (uniforms, frag, extra = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: frag, depthTest: false, depthWrite: false, ...extra });
function blit(mat, rt) { fsMesh.material = mat; renderer.setRenderTarget(rt); renderer.render(fsScene, fsCam); }
