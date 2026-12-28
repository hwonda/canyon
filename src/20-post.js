// =============================================================== POST: MSAA scene -> dual-filter bloom + sun shafts -> one grading pass
const POST = { w: 0, h: 0, scale: 1, mips: [], blur: 0, dmg: 0, gloc: 0, fade: 0, haze: new THREE.Vector4(0, 0, 0, 0), slow: 0, sat: 1 };
const DOWN = fsMat({ t: { value: null }, px: { value: new THREE.Vector2() }, uFirst: { value: 0 } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float uFirst;
  vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; if (uFirst > 0.5) { c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); c *= 0.05 + smoothstep(1.1, 2.6, l); } return c; }
  void main(){ gl_FragColor = vec4(s(vec2(0.0))*0.25 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*0.125 + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,2)) + s(vec2(0,-2)))*0.0625, 1.0); }`);
const UP = fsMat({ t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k;
  void main(){ vec3 c = texture2D(t, vUv).rgb*4.0; c += (texture2D(t, vUv+vec2(px.x,0)).rgb + texture2D(t, vUv-vec2(px.x,0)).rgb + texture2D(t, vUv+vec2(0,px.y)).rgb + texture2D(t, vUv-vec2(0,px.y)).rgb)*2.0;
  c += texture2D(t, vUv+px).rgb + texture2D(t, vUv-px).rgb + texture2D(t, vUv+vec2(px.x,-px.y)).rgb + texture2D(t, vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/16.0*k, 1.0); }`, { blending: THREE.AdditiveBlending, transparent: true });
const RAYS = fsMat({ t: { value: null }, uSun: { value: new THREE.Vector3() } }, `varying vec2 vUv; uniform sampler2D t; uniform vec3 uSun; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2)))*43758.5); }
  void main(){ vec2 d = (uSun.xy - vUv)*0.9/36.0; vec2 p = vUv + d*h(gl_FragCoord.xy); vec3 a = vec3(0.0); float w = 1.0; for (int i = 0; i < 36; i++) { vec2 q = clamp(p, 0.001, 0.999); vec3 c = min(texture2D(t, q).rgb, vec3(6.0)); a += c*smoothstep(0.55, 2.0, max(c.r, c.g))*w*smoothstep(0.55, 0.0, length((q - uSun.xy)*vec2(1.6, 1.0))); w *= 0.955; p += d; } gl_FragColor = vec4(a/36.0*uSun.z, 1.0); }`);
