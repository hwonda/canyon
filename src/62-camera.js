// =============================================================== CAMERAS
const CAM = { mode: 0, init: false, q: new THREE.Quaternion(), dist: 17, fov: 62, shot: null, shotT: 0, look: V3(), kick: V3() };
const CAMN = ['추적', '근접 추적', '조종석'];
const C1 = V3(), C2 = V3(), C3 = V3(), CQ = new THREE.Quaternion();
const lookQ = (f, up, q) => { M4.lookAt(C3.set(0, 0, 0), f, up); return q.setFromRotationMatrix(M4); };
function chaseCam(dt) {
  C1.copy(P.vel).normalize(); if (IN.mouse && P.kb <= 0) C1.lerp(P.aim, 0.38).normalize(); if (IN.back) C1.negate();
  const st = smooth(0.7, 0.97, Math.abs(P.fwd.y)); C2.copy(Y1).lerp(P.up, 0.26 + 0.74 * st).normalize(); lookQ(C1, C2, CQ);
  if (!CAM.init) { CAM.q.copy(CQ); CAM.dist = 25; CAM.init = true; } CAM.q.slerp(CQ, IN.back ? 1 : 1 - Math.exp(-7.5 * dt));
  const near = CAM.mode === 1; CAM.dist = damp(CAM.dist, (near ? 16.5 : 25) + P.ab * 6 - (IN.brake ? 4 : 0), 3.5, dt); C1.set(0, 0, -1).applyQuaternion(CAM.q); C2.set(0, 1, 0).applyQuaternion(CAM.q);
  camera.position.copy(P.pos).addScaledVector(C1, -CAM.dist).addScaledVector(C2, near ? 4.2 : 7.2); const h = groundH(camera.position.x, camera.position.z) + 2.6; if (camera.position.y < h) camera.position.y = h; camera.quaternion.copy(CAM.q);
  CAM.fov = damp(CAM.fov, 60 + smooth(200, 400, P.v) * 20, 4, dt);
}
function cockpitCam(dt) {
  C1.copy(EYE).applyQuaternion(P.quat).add(P.pos); camera.position.copy(C1); lookQ(C2.set(1, -0.035, 0), Y1, CQ); const l = C3.copy(P.aim).applyQuaternion(QA.copy(P.quat).invert());
  const yw = IN.mouse ? clamp(Math.atan2(l.z, l.x), -0.6, 0.6) * 0.45 : 0, pt = IN.mouse ? clamp(Math.atan2(l.y, l.x), -0.3, 0.6) * 0.4 : 0; CAM.hy = damp(CAM.hy || 0, yw, 5, dt); CAM.hp = damp(CAM.hp || 0, pt, 5, dt);
  camera.quaternion.copy(P.quat).multiply(_dq.setFromAxisAngle(Y1, -CAM.hy)).multiply(_dq.setFromAxisAngle(Z1, CAM.hp)).multiply(CQ); if (IN.back) camera.quaternion.copy(P.quat).multiply(_dq.setFromAxisAngle(Y1, 2.6)).multiply(CQ);
  CAM.fov = damp(CAM.fov, 70 + smooth(200, 400, P.v) * 10, 4, dt); CAM.init = false;
}
function deadCam(dt) { P.dead += dt; const a = P.dead * 0.25 + 1; C1.set(P.pos.x + Math.cos(a) * 95, 0, P.pos.z + Math.sin(a) * 95); C1.y = Math.max(P.pos.y + 34, groundH(C1.x, C1.z) + 12); camera.position.lerp(C1, 1 - Math.exp(-1.7 * dt)); const h = groundH(camera.position.x, camera.position.z) + 4; if (camera.position.y < h) camera.position.y = h; lookQ(C2.subVectors(P.pos, camera.position).normalize(), Y1, CQ); camera.quaternion.slerp(CQ, 1 - Math.exp(-5 * dt)); CAM.fov = damp(CAM.fov, 55, 3, dt); }
// film-style cuts for the title screen and the end of a mission
const SHOTS = ['flyby', 'wing', 'front', 'low', 'flyby', 'chase', 'over'];
function cinemaCam(dt, tgt = P) {
  CAM.shotT -= dt; const s = CAM.shot;
  if (!s || CAM.shotT <= 0 || (s.k === 'flyby' && s.p.distanceTo(tgt.pos) > 520 && s.t > 2.4)) { CAM.si = ((CAM.si ?? -1) + 1) % SHOTS.length; const k = GAME.mode === 'menu' ? MENU.shot() : SHOTS[CAM.si]; CAM.shot = { k, t: 0, p: V3(), o: rnd() < 0.5 ? 1 : -1 }; CAM.shotT = k === 'flyby' ? 9 : 6.5;
    if (k === 'flyby') { const q = pathAt(GAME.s + 640), sd = CAM.shot.o, L = Math.min(26, q.w * 0.5); const x = q.x - Math.sin(q.h) * sd * L, z = q.z + Math.cos(q.h) * sd * L; CAM.shot.p.set(x, Math.max(groundH(x, z) + 5, tgt.pos.y - 28), z); } }
  const c = CAM.shot; c.t += dt; const f = P.fwd; let fov = 45;
  if (c.k === 'flyby') { camera.position.copy(c.p); C1.copy(tgt.pos); const d = C1.distanceTo(c.p); fov = clamp(1700 / Math.max(d, 10), 16, 62); }
  else { const o = { wing: [3 - c.t * 0.8, 1.6, 17 * c.o], front: [27 - c.t, 0.5, 9 * c.o], low: [-15, -3.4 + c.t * 0.3, 6 * c.o], chase: [-25, 5.5, 0], over: [-8 + c.t * 1.5, 20, 7 * c.o] }[c.k]; C3.set(-P.vel.z, 0, P.vel.x).normalize(); C2.copy(P.vel).normalize(); C1.crossVectors(C3, C2); camera.position.copy(P.pos).addScaledVector(C2, o[0]).addScaledVector(C1, o[1]).addScaledVector(C3, o[2]); C1.copy(P.pos).addScaledVector(f, c.k === 'chase' ? 40 : 1); fov = c.k === 'chase' ? 58 : 48; }
  const h = groundH(camera.position.x, camera.position.z) + 2.5; if (camera.position.y < h) camera.position.y = h; lookQ(C1.sub(camera.position).normalize(), Y1, CQ); if (c.k === 'flyby' && c.t > 0.05) camera.quaternion.slerp(CQ, 1 - Math.exp(-14 * dt)); else camera.quaternion.copy(CQ); CAM.fov = c.t < 0.05 ? fov : damp(CAM.fov, fov, 6, dt); CAM.init = false;
}
function finishCam(dt, time) {
  trauma = Math.max(0, trauma - dt * 1.25); const tr = trauma * trauma + 0.012 * P.ab + 0.02 * GAME.near * smooth(200, 380, P.v) + 0.012 * smooth(5, 9, J.n), n = (k) => Math.sin(time * (31 + k * 7.3) + k * 2) * 0.6 + Math.sin(time * (57 + k * 11.1) + k * 5) * 0.4;
  if (GAME.mode !== 'menu' || trauma > 0) { camera.rotateX(n(1) * tr * 0.045); camera.rotateY(n(2) * tr * 0.045); camera.rotateZ(n(3) * tr * 0.05); }
  const vf = camera.aspect < 1.25 ? 2 * Math.atan(Math.tan(CAM.fov * DEG / 2) * Math.min(1.3, 1.25 / camera.aspect)) / DEG : CAM.fov; // a squarish picture keeps the canyon walls in view
  if (Math.abs(camera.fov - vf) > 0.01) { camera.fov = vf; camera.updateProjectionMatrix(); } camera.updateMatrixWorld();
}
