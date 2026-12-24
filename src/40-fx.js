// =============================================================== PARTICLES: one sorted, premultiplied billboard batch for smoke, fire, dust, spray
const noiseTex = (() => {
  const N = 128, d = new Uint8Array(N * N * 4), r = seeded(3), G = {}; const lat = (p, x, y, c) => { const k = p + ',' + ((x % p + p) % p) + ',' + ((y % p + p) % p) + ',' + c; return G[k] ??= r(); };
  const vn = (p, u, v, c) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return lerp(lerp(lat(p, i, j, c), lat(p, i + 1, j, c), a), lerp(lat(p, i, j + 1, c), lat(p, i + 1, j + 1, c), a), b); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) { const u = i / N, v = j / N; d[(j * N + i) * 4 + c] = 255 * clamp(vn(4, u, v, c) * 0.5 + vn(9, u, v, c) * 0.28 + vn(19, u, v, c) * 0.15 + vn(41, u, v, c) * 0.09); d[(j * N + i) * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
})();
const PT = (() => {
  const N = 2600, F = 20, d = new Float32Array(N * F); let n = 0; // x y z  vx vy vz  life max  s0 s1  r g b a  heat add drag grav  seed rot
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; };
  const aP = at('aP', 4), aC = at('aC', 4), aM = at('aM', 4);
  const m = new THREE.ShaderMaterial({ uniforms: { ...ATMO, tN: { value: noiseTex } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
    vertexShader: `attribute vec4 aP, aC, aM; varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; void main(){ vQ = position.xy; vC = aC; vM = aM; float a = aM.z; vec2 r = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y);
      vec4 mv = viewMatrix*vec4(aP.xyz, 1.0); mv.xy += r*aP.w; vC.a *= smoothstep(1.0, 6.0 + aP.w*0.8, -mv.z); vW = aP.xyz; vR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vQ = position.xy; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec2 vQ; varying vec4 vC, vM; varying vec3 vW, vR, vU; uniform sampler2D tN; ${GLSL_ATMO}
      void main(){ float r = length(vQ); if (r > 1.0) discard; vec2 nuv = vQ*0.32 + vM.w*vec2(7.13, 3.7) + vec2(0.0, vM.y*0.12); float a0 = texture2D(tN, nuv).r, a1 = texture2D(tN, nuv*2.3 + 0.3).g; float d = clamp((a0*0.6 + a1*0.4 - 0.5)*2.3 + 0.5, 0.0, 1.0);
        float s = smoothstep(1.0, 0.45, r + (0.5 - d)*0.75); float dens = clamp(s*(0.45 + 1.1*d), 0.0, 1.0);
        float a = vM.z; vec2 q = vec2(cos(a)*vQ.x - sin(a)*vQ.y, sin(a)*vQ.x + cos(a)*vQ.y); vec3 vf = normalize(cross(vR, vU)); vec3 n = normalize(vR*q.x + vU*q.y + vf*(0.7 - 0.5*r) + vec3(d - 0.45)*0.8);
        float w = 0.5 + 0.5*dot(n, uSunDir); vec3 c = vC.rgb*(uSunCol*(0.12 + 0.62*w*w) + uAmb*0.75 + uBounce*0.7)*(0.35 + 1.1*d);
        float heat = vM.x; float h = heat*(0.12 + 1.35*d*d)*smoothstep(1.05, 0.2, r); vec3 fire = vec3(1.0, 0.0, 0.0)*0.0 + vec3(6.5, 1.5, 0.18)*pow(h, 1.5) + vec3(4.0, 3.6, 1.6)*min(pow(h, 4.0), 4.0);
        float al = dens*vC.a; c = applyFog(c, vW); gl_FragColor = vec4(c*al + fire*al*(0.6 + 0.4*heat), al*(1.0 - 0.75*clamp(heat, 0.0, 1.0))); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 6; scene.add(mesh);
  const key = new Float32Array(N), ord = new Uint16Array(N);
  return {
    get n() { return n; },
    add(x, y, z, vx, vy, vz, life, s0, s1, r, gg, b, a, heat = 0, drag = 1, grav = 0, age = 0) { if (n >= N) { const k = (Math.random() * N) | 0; n--; d.copyWithin(k * F, n * F, n * F + F); } const o = n++ * F; d.set([x, y, z, vx, vy, vz, age, life, s0, s1, r, gg, b, a, heat, 0, drag, grav, Math.random(), Math.random() * 6.28], o); },
    step(dt) { for (let i = 0; i < n; i++) { const o = i * F; d[o + 6] += dt; if (d[o + 6] >= d[o + 7]) { n--; if (i < n) d.copyWithin(o, n * F, n * F + F); i--; continue; } const k = Math.exp(-d[o + 16] * dt); d[o + 3] *= k; d[o + 4] = d[o + 4] * k + d[o + 17] * dt; d[o + 5] *= k; d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt; } },
    draw(cam) {
      cam.getWorldDirection(_tip); const cx = cam.position.x, cy = cam.position.y, cz = cam.position.z;
      for (let i = 0; i < n; i++) { const o = i * F; key[i] = (d[o] - cx) * _tip.x + (d[o + 1] - cy) * _tip.y + (d[o + 2] - cz) * _tip.z; ord[i] = i; }
      const s = ord.subarray(0, n).sort((a, b) => key[b] - key[a]); let c = 0;
      for (let i = 0; i < n; i++) { const o = s[i] * F; if (key[s[i]] < -30) continue; const t = d[o + 6] / d[o + 7], e = 1 - (1 - t) * (1 - t), sz = lerp(d[o + 8], d[o + 9], e), al = d[o + 13] * Math.min(1, t * 14) * (1 - t) ** 1.3;
        aP.array.set([d[o], d[o + 1], d[o + 2], sz], c * 4); aC.array.set([d[o + 10], d[o + 11], d[o + 12], al], c * 4); aM.array.set([d[o + 14] * Math.max(0, 1 - t * (d[o + 14] > 0.9 ? 1.45 : 4.5)), d[o + 6], d[o + 19] + d[o + 6] * (d[o + 18] - 0.5) * 0.9, d[o + 18]], c * 4); c++; }
      g.instanceCount = c; for (const a of [aP, aC, aM]) { a.clearUpdateRanges(); a.addUpdateRange(0, c * 4); a.needsUpdate = true; } mesh.visible = c > 0;
    },
    clear() { n = 0; },
  };
})();

// =============================================================== STREAKS: tracers and sparks
const TR = (() => {
  const N = 900, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const aA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), aB = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3), aC = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); g.setAttribute('aA', aA); g.setAttribute('aB', aB); g.setAttribute('aC', aC);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {},
    vertexShader: `attribute vec4 aA; attribute vec3 aB, aC; varying vec3 vC; varying vec2 vQ; void main(){ vec4 a = viewMatrix*vec4(aA.xyz,1.0), b = viewMatrix*vec4(aB,1.0); vec4 p = mix(a, b, position.x); vec2 d = normalize((b.xy/max(-b.z,1.0) - a.xy/max(-a.z,1.0)) + vec2(1e-5)); float w = aA.w + 0.0011*max(-p.z, 0.0); p.xy += vec2(-d.y, d.x)*position.y*w; vC = aC*min(1.0, aA.w*3.0/w + 0.25); vQ = position.xy; gl_Position = projectionMatrix*p; }`,
    fragmentShader: 'varying vec3 vC; varying vec2 vQ; void main(){ float e = 1.0 - abs(vQ.y); float t = smoothstep(0.0, 0.15, vQ.x)*(1.0 - 0.0*vQ.x); gl_FragColor = vec4(vC*(e*e + 2.0*pow(e, 8.0))*t*vQ.x, 1.0); }' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 7; scene.add(mesh); let c = 0; const sparks = [];
  return { begin() { c = 0; }, line(ax, ay, az, bx, by, bz, w, r, gg, b) { if (c >= N) return; aA.array.set([ax, ay, az, w], c * 4); aB.array.set([bx, by, bz], c * 3); aC.array.set([r, gg, b], c * 3); c++; },
    spark(p, v, life, w = 0.12, col = [9, 4.2, 1.2]) { if (sparks.length < 360) sparks.push({ x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, t: 0, life, w, col }); },
    step(dt) { for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; if (s.t > s.life) { sparks[i] = sparks[sparks.length - 1]; sparks.pop(); continue; } s.vy -= 14 * dt; const k = Math.exp(-0.7 * dt); s.vx *= k; s.vy *= k; s.vz *= k; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; } },
    end() { for (const s of sparks) { const f = 1 - s.t / s.life; this.line(s.x - s.vx * 0.035, s.y - s.vy * 0.035, s.z - s.vz * 0.035, s.x, s.y, s.z, s.w, s.col[0] * f, s.col[1] * f * f, s.col[2] * f * f); } g.instanceCount = c; mesh.visible = c > 0; aA.needsUpdate = aB.needsUpdate = aC.needsUpdate = true; },
    clear() { sparks.length = 0; } };
})();

// =============================================================== GLOWS: round burning lights (flares and the embers they shed)
const GLOW = (() => {
  const N = 420, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const aA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), aB = new THREE.InstancedBufferAttribute(new Float32Array(N), 1); aA.setUsage(THREE.DynamicDrawUsage); aB.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aA', aA); g.setAttribute('aB', aB);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec4 aA; attribute float aB; varying vec2 vQ; varying float vB; void main(){ vec4 p = viewMatrix*vec4(aA.xyz, 1.0); vB = aB*smoothstep(2.0, 11.0, -p.z); p.xy += position.xy*(aA.w + 0.004*max(-p.z, 0.0)); vQ = position.xy; gl_Position = projectionMatrix*p; }',
    fragmentShader: 'varying vec2 vQ; varying float vB; void main(){ float r = length(vQ); if (r > 1.0) discard; float e = 1.0 - r, k = smoothstep(0.24, 0.08, r), s = max(0.0, 1.0 - abs(vQ.y)*16.0)*e*e + max(0.0, 1.0 - abs(vQ.x)*16.0)*e*e*0.6; gl_FragColor = vec4((vec3(16.0, 13.0, 8.5)*k + vec3(5.0, 2.3, 0.7)*pow(e, 4.0) + vec3(3.0, 1.7, 0.8)*s)*vB, 1.0); }' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 8; scene.add(mesh); let c = 0;
  return { begin() { c = 0; }, add(p, size, k) { if (c >= N) return; aA.array.set([p.x, p.y, p.z, size], c * 4); aB.array[c++] = k; }, end() { g.instanceCount = c; mesh.visible = c > 0; aA.needsUpdate = aB.needsUpdate = true; } };
})();

// =============================================================== SMOKE TRAILS
class Trail {
  constructor(n = 110) {
    this.n = n; const g = new THREE.BufferGeometry(); this.pos = new Float32Array(n * 6); this.a = new Float32Array(n * 4); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('aA', new THREE.BufferAttribute(this.a, 2));
    const ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix);
    this.m = new THREE.ShaderMaterial({ uniforms: { ...ATMO, tN: { value: noiseTex }, uC: { value: V3(1, 1, 1) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'attribute vec2 aA; varying vec2 vA; varying vec3 vW; varying float vS; void main(){ vA = aA; vS = float(gl_VertexID % 2)*2.0 - 1.0; vW = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vA; varying vec3 vW; varying float vS; uniform vec3 uC; uniform sampler2D tN; ${GLSL_ATMO} void main(){ float n = texture2D(tN, vec2(vA.y*0.018, vS*0.22)).r*0.6 + texture2D(tN, vec2(vA.y*0.05, vS*0.4 + 0.5)).g*0.4; float e = smoothstep(1.0, 0.2, abs(vS) + (n - 0.45)*0.9); vec3 c = uC*(uSunCol*(0.28 + 0.12*vS) + uAmb*0.8)*(0.7 + 0.5*n); gl_FragColor = vec4(applyFog(c, vW), e*vA.x*(0.5 + 0.8*n)); }` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.visible = false; scene.add(this.mesh); this.P = []; this.busy = false; this.live = false;
  }
  start(o = {}) { this.P.length = 0; this.busy = this.live = true; this.w0 = o.w0 ?? 0.7; this.w1 = o.w1 ?? 4.5; this.life = o.life ?? 3.2; this.al = o.a ?? 0.8; this.len = 0; this.tl = -1; this.m.uniforms.uC.value.set(...(o.c || [0.92, 0.9, 0.88])); return this; }
  push(p, t) { if (t - this.tl < this.life / this.n * 1.05) return; this.tl = t; const l = this.P[0]; if (l) this.len += l.p.distanceTo(p); this.P.unshift({ p: p.clone(), t, l: this.len, j: V3(rnd(-1, 1), rnd(0, 1.2), rnd(-1, 1)) }); if (this.P.length > this.n) this.P.pop(); }
  stop() { this.live = false; }
  update(cam, t, head) {
    const P = this.P; while (P.length && t - P[P.length - 1].t > this.life) P.pop();
    if (!P.length) { if (!this.live) { this.busy = false; } this.mesh.visible = false; return; }
    this.mesh.visible = true; const a = _tip, d = _up, s = Trail.s; let k = 0;
    for (; k < P.length; k++) { const q = P[k], n0 = P[Math.max(0, k - 1)].p, n1 = P[Math.min(P.length - 1, k + 1)].p, age = clamp((t - q.t) / this.life); d.subVectors(n0, n1); if (d.lengthSq() < 1e-6) d.set(1, 0, 0); a.subVectors(cam, q.p); s.crossVectors(d, a).normalize(); const w = lerp(this.w0, this.w1, Math.sqrt(age)), dr = age * 1.6;
      const x = q.p.x + q.j.x * dr, y = q.p.y + q.j.y * dr, z = q.p.z + q.j.z * dr, o = k * 6; this.pos[o] = x - s.x * w; this.pos[o + 1] = y - s.y * w; this.pos[o + 2] = z - s.z * w; this.pos[o + 3] = x + s.x * w; this.pos[o + 4] = y + s.y * w; this.pos[o + 5] = z + s.z * w;
      const al = this.al * (1 - age) ** 1.4 * smooth(3, 22, a.length()); this.a[k * 4] = this.a[k * 4 + 2] = al; this.a[k * 4 + 1] = this.a[k * 4 + 3] = q.l; }
    const g = this.mesh.geometry; g.setDrawRange(0, Math.max(0, (k - 1) * 6)); g.attributes.position.needsUpdate = g.attributes.aA.needsUpdate = true;
  }
}
Trail.s = V3();
const trails = [...Array(26)].map(() => new Trail());
const getTrail = (o) => { let t = trails.find((q) => !q.busy); if (!t) t = trails.reduce((a, b) => ((a.P[0]?.t ?? 0) < (b.P[0]?.t ?? 0) ? a : b)); return t.start(o); };

// =============================================================== EXPLOSIONS
const FL = [{ t: 9, k: 0, c: V3() }, { t: 9, k: 0, c: V3() }];
function flash(p, size, c = [30, 15, 6]) { const f = FL[0].t > FL[1].t ? 0 : 1; FL[f].t = 0; FL[f].k = 1; FL[f].c.set(...c); ATMO.uFlashP.value[f].set(p.x, p.y + size * 0.3, p.z, size * 2.2); }
const ringG = new THREE.RingGeometry(0.8, 1, 64), rings = [...Array(5)].map(() => { const m = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.15, 1), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.visible = false; m.userData.t = 9; m.renderOrder = 6; scene.add(m); return m; });
function explode(p, S = 1, o = {}) { // S = 1 about a 12 m fireball
  const g = o.ground, vx = o.v?.x ?? 0, vy = o.v?.y ?? 0, vz = o.v?.z ?? 0; flash(p, Math.min(46, 18 + 9 * S), [15, 7.5, 3]);
  const nF = Math.round(clamp(10 + 9 * S, 10, 46)), nS = Math.round(clamp(8 + 9 * S, 8, 44));
  for (let i = 0; i < nF; i++) { const a = rnd(6.283), e = g ? rnd(0.05, 1) : rnd(-1, 1), c = Math.sqrt(1 - e * e), v = rnd(6, 24) * Math.sqrt(S); PT.add(p.x, p.y + (g ? S * 2 : 0), p.z, Math.cos(a) * c * v + vx * 0.4, e * v + vy * 0.3, Math.sin(a) * c * v + vz * 0.4, rnd(0.9, 2.1) * (0.8 + 0.25 * S), rnd(2.5, 4.5) * S, rnd(7, 13) * S, 0.05, 0.043, 0.038, 1, rnd(1.1, 1.7), 2.2, 9); }
  for (let i = 0; i < nS * 1.5; i++) { const a = rnd(6.283), v = rnd(4, 17) * Math.sqrt(S), k = rnd(0.02, 0.07); PT.add(p.x + rnd(-2, 2) * S, p.y + rnd(0, 3) * S, p.z + rnd(-2, 2) * S, Math.cos(a) * v + vx * 0.25, rnd(3, g ? 22 : 8) * Math.sqrt(S) + vy * 0.2, Math.sin(a) * v + vz * 0.25, rnd(2.5, 5.5) * (0.8 + 0.3 * S), rnd(3, 5) * S, rnd(11, 19) * S, k, k * 0.92, k * 0.86, 0.9, rnd(0, 0.5), 0.9, 2.2); }
  if (g) for (let i = 0; i < 10 + 3 * S; i++) { const a = rnd(6.283), v = rnd(30, 62) * Math.sqrt(S); PT.add(p.x, p.y + 1, p.z, Math.cos(a) * v, rnd(1, 5), Math.sin(a) * v, rnd(1.6, 3.2), 1.6 * S, rnd(5, 8) * S, 0.42, 0.27, 0.18, 0.34, 0, 1.7, 0); }
  const q = V3(); for (let i = 0; i < clamp(14 * S, 10, 60); i++) { q.set(rnd(-1, 1), g ? rnd(0.1, 1.3) : rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(rnd(25, 85) * Math.sqrt(S)); q.x += vx * 0.5; q.y += vy * 0.4; q.z += vz * 0.5; TR.spark(p, q, rnd(0.5, 1.7), 0.10 + 0.06 * S); }
  const r = g && rings.find((k) => k.userData.t > 1); if (r) { r.position.copy(p); r.position.y += g ? 1.5 : 0; r.userData.t = 0; r.userData.s = S; r.userData.g = g; r.visible = true; }
}
// a round striking the ground: dust thrown along the slope normal, chips of rock, the odd ricochet, and smoke that hangs for a while
const _in = V3(), _iv = V3();
function bulletHit(a, b) { // a, b: the bullet's last two positions, either side of the surface
  let lo = 0, hi = 1; for (let i = 0; i < 5; i++) { const m = (lo + hi) / 2; if (lerp(a.y, b.y, m) < groundH(lerp(a.x, b.x, m), lerp(a.z, b.z, m))) hi = m; else lo = m; }
  const x = lerp(a.x, b.x, lo), z = lerp(a.z, b.z, lo), y = Math.max(lerp(a.y, b.y, lo), groundH(x, z)), d = camera.position.distanceTo(_iv.set(x, y, z)); if (d > 1900) return;
  const S = clamp(d / 210, 0.8, 3.2), few = PHONE ? 0.55 : 1; // far hits are drawn larger so that they still read
  if (sampleH(x, z) < 0.05) { for (let i = 0; i < 3; i++) PT.add(x, 0.4, z, rnd(-2, 2), rnd(12, 26), rnd(-2, 2), rnd(0.6, 1.2), 0.5 * S, rnd(1.6, 3.2) * S, 0.78, 0.79, 0.78, 0.75, 0, 1.4, -14); return; }
  const n = normalAt(x, z, _in), c = rnd(0.8, 1.15), px = x + n.x * 0.6, py = y + n.y * 0.6, pz = z + n.z * 0.6;
  for (let i = 0; i < 2; i++) { const v = rnd(12, 34); PT.add(px, py, pz, n.x * v + rnd(-4, 4), n.y * v + rnd(0, 6), n.z * v + rnd(-4, 4), rnd(0.5, 1.0), 0.6 * S, rnd(2.4, 4.4) * S, 0.6 * c, 0.42 * c, 0.3 * c, 0.95, 0, 2.0, -5); }
  if (Math.random() < 0.5 * few) PT.add(px, py, pz, n.x * 5 + rnd(-1, 2), n.y * 5 + rnd(1, 3), n.z * 5 + rnd(-1, 1), rnd(1.8, 3.4), 1.2 * S, rnd(5, 8.5) * S, 0.5 * c, 0.38 * c, 0.3 * c, 0.6, 0, 1.3, 0.8);
  for (let i = 0; i < 4 * few; i++) { const v = rnd(12, 34), k = rnd(0.07, 0.2); PT.add(px, py, pz, n.x * v + rnd(-13, 13), n.y * v + rnd(2, 15), n.z * v + rnd(-13, 13), rnd(0.7, 1.4), rnd(0.22, 0.5) * S, 0.2 * S, k, k * 0.62, k * 0.45, 1, 0, 0.3, -24); }
  if (Math.random() < 0.55) for (let i = 0; i < 2; i++) TR.spark(_iv.set(px, py, pz), { x: n.x * 24 + rnd(-24, 24), y: n.y * 24 + rnd(0, 26), z: n.z * 24 + rnd(-24, 24) }, rnd(0.15, 0.45), 0.07);
}
const fires = []; // burning wrecks: emit smoke for a while
const burn = (p, S, life) => { if (fires.length > 14) fires.shift(); fires.push({ p: p.clone(), S, t: 0, life, e: 0 }); };
function stepFx(dt, time) {
  PT.step(dt); TR.step(dt);
  FL.forEach((f, i) => { f.t += dt; ATMO.uFlashC.value[i].copy(f.c).multiplyScalar(f.k * Math.exp(-f.t * 7) * (f.t < 1.2 ? 1 : 0)); });
  for (const r of rings) if (r.visible) { const u = (r.userData.t += dt) / 0.55; if (u > 1) { r.visible = false; continue; } r.scale.setScalar(r.userData.s * (6 + 95 * Math.sqrt(u))); r.material.opacity = 0.30 * (1 - u) ** 2; if (r.userData.g) r.rotation.set(-Math.PI / 2, 0, 0); else r.quaternion.copy(camera.quaternion); }
  for (let i = fires.length - 1; i >= 0; i--) { const f = fires[i]; f.t += dt; f.e -= dt; if (f.t > f.life) { fires.splice(i, 1); continue; } if (f.e < 0 && camera.position.distanceToSquared(f.p) < 3.6e7) { f.e = 0.11; const S = f.S * (1 - 0.6 * f.t / f.life); PT.add(f.p.x + rnd(-1, 1) * S, f.p.y + 1, f.p.z + rnd(-1, 1) * S, rnd(-1, 3), rnd(7, 12), rnd(-1, 2), rnd(3.5, 6), 1.6 * S, rnd(7, 11) * S, 0.07, 0.065, 0.06, 0.7, 0.25, 0.25, 0.4); PT.add(f.p.x + rnd(-1, 1) * S, f.p.y + 0.6, f.p.z + rnd(-1, 1) * S, 0, rnd(4, 8), 0, rnd(0.4, 0.9), 1.8 * S, 0.8 * S, 0.1, 0.08, 0.07, 0.9, 1.1, 0.5, 0); } }
}
// speed cue: dust motes streaming past the canopy
const MOTE = (() => {
  const N = 260, p = [...Array(N)].map(() => V3(rnd(-60, 60), rnd(-40, 40), rnd(-60, 60)));
  return (cam, vel, dt) => { const v = vel.length(); if (v < 60) return; const k = 0.010; for (const q of p) { for (const a of ['x', 'y', 'z']) { const R = a === 'y' ? 40 : 60, d = q[a] - cam.position[a]; if (d > R) q[a] -= 2 * R; else if (d < -R) q[a] += 2 * R; if (Math.abs(q[a] - cam.position[a]) > R * 3) q[a] = cam.position[a] + rnd(-R, R); }
    const b = 0.10 * smooth(150, 380, v) * smooth(3, 12, q.distanceTo(cam.position)); if (b > 0.004) TR.line(q.x, q.y, q.z, q.x + vel.x * k, q.y + vel.y * k, q.z + vel.z * k, 0.012, b, b * 0.95, b * 0.85); } };
})();