const FINAL = fsMat({ t: { value: null }, tB: { value: null }, tR: { value: null }, uExp: { value: 1 }, uBlur: { value: 0 }, uVP: { value: new THREE.Vector2(0.5, 0.5) }, uDmg: { value: 0 }, uG: { value: 0 }, uFade: { value: 0 }, uHz: { value: POST.haze }, uTime: ATMO.uTime, uAsp: { value: 1 }, uWarm: { value: 0 }, uSat: { value: 1 }, uSunS: { value: new THREE.Vector3() } }, `varying vec2 vUv;
  uniform sampler2D t, tB, tR; uniform float uExp, uBlur, uDmg, uG, uFade, uTime, uAsp, uWarm, uSat; uniform vec2 uVP; uniform vec4 uHz; uniform vec3 uSunS;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  vec3 tone(vec3 x){ // Hable-style shoulder on a per-channel filmic curve, with a little channel crosstalk so bright fire goes white
    float m = max(x.r, max(x.g, x.b)); x = mix(x, vec3(m), smoothstep(1.2, 9.0, m)*0.55);
    x *= 0.92; return clamp((x*(2.51*x + 0.03))/(x*(2.43*x + 0.59) + 0.14), 0.0, 1.0); }
  void main(){
    vec2 uv = vUv; 
    if (uHz.w > 0.0) { vec2 d = (uv - uHz.xy)*vec2(uAsp, 1.0); float k = smoothstep(uHz.z, uHz.z*0.15, length(d))*uHz.w; vec2 q = vUv*vec2(uAsp, 1.0)*95.0; uv += (vec2(n2(q + vec2(0.0, uTime*9.0)), n2(q + vec2(7.0, -uTime*8.0))) - 0.5)*0.007*k; }
    vec2 dir = uv - uVP; float r = length(dir*vec2(uAsp, 1.0)); float amt = uBlur*smoothstep(0.22, 0.95, r); vec3 c;
    if (amt > 0.0005) { float j = h(gl_FragCoord.xy + fract(uTime)*61.0); c = vec3(0.0); for (int i = 0; i < 9; i++) { float f = (float(i) + j)/9.0; c += min(texture2D(t, uv - dir*amt*f).rgb, vec3(30.0)); } c /= 9.0; }
    else c = texture2D(t, uv).rgb;
    float ca = amt > 0.0005 ? 0.0 : 0.0012*smoothstep(0.35, 1.0, r) + uDmg*0.004; if (ca > 0.0) { c.r = mix(c.r, texture2D(t, uv - dir*ca*2.0).r, 0.7); c.b = mix(c.b, texture2D(t, uv + dir*ca*2.0).b, 0.7); }
    c += texture2D(tB, uv).rgb*0.055 + texture2D(tR, uv).rgb*vec3(0.17, 0.145, 0.125);
    if (uSunS.z > 0.0) { vec2 s = uSunS.xy - 0.5, p = vUv - 0.5; vec3 fl = vec3(0.0); // lens ghosts
      for (int i = 0; i < 4; i++) { float f = -0.35 - float(i)*0.38; float d = length((p - s*f)*vec2(uAsp, 1.0)); float R = 0.035 + 0.035*float(i); fl += smoothstep(R, R*0.82, d)*mix(vec3(0.5,0.8,0.6), vec3(0.9,0.5,0.35), float(i)/3.0)*0.012; } c += fl*uSunS.z; }
    c *= uExp; c = tone(c);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 1.10*uSat); c = mix(c, c*c*(3.0-2.0*c), 0.28);
    c *= mix(vec3(0.985, 1.0, 1.03), vec3(1.03, 1.0, 0.955), smoothstep(0.1, 0.75, l)); c = mix(c, c*vec3(1.05, 0.99, 0.93), uWarm*0.5);
    float vg = smoothstep(1.25, 0.35, r); c *= mix(0.74, 1.0, vg);
    c *= 1.0 - uG*smoothstep(0.75 - 0.5*uG, 1.05 - 0.35*uG, r)*0.95; c = mix(c, vec3(dot(c, vec3(0.333))), uG*0.6);
    c = mix(c, vec3(0.55, 0.03, 0.01), uDmg*smoothstep(0.35, 1.05, r)*0.75);
    c = pow(max(c, 0.0), vec3(1.0/2.2)); c += (h(gl_FragCoord.xy + fract(uTime*7.13)*100.0) - 0.5)*0.022; c *= 1.0 - uFade;
    gl_FragColor = vec4(c, 1.0); }`);
let sceneRT = null;
const VIEW = { w: innerWidth, h: innerHeight }; // the part of the page the picture fills (all of it, except above the upright control deck)
function sizePost(force) {
  VIEW.w = canvas.clientWidth || innerWidth; VIEW.h = canvas.clientHeight || innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, QUAL.dpr), w = Math.max(PHONE ? 240 : 320, Math.round(VIEW.w * dpr * POST.scale)), h = Math.max(180, Math.round(VIEW.h * dpr * POST.scale));
  if (!force && w === POST.w && h === POST.h) return; POST.w = w; POST.h = h;
  renderer.setSize(w, h, false); camera.aspect = VIEW.w / VIEW.h; camera.updateProjectionMatrix();
  sceneRT?.dispose(); POST.mips.forEach((m) => m.dispose()); POST.rays?.dispose();
  sceneRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: QUAL.msaa, depthBuffer: true });
  POST.mips = []; let mw = w >> 1, mh = h >> 1; for (let i = 0; i < (QUAL.mips || 6) && mh > 8; i++) { POST.mips.push(new THREE.WebGLRenderTarget(mw, mh, { type: THREE.HalfFloatType, depthBuffer: false })); mw >>= 1; mh >>= 1; }
  POST.rays = new THREE.WebGLRenderTarget(w >> 2, h >> 2, { type: THREE.HalfFloatType, depthBuffer: false });
}
const _sv = V3(), _cf = V3();
function renderPost() {
  const M = POST.mips; let src = sceneRT;
  M.forEach((m, i) => { DOWN.uniforms.t.value = src.texture; DOWN.uniforms.px.value.set(1 / src.width, 1 / src.height); DOWN.uniforms.uFirst.value = i ? 0 : 1; blit(DOWN, m); src = m; });
  for (let i = M.length - 1; i > 0; i--) { UP.uniforms.t.value = M[i].texture; UP.uniforms.px.value.set(1 / M[i].width, 1 / M[i].height); UP.uniforms.k.value = 0.95; blit(UP, M[i - 1]); }
  camera.getWorldDirection(_cf); const facing = _cf.dot(SUN_DIR); let on = 0;
  if (facing > 0.1 && QUAL.rays !== false) { _sv.copy(camera.position).addScaledVector(SUN_DIR, 5000).project(camera); on = smooth(0.25, 0.8, facing) * (1 - smooth(1.1, 1.9, Math.max(Math.abs(_sv.x), Math.abs(_sv.y)))); }
  if (QUAL.rays === false) POST.blur = 0; RAYS.uniforms.t.value = sceneRT.texture; RAYS.uniforms.uSun.value.set(_sv.x * 0.5 + 0.5, _sv.y * 0.5 + 0.5, on * 2.2);
  if (on > 0.001) blit(RAYS, POST.rays); else { renderer.setRenderTarget(POST.rays); renderer.setClearColor(0, 1); renderer.clear(); }
  const vis = on > 0 && losClear(camera.position, _cf.copy(camera.position).addScaledVector(SUN_DIR, 1800)) ? 1 : 0; POST.sunVis = damp(POST.sunVis || 0, vis, 12, 0.016);
  const u = FINAL.uniforms; u.t.value = sceneRT.texture; u.tB.value = M[0].texture; u.tR.value = POST.rays.texture; u.uExp.value = WORLD.S.exp; u.uBlur.value = POST.blur; u.uDmg.value = POST.dmg; u.uG.value = POST.gloc; u.uFade.value = POST.fade; u.uAsp.value = camera.aspect; u.uWarm.value = WORLD.S.warm; u.uSat.value = POST.sat;
  u.uSunS.value.set(_sv.x * 0.5 + 0.5, _sv.y * 0.5 + 0.5, on * POST.sunVis);
  blit(FINAL, null);
}
// ---------------------------------------------------------------- the jet's own silhouette from the sun, for its shadow on rock and water
const jetShRT = new THREE.WebGLRenderTarget(256, 256, { depthBuffer: false }), jetShCam = new THREE.OrthographicCamera(-16, 16, 16, -16, 1, 200), jetShMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, side: THREE.DoubleSide });
jetShCam.layers.set(4); ATMO.uJetSh.value = jetShRT.texture;
const _sm = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.001, 0, 0, 0, 0, 1);
function renderJetShadow() {
  jetShCam.position.copy(jet.position).addScaledVector(SUN_DIR, 60); jetShCam.up.set(0, 1, 0); jetShCam.lookAt(jet.position); jetShCam.updateMatrixWorld();
  // z = distance beyond the jet along the ray (0..1 = 0..1000 m); in front of the jet stays unshadowed
  const v = jetShCam.matrixWorldInverse, o = new THREE.Matrix4().makeScale(1 / 16, 1 / 16, -1).multiply(v); const e = o.elements; e[14] -= 60;
  ATMO.uJetShM.value.copy(_sm).multiply(o);
  scene.overrideMaterial = jetShMat; const bg = scene.background, sa = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(jetShRT); renderer.setClearColor(0, 1); renderer.clear(); if (jet.visible) renderer.render(scene, jetShCam); scene.overrideMaterial = null; renderer.shadowMap.autoUpdate = sa;
}
const QUAL = { dpr: 1.25, msaa: 4 };
