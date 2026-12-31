// =============================================================== GAME STATE
// assist, clr: how hard and how early the aircraft leans away from rock. turn: turn rate. crash: closing speed at which a scrape becomes a crash.
// magnet, pull: width of the cone in which rounds bend to a target, and how far. auto: the gun fires by itself inside that cone. autoFlare: flares too
// fill: afterburner recharge away from rock. reload: how much faster missiles, bombs and flares come back. freeMsl: missiles never run out
const DIFF = {
  easy: { name: '쉬움', assist: 1.3, clr: 26, turn: 1.4, crash: 175, dmg: 0.3, aim: 2, eRate: 0.55, mult: 0.2, magnet: 2.2, pull: 1, auto: true, autoFlare: true, fill: 4, reload: 3, freeMsl: true },
  normal: { name: '보통', assist: 0.85, clr: 20, turn: 1.2, crash: 125, dmg: 0.6, aim: 1.3, eRate: 0.8, mult: 1, magnet: 1.5, pull: 0.92, auto: true, autoFlare: false, fill: 2.2, reload: 1.7, freeMsl: false },
  hard: { name: '어려움', assist: 0, clr: 15, turn: 1, crash: 62, dmg: 1.25, aim: 0.65, eRate: 1.35, mult: 5, magnet: 0.6, pull: 0.8, auto: false, autoFlare: false, fill: 1, reload: 1, freeMsl: false },
};
const GAME = { mode: 'menu', state: 'menu', paused: false, t: 0, time: 0, slow: 1, score: 0, combo: 0, comboT: 0, best: 0, kills: 0, shots: 0, hits: 0, deaths: 0, dmgTaken: 0, s: 0, sMax: 0, objective: '', cp: null, feed: [], radio: [], trig: [], D: DIFF.normal, over: null, near: 0, expo: 0, nearScore: 0, topV: 0, minAgl: 999 };
const P = { pos: V3(), quat: new THREE.Quaternion(), fwd: V3(1, 0, 0), up: V3(0, 1, 0), right: V3(0, 0, 1), vel: V3(), v: 260, p: 0, q: 0, r: 0, hp: 100, boost: 100, ab: 0, aim: V3(1, 0, 0), kb: 0, hold: null, dead: 0, gun: 0, heat: 0, jam: false, gunT: 0, msl: 6, mslT: 0, side: 1, bomb: 2, bombT: 0, flare: 3, flareT: 0, flareOn: 0, hitT: 9, inv: 0, scrape: 0 };
const IN = { pitch: 0, roll: 0, yaw: 0, boost: false, brake: false, gun: false, msl: false, bomb: false, flare: false, next: false, mouse: false };
const E = [], MS = [], BL = [], BOMBS = [], FLR = [];
const T1 = V3(), T2 = V3(), T3 = V3(), T4 = V3(), QA = new THREE.Quaternion(), M4 = new THREE.Matrix4();
const alive = (e) => e && !e.dead;
const basisQ = (f, up, q) => { T3.crossVectors(f, up).normalize(); T4.crossVectors(T3, f).normalize(); M4.makeBasis(f, T4, T3); return q.setFromRotationMatrix(M4); };
const segDist = (a, b, p) => { const abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z, l = abx * abx + aby * aby + abz * abz || 1, t = clamp(((p.x - a.x) * abx + (p.y - a.y) * aby + (p.z - a.z) * abz) / l); return Math.hypot(a.x + abx * t - p.x, a.y + aby * t - p.y, a.z + abz * t - p.z); };
const rotToward = (d, g, a) => { const c = clamp(d.dot(g), -1, 1), an = Math.acos(c); if (an < 1e-4) return d; if (an <= a) return d.copy(g); T4.crossVectors(d, g); if (T4.lengthSq() < 1e-8) T4.set(0, 1, 0); T4.normalize(); return d.applyAxisAngle(T4, a).normalize(); };

// ---------------------------------------------------------------- messages and score
const radio = (who, txt, dur) => { if (GAME.mode === 'menu') return; txt = _t(txt); if (TOUCH.on) txt = txt.replace(/\([GX]\)/, ''); GAME.radio.push({ who: _t(who), foe: who === '붉은 늑대', txt, dur: dur || 2.2 + txt.length * LANG.pace, t: 0 }); if (GAME.radio.length > 4) GAME.radio.splice(1, GAME.radio.length - 4); };
const feed = (txt, pts = 0, col = '#fff') => { GAME.feed.unshift({ txt: _t(txt), pts, col, t: 0 }); if (GAME.feed.length > 6) GAME.feed.pop(); };
function addScore(pts, txt, chain = true, col) { if (GAME.over) return; if (chain) { GAME.combo = Math.min(10, GAME.combo + 1); GAME.comboT = 7; GAME.best = Math.max(GAME.best, GAME.combo); } const m = chain ? 1 + (GAME.combo - 1) * 0.25 : 1, v = Math.round(pts * m * GAME.D.mult / 10) * 10; GAME.score += v; feed(_t(txt) + (chain && GAME.combo > 1 ? `  ×${m.toFixed(2).replace(/0$/, '')}` : ''), v, col); }

// =============================================================== PLAYER FLIGHT
let trauma = 0; const shake = (a) => { trauma = Math.min(1, trauma + a); };
function resetPlayer(s, y) { const a = pathAt(s), b = pathAt(s + 60); P.fwd.set(b.x - a.x, 0, b.z - a.z).normalize(); P.pos.set(a.x, y ?? Math.max(70, groundH(a.x, a.z) + 60), a.z); basisQ(P.fwd, Y1, P.quat); P.v = 260; P.vel.copy(P.fwd).multiplyScalar(P.v); P.p = P.q = P.r = 0; P.guide = y === undefined && GAME.mode !== 'menu'; P.gm = 0; P.g0 = performance.now(); P.aim.copy(P.fwd); P.hp = 100; P.boost = Math.max(P.boost, 60); P.dead = 0; P.heat = 0; P.jam = false; P.hold = null; P.inv = 2.5; P.msl = 6; P.bomb = 2; P.flare = 3; GAME.s = s; WALL.reset(s); CAM.init = false; jet.visible = true; jetReset(); GAME.expo = 0; lockT = null; lockP = 0; for (const m of MS) if (!m.friendly) m.life = 0; }
function steer(dt) { // desired body rates from the mouse aim point or from the keys
  const inv = QA.copy(P.quat).invert(), l = T1.copy(P.aim).applyQuaternion(inv), bank = Math.atan2(-P.right.y, P.up.y), qm = lerp(0.72, 0.46, smooth(200, 400, P.v)) * (IN.brake ? 1.15 : 1) * GAME.D.turn; let p = 0, q = 0, r = 0;
  const kb = Math.abs(IN.pitch) + Math.abs(IN.roll) + Math.abs(IN.yaw) > 0.04; if (kb) P.kb = 0.35; else P.kb -= dt;
  const steep = Math.abs(P.fwd.y) > 0.86;
  if (kb || !IN.mouse) {
    const want = IN.roll * 82 * DEG; let e = want - bank; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(IN.roll) < 0.04 && (steep || (IN.pitch > 0.3 && Math.abs(P.fwd.y) > 0.5))) e = 0;
    p = clamp(e * 5, -4.2, 4.2); q = IN.pitch * qm; const tr = Math.abs(IN.roll) * Math.abs(Math.sin(bank)); if (Math.sign(IN.roll) === Math.sign(bank)) q += tr * qm * 0.72 * (1 - Math.max(0, IN.pitch) * 0.4); q = clamp(q, -qm * 0.7, qm * 1.1); r = -IN.yaw * 0.32;
    if (Math.abs(IN.pitch) < 0.05 && !steep) { P.hold ??= clamp(P.fwd.y, -0.6, 0.6); const er = clamp((P.hold - P.fwd.y) * 3, -0.5, 0.5); q += er * Math.cos(bank); r += er * Math.sin(bank); if (Math.abs(IN.roll) < 0.05) P.hold = damp(P.hold, 0, 0.5, dt); } else P.hold = null;
    P.aim.copy(P.fwd);
  } else {
    P.hold = null; const off = Math.acos(clamp(l.x, -1, 1)); let e;
    if (steep || off > 1.0) e = Math.atan2(l.z, l.y) * smooth(0.03, 0.2, off); else { const hA = Math.atan2(P.aim.z, P.aim.x) - Math.atan2(P.fwd.z, P.fwd.x), yaw = Math.atan2(Math.sin(hA), Math.cos(hA)); e = clamp(yaw * 5.2, -84 * DEG, 84 * DEG) - bank; e = Math.atan2(Math.sin(e), Math.cos(e)); }
    p = clamp(e * 5.5, -4.4, 4.4); q = clamp(Math.atan2(l.y, Math.max(l.x, 0.05)) * 5.2, -qm * 0.75, qm * 1.1); r = clamp(-Math.atan2(l.z, Math.max(l.x, 0.05)) * 1.6, -0.3, 0.3);
  }
  // recovery assist: lean away from rock that the flight path is about to meet
  const A = GAME.D.assist * (TOUCH.on ? 1.6 : 1); if (A > 0 && !P.dead) for (const t of [0.45, 0.9, 1.4]) { T2.copy(P.pos).addScaledVector(P.vel, t); const c = T2.y - Math.max(0, sampleH(T2.x, T2.z)); if (c < GAME.D.clr) { normalAt(T2.x, T2.z, T3); T3.y = Math.max(T3.y, 0.25); const w = T4.crossVectors(P.fwd, T3).multiplyScalar(A * clamp((GAME.D.clr - c) / 40, 0.1, 1) * (1.15 - t * 0.45)).applyQuaternion(QA.copy(P.quat).invert()); q += w.z * 1.2; r += w.y * 0.6; if (IN.mouse && !kb) P.aim.addScaledVector(T3, 0.35 * A * dt).normalize(); break; } }
  P.p = damp(P.p, p, 9, dt); P.q = damp(P.q, q, 7, dt); P.r = damp(P.r, r, 6, dt);
}
// hands-off flight along the river until the player first steers (start of a run, and after a respawn)
const guideY = (a) => { let y = Math.max(75, groundH(a.x, a.z) + 55); for (const q of PIECES) if (q.kind === 'bridge') { const s = (q.s ??= nearestS(q.x, q.z).s); if (GAME.s > s - 1000 && GAME.s < s + 60) y = Math.max(y, q.top + 45); } return y; }; // over the bridges: the deck is at cruising height
function guide() { if (IN.roll || IN.pitch || GAME.over || GAME.mode === 'menu') { P.guide = false; return; } const a = pathAt(GAME.s + 260); IN.mouse = true; P.aim.set(a.x - P.pos.x, guideY(a) - P.pos.y, a.z - P.pos.z).normalize(); }
const _dq = new THREE.Quaternion(), prev = V3();
function stepPlayer(dt) {
  if (P.dead) return; prev.copy(P.pos); if (P.guide) guide(); steer(dt);
  _dq.setFromAxisAngle(X1, P.p * dt); P.quat.multiply(_dq); _dq.setFromAxisAngle(Z1, P.q * dt); P.quat.multiply(_dq); _dq.setFromAxisAngle(Y1, P.r * dt); P.quat.multiply(_dq).normalize();
  P.fwd.set(1, 0, 0).applyQuaternion(P.quat); P.up.set(0, 1, 0).applyQuaternion(P.quat); P.right.set(0, 0, 1).applyQuaternion(P.quat);
  const bo = IN.boost && P.boost > 0 && !P.lockout; if (P.boost <= 0) P.lockout = true; if (P.boost > 18 || !IN.boost) P.lockout = false;
  P.ab = damp(P.ab, bo ? 1 : 0, bo ? 7 : 4, dt); if (bo && !P.wasBo) { AUDIO.play('ab_ignite', { gain: 0.55 }); shake(0.18); } P.wasBo = bo;
  const vt = (bo ? 395 : IN.brake ? 165 : 262) - P.fwd.y * 55 - Math.abs(P.q) * 34; P.v = damp(P.v, vt, bo ? 1.15 : IN.brake ? 1.3 : 0.75, dt);
  P.boost = clamp(P.boost + (bo ? -15 : 3.5 * GAME.D.fill + 24 * GAME.near) * dt, 0, 100);
  T1.copy(P.vel).normalize().lerp(P.fwd, 1 - Math.exp(-6.5 * dt)).normalize(); P.vel.copy(T1).multiplyScalar(P.v); P.pos.addScaledVector(P.vel, dt);
  // proximity to rock: charges the afterburner and scores
  const agl = P.pos.y - groundH(P.pos.x, P.pos.z); let wall = 99; for (const s of [-1, 1]) for (const d of [16, 30, 46]) { T2.copy(P.pos).addScaledVector(P.right, s * d); T2.y = P.pos.y + P.right.y * s * d; if (sampleH(T2.x, T2.z) > T2.y) { wall = Math.min(wall, d); break; } }
  const nr = Math.max(smooth(34, 9, agl), wall < 99 ? smooth(60, 14, wall) : 0) * smooth(170, 240, P.v); GAME.near = damp(GAME.near, nr, 6, dt); P.agl = agl;
  if (GAME.near > 0.35 && GAME.mode !== 'menu') { GAME.nearScore += dt * GAME.near * (P.v / 260); if (GAME.nearScore > 3) { GAME.nearScore = 0; addScore(100, '초저공 비행', false, '#ffd27a'); if (GAME.combo) GAME.comboT = Math.max(GAME.comboT, 5); } }
  GAME.topV = Math.max(GAME.topV, P.v); GAME.minAgl = Math.min(GAME.minAgl, agl);
  collide(dt);
  P.inv -= dt; P.hitT += dt; if (P.hitT > 7 && P.hp < 60) P.hp = Math.min(60, P.hp + 5 * dt);
}
function hurt(d, why) { if (P.dead || P.inv > 0 || GAME.over || GAME.mode === 'menu') return; d *= why === 'rock' ? Math.max(0.6, GAME.D.dmg) : GAME.D.dmg; P.hp -= d; GAME.dmgTaken += d; P.hitT = 0; POST.dmgT = Math.min(1, (POST.dmgT || 0) + 0.25 + d * 0.012); shake(0.2 + d * 0.012); SND.hit(); if (P.hp <= 0) die(why); else if (P.hp < 30) SND.say('Warning. Damage critical', 12); }
function die(why) {
  if (P.dead) return; P.dead = 0.0001; P.why = why; jet.visible = false; GAME.combo = 0; explode(P.pos, 2.2, { v: T1.copy(P.vel).multiplyScalar(why === 'rock' ? -0.1 : 0.5), ground: why === 'rock' }); burn(T1.set(P.pos.x, Math.min(P.pos.y, groundH(P.pos.x, P.pos.z) + 1), P.pos.z), 3, 20); shake(1); AUDIO.play('crash', { gain: 0.9 }); SND.lock(0); SND.gun(0);
  if (GAME.mode === 'menu') return; GAME.deaths++; feed(why === 'rock' ? '지형 충돌' : '격추당함', 0, '#ff6b5a');
}
function collide(dt) {
  if (hitPiece(P.pos)) return die('rock');
  let deep = 0; T3.set(0, 0, 0); for (const [f, r, u] of [[8, 0, 0], [-3, 6.4, -0.4], [-3, -6.4, -0.4], [-8, 0, -0.6], [0, 0, -1.4]]) { T1.copy(P.pos).addScaledVector(P.fwd, f).addScaledVector(P.right, r).addScaledVector(P.up, u); const h = groundH(T1.x, T1.z), d = h - T1.y; if (d > 0) { if (h <= 0.01) T2.set(0, 1, 0); else normalAt(T1.x, T1.z, T2); const pen = d * Math.max(0.2, T2.y); if (pen > deep) { deep = pen; T3.copy(T2); } } }
  P.scrape -= dt; if (deep <= 0) return;
  const vn = -P.vel.dot(T3), lim = GAME.D.crash; if (vn > lim || deep > 14) return die('rock');
  // glancing blow: slide along the rock, lose paint and speed
  P.pos.addScaledVector(T3, deep + 0.6); T1.copy(P.vel).addScaledVector(T3, Math.max(0, vn) * 1.25).normalize(); P.vel.copy(T1).multiplyScalar(P.v); const f = T2.copy(P.fwd).lerp(T1, 0.65).addScaledVector(T3, 0.10).normalize(); basisQ(f, P.up, P.quat); P.fwd.copy(f); P.aim.lerp(f, 0.6).normalize(); P.v *= 0.94;
  for (let i = 0; i < 14; i++) TR.spark(P.pos, T2.copy(P.vel).multiplyScalar(rnd(0.3, 0.8)).add(T4.set(rnd(-25, 25), rnd(0, 30), rnd(-25, 25))), rnd(0.3, 0.8), 0.1);
  for (let i = 0; i < 5; i++) PT.add(P.pos.x, P.pos.y, P.pos.z, P.vel.x * 0.3 + rnd(-9, 9), rnd(2, 12), P.vel.z * 0.3 + rnd(-9, 9), rnd(0.8, 1.8), 1.5, rnd(6, 11), 0.42, 0.27, 0.18, 0.6, 0, 1.6);
  if (P.scrape <= 0) { P.scrape = 0.35; hurt(10 + vn * 0.32, 'rock'); }
}

// =============================================================== WEAPONS
const BSPD = 1150;
function fireBullet(pos, dir, v, friendly, dmg, life = 1.5, col) { if (BL.length > 420) BL.shift(); BL.push({ x: pos.x, y: pos.y, z: pos.z, vx: dir.x * v, vy: dir.y * v, vz: dir.z * v, t: 0, life, friendly, dmg, col: col || (friendly ? [9, 5.2, 1.6] : [9, 1.7, 0.7]), w: friendly ? 0.13 : 0.17 }); }
const leadPoint = (e, from, spd, out) => { const t = e.pos.distanceTo(from) / spd; return out.copy(e.pos).addScaledVector(e.vel, t); };
// the enemy nearest the gun line, inside the cone where rounds are bent towards it; dir is where to shoot
function gunTarget(o, range, dir) { let be = null, ba = 0.052 * GAME.D.magnet * (TOUCH.on ? 1.7 : 1); for (const e of E) { if (e.dead || e.noAim) continue; leadPoint(e, o, BSPD + P.v, T3).sub(o); const L = T3.length(); if (L > range) continue; const a = Math.acos(clamp(T3.dot(P.fwd) / L, -1, 1)); if (a < ba) { ba = a; be = e; dir.copy(T3).divideScalar(L); } } return be; }
const _gd = V3(), _ge = V3();
function autoGun(dt) { // looks ten times a second; rests before the gun overheats
  if (!GAME.D.auto || P.dead || GAME.over || GAME.mode === 'menu') { P.auto = null; return; } if (P.heat > 0.85) P.rest = true; else if (P.heat < 0.4) P.rest = false;
  P.autoT = (P.autoT || 0) - dt; if (P.autoT <= 0) { P.autoT = 0.1; const e = gunTarget(P.pos, 1400, _gd); P.auto = e && losClear(P.pos, _ge.set(e.pos.x, e.pos.y + e.cy + 3, e.pos.z), 1) ? e : null; } if (P.rest || P.auto?.dead) P.auto = null; }
function stepWeapons(dt) {
  autoGun(dt); const trig = IN.gun || !!P.auto;
  P.gunT -= dt; P.heat = Math.max(0, P.heat - (trig && !P.jam ? 0 : 0.42) * dt); if (P.jam && P.heat < 0.25) P.jam = false;
  const firing = trig && !P.dead && !P.jam && !GAME.over; SND.gun(firing ? 1 : 0); P.gun = damp(P.gun, firing ? 1 : 0, 25, dt);
  if (firing) { P.heat += 0.20 * dt; if (P.heat >= 1) { P.jam = true; SND.beep(220, 0.25, 0.1); }
    while (P.gunT <= 0) { P.gunT += 0.026; const o = T1.copy(P.pos).addScaledVector(P.fwd, 8.5).addScaledVector(P.up, 0.6); const d = T2.copy(P.fwd);
      // slight pull of the stream toward the lead point of whatever sits near the gun line
      if (gunTarget(o, 1900, _gd)) d.lerp(_gd, GAME.D.pull).normalize();
      d.x += rnd(-1, 1) * 0.0035; d.y += rnd(-1, 1) * 0.0035; d.z += rnd(-1, 1) * 0.0035; fireBullet(o, d, BSPD + P.v, true, 5.5); GAME.shots++; shake(0.012);
      if (Math.random() < 0.3) PT.add(o.x, o.y, o.z, P.vel.x * 0.9, P.vel.y * 0.9 + 2, P.vel.z * 0.9, 0.25, 0.4, 1.6, 0.5, 0.48, 0.45, 0.35, 0.5, 0.5); }
    flashGun = 1; } else P.gunT = Math.max(P.gunT, 0);
  // bullets
  for (let i = BL.length - 1; i >= 0; i--) { const b = BL[i]; b.t += dt; T1.set(b.x, b.y, b.z); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; T2.set(b.x, b.y, b.z); let kill = b.t > b.life;
    if (b.friendly) { for (const e of E) { if (e.dead) continue; const R = e.r * (e.air ? 1.15 : 1.2); if (Math.abs(e.pos.x - b.x) > 60 + R || Math.abs(e.pos.z - b.z) > 60 + R) continue; T3.copy(e.pos); T3.y += e.cy; if (segDist(T1, T2, T3) < R) { kill = true; GAME.hits++; GAME.hitMark = 1; damage(e, b.dmg, 'gun'); for (let k = 0; k < 3; k++) TR.spark(T3.set(b.x, b.y, b.z).lerp(e.pos, 0.6), T4.set(rnd(-30, 30), rnd(0, 35), rnd(-30, 30)).add(e.vel), rnd(0.2, 0.5), 0.08); break; } } }
    else if (!P.dead) { const d = segDist(T1, T2, P.pos); if (d < 5.5) { kill = true; hurt(b.dmg, 'gun'); } else if (d < 26 && !b.w1) { b.w1 = true; SND.whoosh(0.22 * (1 - d / 30), 0.12, 5200, 1600, rnd(-0.8, 0.8)); } }
    if (!kill && b.y < groundH(b.x, b.z)) { kill = true; bulletHit(T1.set(b.x - b.vx * dt, b.y - b.vy * dt, b.z - b.vz * dt), T2); }
    if (kill) { BL[i] = BL[BL.length - 1]; BL.pop(); continue; } const k = 0.018; if (b.t > 0.012) TR.line(b.x - b.vx * k, b.y - b.vy * k, b.z - b.vz * k, b.x, b.y, b.z, b.w, ...b.col); }
  // seeker
  stepLock(dt);
  const rl = dt * GAME.D.reload; P.mslT += rl; P.mslGap = (P.mslGap || 0) - dt; if (GAME.D.freeMsl) P.msl = 6; if (P.msl < 6 && P.mslT > 3.6) { P.msl++; P.mslT = 0; SND.beep(660, 0.04, 0.03); } if (P.msl >= 6) P.mslT = 0;
  P.bombT += rl; if (P.bomb < 2 && P.bombT > 11) { P.bomb++; P.bombT = 0; } if (P.bomb >= 2) P.bombT = 0; P.flareT += rl; if (P.flare < 3 && P.flareT > 9) { P.flare++; P.flareT = 0; } if (P.flare >= 3) P.flareT = 0; P.flareOn -= dt;
  if (GAME.D.autoFlare && P.flare > 0 && P.flareOn <= 0 && MS.some((m) => !m.friendly && !m.lost && m.pos.distanceTo(P.pos) < 750)) IN.flare = true;
  if (!P.dead && !GAME.over) {
    if (IN.msl && P.msl > 0 && P.mslGap <= 0) { const o = T1.copy(P.pos).addScaledVector(P.right, 4.4 * P.side).addScaledVector(P.up, -0.9); launch(o, P.fwd, true, lockP >= 1 && alive(lockT) ? lockT : null, P.v); P.side *= -1; P.mslGap = 0.18; if (!GAME.D.freeMsl) P.msl--; P.mslT = 0; shake(0.12); SND.whoosh(0.7, 1.5); }
    if (IN.bomb && P.bomb > 0) { P.bomb--; P.bombT = 0; const m = MODEL.bomb(); scene.add(m); BOMBS.push({ m, pos: P.pos.clone().addScaledVector(P.up, -2), vel: P.vel.clone(), aim: bombPoint(V3()), t: 0 }); AUDIO.play('bomb_release', { gain: 0.8 }); AUDIO.play('bomb_fall', { gain: 0.35, delay: 0.4 }); }
    if (IN.flare && P.flare > 0) { P.flare--; P.flareT = 0; P.flareOn = 2.2; for (let i = 0; i < 10; i++) FLR.push({ p: P.pos.clone(), t: -(i >> 1) * 0.085, leg: i >> 1, side: i % 2 ? 1 : -1, on: false }); SND.whoosh(0.4, 0.7, 4000, 900); }
  }
  IN.msl = IN.bomb = IN.flare = false;
  stepFlares(dt);
  for (let i = BOMBS.length - 1; i >= 0; i--) { const b = BOMBS[i]; b.t += dt; b.vel.y -= 9.81 * 1.7 * dt; if (b.t > 0.5) { T1.subVectors(b.aim, b.pos); const tg = Math.max(0.3, T1.length() / Math.max(120, b.vel.length())); T1.divideScalar(tg); b.vel.x = damp(b.vel.x, T1.x, 1.3, dt); b.vel.z = damp(b.vel.z, T1.z, 1.3, dt); } b.pos.addScaledVector(b.vel, dt); b.m.position.copy(b.pos); b.m.quaternion.setFromUnitVectors(X1, T1.copy(b.vel).normalize()); const h = groundH(b.pos.x, b.pos.z); if (b.pos.y < h + 1 || E.some((e) => !e.dead && e.base && Math.hypot(e.pos.x - b.pos.x, e.pos.z - b.pos.z) < 30 && b.pos.y < h + 17)) { scene.remove(b.m); BOMBS.splice(i, 1); b.pos.y = h + 1; explode(b.pos, 4.6, { ground: true }); burn(b.pos, 4, 12); SND.boom(b.pos, 1.4); shake(clamp(420 / b.pos.distanceTo(P.pos), 0, 0.7)); let n = 0; for (const e of [...E]) if (!e.dead) { const d = e.pos.distanceTo(b.pos); if (d < 105) { damage(e, 420 * (1 - d / 150), 'bomb'); if (e.dead) n++; } } if (n > 1) addScore(200 * n, _t('폭탄 한 발에 {0}개 파괴', n), false, '#ffd27a'); if (!P.dead && b.pos.distanceTo(P.pos) < 50) hurt(35, 'blast'); } }
}
let flashGun = 0;
// five pairs leave the belly, each mirrored left and right. the first go widest, the last almost straight down, so the smoke draws two rows of bent legs.
// b is the speed of the aircraft at release, r the motion relative to it: smoke keeps most of b, which is what holds the shape together behind the jet
function stepFlares(dt) {
  GLOW.begin();
  for (let i = FLR.length - 1; i >= 0; i--) { const f = FLR[i]; f.t += dt; if (f.t < 0) continue;
    if (!f.on) { if (P.dead) { FLR.splice(i, 1); continue; } const k = f.leg / 4; f.on = true; f.e = f.em = 0; f.life = 2.5; f.p.copy(P.pos).addScaledVector(P.fwd, -2).addScaledVector(P.up, -1.7).addScaledVector(P.right, f.side * 1.3); f.b = P.vel.clone(); f.r = V3().addScaledVector(P.fwd, 30).addScaledVector(P.right, f.side * lerp(37, 6, k)).addScaledVector(P.up, lerp(15, -13, k)); if (f.side > 0) { if (f.leg % 3 === 0) flash(f.p, 12, [9, 6.5, 4]); SND.whoosh(0.16, 0.16, 5200, 1500); } }
    f.b.multiplyScalar(Math.exp(-(f.ember ? 0.5 : 0.1) * dt)); f.r.multiplyScalar(Math.exp(-0.6 * dt)); f.r.y -= (f.ember ? 16 : 23) * dt; f.p.addScaledVector(f.b, dt).addScaledVector(f.r, dt);
    if (f.t > f.life || f.p.y < groundH(f.p.x, f.p.z)) { FLR.splice(i, 1); continue; }
    const q = 1 - f.t / f.life; if (f.ember) { GLOW.add(f.p, 0.8, 0.5 * q); continue; }
    GLOW.add(f.p, 3.4 * rnd(0.88, 1.12), Math.min(1, q * 4) * rnd(0.75, 1.1));
    f.e -= dt; if (f.e <= 0) { f.e = PHONE ? 0.035 : 0.022; PT.add(f.p.x - f.b.x * dt, f.p.y - f.b.y * dt, f.p.z - f.b.z * dt, /* stepFx still moves it this frame */ f.b.x + f.r.x * 0.2, f.b.y + f.r.y * 0.2, f.b.z + f.r.z * 0.2, rnd(1.5, 1.9), 0.4, rnd(0.75, 1.05), 0.8, 0.78, 0.76, 0.75, 0.6, 0.12, 0, 0.12); }
    f.em -= dt; if (f.em <= 0) { f.em = PHONE ? 0.12 : 0.06; FLR.push({ p: f.p.clone(), b: f.b.clone(), r: V3(f.r.x * 0.6 + rnd(-5, 5), f.r.y * 0.6 + rnd(-5, 5), f.r.z * 0.6 + rnd(-5, 5)), t: 0, life: rnd(0.3, 0.7), on: true, ember: true }); } }
  GLOW.end();
}
function bombPoint(o) { // where a bomb released now would land
  const p = T3.copy(P.pos), v = T4.copy(P.vel); for (let i = 0; i < 160; i++) { v.y -= 9.81 * 1.7 * 0.08; p.addScaledVector(v, 0.08); const h = groundH(p.x, p.z); if (p.y < h) { p.y = h; break; } } let b = null, bd = 90; for (const e of E) if (!e.dead && !e.air) { const d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z); if (d < bd) { bd = d; b = e; } } return o.copy(b ? b.pos : p); }
let lockT = null, lockP = 0;
const lockScore = (e) => { T1.copy(e.pos); T1.y += e.cy; T1.sub(P.pos); const d = T1.length(); if (d > 4200 || d < 60) return 9; T2.copy(P.fwd); if (IN.mouse && P.kb <= 0) T2.lerp(P.aim, 0.5).normalize(); const a = Math.acos(clamp(T1.dot(T2) / d, -1, 1)); return a > 0.42 ? 9 : a + d / 16000; };
function stepLock(dt) {
  if (P.dead || GAME.over) { lockT = null; lockP = 0; SND.lock(0); return; }
  P.lkT = (P.lkT || 0) - dt; if (P.lkT <= 0 || IN.next) { P.lkT = 0.12; T4.copy(P.pos); const c = E.filter((e) => !e.dead && !e.noLock).map((e) => [e, lockScore(e)]).filter((q) => q[1] < 9).sort((a, b) => a[1] - b[1]).filter(([e], i) => i < 6 && losClear(V3().copy(P.pos), V3(e.pos.x, e.pos.y + e.cy + 3, e.pos.z), 1)); const cur = c.findIndex((q) => q[0] === lockT);
    if (IN.next && c.length) { lockT = c[(cur + 1) % c.length][0]; lockP = 0; } else if (cur < 0) { lockT = c[0]?.[0] || null; lockP = 0; } else if (c[0][1] < c[cur][1] - 0.13) { lockT = c[0][0]; lockP = 0; } IN.next = false; }
  if (lockT) lockP = Math.min(1, lockP + dt / 0.55); SND.lock(!lockT || GAME.mode === 'race' ? 0 : lockP >= 1 ? 2 : 1); if (lockP >= 1 && !P.wasLock) P.wasLock = true; else if (lockP < 1) P.wasLock = false;
}
const mPool = [];
function launch(pos, dir, friendly, target, v0, o = {}) {
  const m = mPool.pop() || MODEL.missile(); m.visible = true; scene.add(m); const k = { m, pos: pos.clone(), dir: dir.clone().normalize(), v: Math.max(o.v0 ?? v0 + 40, 60), vmax: o.vmax ?? (friendly ? 860 : 560), turn: o.turn ?? (friendly ? 2.6 : 1.12), friendly, target, life: o.life ?? (friendly ? 7 : 11), t: 0, trail: getTrail({ life: friendly ? 2.2 : 3.6, w0: 0.5, w1: friendly ? 3 : 4.4, a: 0.85 }), vel: V3(), boost: o.boost || 0, from: o.from }; MS.push(k); flash(k.pos, 7, [10, 6, 3]); return k; }
function stepMissiles(dt) {
  for (let i = MS.length - 1; i >= 0; i--) { const m = MS[i]; m.t += dt; m.life -= dt; m.v = Math.min(m.vmax, m.v + (m.friendly ? 620 : 380) * dt); const tgt = m.friendly ? m.target : P; prev.copy(m.pos); let boom = m.life <= 0;
    if (m.friendly && m.target?.dead) m.target = null;
    if (!m.friendly && P.dead) m.lost = true;
    if (!m.friendly && !m.lost && P.flareOn > 0 && m.pos.distanceTo(P.pos) < 1500) { if (!m.rolled || P.flareOn > m.rolled) { m.rolled = P.flareOn + 0.1; if (Math.random() < 0.86) { m.lost = true; const f = FLR.find((q) => q.on); m.decoy = f ? f.p.clone() : null; m.life = Math.min(m.life, 1.6); addScore(60, '미사일 기만', false, '#9fe3ff'); } } }
    if (tgt && !m.lost && m.t > (m.friendly ? 0.18 : 0.35)) { const c = m.friendly ? tgt.cy : 0; T1.copy(tgt.pos); T1.y += c; const d = T1.distanceTo(m.pos); T1.addScaledVector(tgt.vel, Math.min(d / m.v, 2.2)).sub(m.pos).normalize(); if (!m.friendly && d > 300) { const h = groundH(m.pos.x + m.dir.x * 140, m.pos.z + m.dir.z * 140); if (m.pos.y + m.dir.y * 140 < h + 18) T1.y += 0.55; T1.normalize(); } if (m.friendly && tgt.air === false && d > 450) { const h = groundH(m.pos.x + m.dir.x * 160, m.pos.z + m.dir.z * 160); if (m.pos.y + m.dir.y * 160 < h + 12) T1.y += 0.5; T1.normalize(); } rotToward(m.dir, T1, m.turn * dt * (m.boost > 0 ? 0.5 : 1)); if (m.dir.dot(T2.copy(tgt.pos).sub(m.pos).normalize()) < -0.1 && m.t > 1) { m.lost = true; m.life = Math.min(m.life, 1.1); if (!m.friendly) addScore(80, '미사일 회피', false, '#9fe3ff'); } }
    else if (m.decoy) { T1.subVectors(m.decoy, m.pos).normalize(); rotToward(m.dir, T1, 1.6 * dt); }
    m.vel.copy(m.dir).multiplyScalar(m.v); m.pos.addScaledVector(m.vel, dt); m.m.position.copy(m.pos); m.m.quaternion.setFromUnitVectors(X1, m.dir); m.m.userData.glow.scale.setScalar(rnd(1.9, 2.9)); m.trail.push(T1.copy(m.pos).addScaledVector(m.dir, -2), GAME.time);
    if (m.friendly) { for (const e of E) if (!e.dead) { T3.copy(e.pos); T3.y += e.cy; if (segDist(prev, m.pos, T3) < e.r + 5) { boom = true; damage(e, 100, 'msl'); break; } } } else if (!P.dead && !m.lost && segDist(prev, m.pos, P.pos) < 11) { boom = true; hurt(40, 'msl'); }
    if (!boom && (m.pos.y < groundH(m.pos.x, m.pos.z) || hitPiece(m.pos))) { boom = true; if (!m.friendly && !m.lost) addScore(80, '지형으로 미사일 회피', false, '#9fe3ff'); }
    if (boom) { explode(m.pos, 0.75, { ground: m.pos.y < groundH(m.pos.x, m.pos.z) + 6 }); SND.boom(m.pos, 0.6); m.trail.stop(); scene.remove(m.m); mPool.push(m.m); MS.splice(i, 1); } }
  // warning tone speeds up as the nearest one closes
  let n = 1e9; for (const m of MS) if (!m.friendly && !m.lost) n = Math.min(n, m.pos.distanceTo(P.pos)); GAME.threat = n < 1e8 && !P.dead ? n : 0; GAME.beepT = (GAME.beepT || 0) - dt; if (GAME.threat && GAME.beepT <= 0) { GAME.beepT = clamp(n / 3800, 0.07, 0.5); SND.beep(n < 700 ? 1750 : 1250, 0.05, 0.10); if (n < 3000) SND.say('Missile. Missile', 6); }
}

// =============================================================== ENEMIES
const TYPES = {
  truck: { name: '보급 트럭', hp: 20, r: 6, cy: 2, pts: 100, S: 1.0 }, aaa: { name: '대공포', hp: 45, r: 7, cy: 2.5, pts: 200, S: 1.1 }, sam: { name: '지대공 미사일', hp: 55, r: 9, cy: 3.5, pts: 300, S: 1.5 }, radar: { name: '레이더', hp: 60, r: 9, cy: 6, pts: 300, S: 1.4 }, tank: { name: '연료 탱크', hp: 40, r: 10, cy: 4, pts: 150, S: 2.7 }, boat: { name: '초계정', hp: 45, r: 9, cy: 2, pts: 200, S: 1.3 },
  bunker: { name: '지휘 벙커', hp: 560, r: 36, cy: 10, pts: 3000, S: 6, base: true }, core: { name: '최종 기지', hp: 900, r: 48, cy: 14, pts: 4000, S: 7, base: true }, station: { name: '레이더 기지', hp: 380, r: 27, cy: 12, pts: 2000, S: 5, base: true }, depot: { name: '연료 기지', hp: 460, r: 30, cy: 9, pts: 2500, S: 6, base: true }, heli: { name: '공격 헬기', hp: 70, r: 9, cy: 0, pts: 350, air: true, S: 1.5 }, fighter: { name: '적 전투기', hp: 90, r: 11, cy: 0, pts: 500, air: true, S: 1.8 }, ace: { name: '붉은 늑대', hp: 420, r: 11, cy: 0, pts: 2500, air: true, S: 2.4 },
};
function spawn(type, pos, o = {}) { const T = TYPES[type], g = MODEL[type === 'ace' ? 'fighter' : type](type === 'ace'); g.position.copy(pos); g.traverse((m) => { if (m.isMesh) m.receiveShadow = false; }); scene.add(g); const e = { type, ...T, air: !!T.air, hp: T.hp, max: T.hp, g, pos: pos.clone(), vel: V3(), dir: V3(1, 0, 0), up: V3(0, 1, 0), v: 0, dead: false, t: rnd(0, 3), cool: rnd(0.8, 2.5), ...o }; if (!e.air && o.h !== undefined) g.rotation.y = -o.h; E.push(e); return e; }
function groundSpot(s, side, lat0, o = {}) { const p = pathAt(s), nx = -Math.sin(p.h) * side, nz = Math.cos(p.h) * side; for (let k = 0; k < 60; k++) { const L = Math.max(0, lat0 + (k & 1 ? 1 : -1) * Math.ceil(k / 2) * 6), x = p.x + nx * L, z = p.z + nz * L, y = sampleH(x, z); if (y > (o.lo ?? 2.2) && y < (o.hi ?? 60) && normalAt(x, z, T1).y > (o.flat ?? 0.955)) return V3(x, y, z); } return null; }
function rimSpot(s, side) { const p = pathAt(s), nx = -Math.sin(p.h) * side, nz = Math.cos(p.h) * side; for (let L = p.w + 150; L < p.w + 1500; L += 20) { const x = p.x + nx * L, z = p.z + nz * L, y = sampleH(x, z); if (y > 330 && normalAt(x, z, T1).y > 0.96 && normalAt(x + 15, z, T1).y > 0.95) return V3(x, y, z); } return null; }
function putG(type, s, side, lat, o) { const p = groundSpot(s, side, lat, o); return p && spawn(type, p, { h: pathAt(s).h + (o?.rot || 0), s, ...o?.e }); }
function putRim(type, s, side) { const p = rimSpot(s, side); return p && spawn(type, p, { h: rnd(6.28), s, rim: true }); }
function putFighter(s, y, o = {}) { const a = pathAt(s), b = pathAt(s + 60), e = spawn(o.type || 'fighter', V3(a.x + rnd(-30, 30), y, a.z + rnd(-30, 30)), { ai: 'chase', v: 270, s, cool: rnd(2, 4), mcool: rnd(5, 9), jt: rnd(6), ...o }); e.dir.set(b.x - a.x, 0, b.z - a.z).normalize(); if (o.back) e.dir.negate(); e.trail = null; return e; }
function damage(e, d, how) {
  if (e.dead) return; if (e.base) d *= how === 'gun' ? 0.12 : how === 'msl' ? 0.8 : 1; e.hp -= d; e.hitT = 0.12; if (e.air && e.hp < e.max * 0.55 && Math.random() < 0.6) PT.add(e.pos.x, e.pos.y, e.pos.z, e.vel.x * 0.4, e.vel.y * 0.4, e.vel.z * 0.4, rnd(1, 2), 1.2, 5, 0.08, 0.075, 0.07, 0.7, 0.5, 0.8); if (e.hp > 0) return;
  e.dead = true; GAME.kills++; GAME.killMark = 1; const p = T1.copy(e.pos); p.y += e.air ? 0 : 1; const pc = p.clone(); explode(pc, e.S, { ground: !e.air, v: e.vel }); SND.boom(pc, e.S > 2 ? 1.25 : 0.85); SND.kill(); shake(clamp(170 * e.S / pc.distanceTo(P.pos), 0, 0.5)); addScore(e.pts, _t('{0} 파괴', _t(e.name)), true, '#fff'); if (!e.air) { burn(pc, Math.min(5, 1.4 * e.S + 0.6), 26); }
  if (e.type === 'fighter' || e.type === 'heli' || e.type === 'ace') { e.fall = 0; e.spin = rnd(-5, 5); e.ftrail = getTrail({ life: 3, w0: 1.2, w1: 7, a: 0.9, c: [0.16, 0.145, 0.135] }); } else scene.remove(e.g);
  if (e.type === 'tank') for (const k of E) if (!k.dead && k !== e && k.pos.distanceTo(e.pos) < (k.base ? 80 : 46)) setTimeout(() => !GAME.paused && damage(k, 90, 'chain'), rnd(180, 520)); e.onDead?.(e);
}
function rmEnemy(i) { const e = E[i]; scene.remove(e.g); e.trail?.stop(); e.ftrail?.stop(); E.splice(i, 1); }
function clearWorld() { while (E.length) rmEnemy(0); while (MS.length) { const m = MS.pop(); m.trail.stop(); scene.remove(m.m); mPool.push(m.m); } BL.length = 0; while (BOMBS.length) scene.remove(BOMBS.pop().m); FLR.length = 0; GLOW.begin(); GLOW.end(); fires.length = 0; PT.clear(); TR.clear(); trails.forEach((t) => { t.P.length = 0; t.live = t.busy = false; t.mesh.visible = false; }); }
function shootAt(e, o, spd, err, dmg) { leadPoint({ pos: P.pos, vel: P.vel }, o, spd, T2).sub(o).normalize(); const k = err * GAME.D.aim; T2.x += rnd(-1, 1) * k; T2.y += rnd(-1, 1) * k; T2.z += rnd(-1, 1) * k; fireBullet(o, T2.normalize(), spd, false, dmg, 1.9); }
function stepEnemies(dt) {
  const cx = camera.position; for (let i = E.length - 1; i >= 0; i--) { const e = E[i]; e.t += dt; e.hitT = (e.hitT || 0) - dt;
    if (e.dead) { if (e.fall === undefined) { E.splice(i, 1); continue; } e.fall += dt; e.vel.y -= 22 * dt; e.vel.multiplyScalar(Math.exp(-0.12 * dt)); e.pos.addScaledVector(e.vel, dt); e.g.position.copy(e.pos); e.g.rotateX(e.spin * dt); e.g.rotateZ(-0.8 * dt); e.ftrail.push(e.pos, GAME.time); if (Math.random() < dt * 45) PT.add(e.pos.x, e.pos.y, e.pos.z, e.vel.x * 0.7, e.vel.y * 0.7, e.vel.z * 0.7, rnd(0.3, 0.7), 2, 3.5, 0.1, 0.09, 0.08, 0.9, 1.1, 0.5); if (e.pos.y < groundH(e.pos.x, e.pos.z) || e.fall > 7) { explode(e.pos, 2, { ground: true, v: e.vel }); SND.boom(e.pos, 0.9); burn(T1.set(e.pos.x, groundH(e.pos.x, e.pos.z), e.pos.z), 3, 18); rmEnemy(i); } continue; }
    const d = e.pos.distanceTo(P.pos), can = !P.dead && !GAME.over && GAME.mode !== 'menu'; e.d = d; e.g.visible = d < 9000;
    if (e.g.userData.dish) e.g.userData.dish.rotation.y += dt * 1.5;
    if (e.path) { e.s += e.spd * dt; const p = pathAt(e.s), a = e.latf ? e.latf(e.s) : 0, x = p.x - Math.sin(p.h) * a, z = p.z + Math.cos(p.h) * a; e.vel.set((x - e.pos.x) / dt, 0, (z - e.pos.z) / dt); if (e.vel.length() > 60) e.vel.setLength(e.spd); e.pos.set(x, groundH(x, z), z); e.g.position.copy(e.pos); e.g.rotation.y = -Math.atan2(e.vel.z, e.vel.x); }
    if (e.type === 'aaa' || e.type === 'boat') { if (d < 2100 && can) { const u = e.g.userData; T1.copy(e.pos); T1.y += 4; if (u.turret) { const yaw = Math.atan2(-(P.pos.z - e.pos.z), P.pos.x - e.pos.x) - e.g.rotation.y; u.turret.rotation.y = yaw; u.barrel.rotation.z = Math.asin(clamp((P.pos.y - e.pos.y) / d, -0.2, 0.98)); } e.cool -= dt * GAME.D.eRate; if (e.cool < 0) { if (e.burst > 0) { e.bt = (e.bt || 0) - dt; if (e.bt <= 0) { e.bt = 0.075; e.burst--; shootAt(e, T1, 880, 0.026, 5); if (d < 700 && e.burst % 3 === 0) SND.whoosh(0.12, 0.09, 1500, 400); } } else { e.cool = rnd(1, 2.3); e.burst = d < 1700 && losClear(V3().copy(T1), P.pos, 2) ? 14 : 0; if (e.burst) e.cool = -0.01; if (e.fired && e.burst) { e.fired = false; e.burst = 0; e.cool = rnd(1.1, 2); } else e.fired = true; } } } }
    if (e.type === 'sam') { const u = e.g.userData; u.turret.rotation.y = damp(u.turret.rotation.y, Math.atan2(-(P.pos.z - e.pos.z), P.pos.x - e.pos.x) - e.g.rotation.y, 2, dt); e.cool -= dt * GAME.D.eRate; if (e.cool < 0 && can) { e.cool = 0.5; if (d < 3600 && d > 350 && MS.filter((m) => !m.friendly).length < 3 && losClear(V3(e.pos.x, e.pos.y + 7, e.pos.z), P.pos, 2)) { samLaunch(e.pos); e.cool = rnd(6, 9); } } }
    if (e.type === 'heli') { e.g.userData.rotor.rotation.y += dt * 30; e.g.userData.tail.rotation.z += dt * 40; const p = e.home ??= e.pos.clone(); T1.set(Math.sin(e.t * 0.5 + p.x) * 22, Math.sin(e.t * 0.8) * 5, Math.cos(e.t * 0.43) * 22).add(p); e.vel.subVectors(T1, e.pos).multiplyScalar(0.9); if (e.vel.length() > 40) e.vel.setLength(40); e.pos.addScaledVector(e.vel, dt); const yaw = Math.atan2(-(P.pos.z - e.pos.z), P.pos.x - e.pos.x); e.g.position.copy(e.pos); e.yaw = (e.yaw ?? yaw) + clamp(Math.atan2(Math.sin(yaw - (e.yaw ?? yaw)), Math.cos(yaw - (e.yaw ?? yaw))), -1.4 * dt, 1.4 * dt); e.g.rotation.set(0, e.yaw, -0.08 + Math.sin(e.t) * 0.04, 'YXZ'); e.cool -= dt * GAME.D.eRate; if (d < 1500 && can && e.cool < 0) { e.bt = (e.bt || 0) - dt; if (e.bt < 0) { e.bt = 0.1; e.n = (e.n || 0) + 1; shootAt(e, V3().copy(e.pos), 820, 0.022, 4.5); if (e.n > 11) { e.n = 0; e.cool = rnd(1.4, 2.6); } } } }
    if (e.type === 'fighter' || e.type === 'ace') flyEnemy(e, dt, d, can);
    if (!e.air && GAME.mode === 'strike' && e.s !== undefined && GAME.s - e.s > 5200 && d > 3500) rmEnemy(i);
  }
}
const samLaunch = (pos, o = {}) => { const p = V3(pos.x, pos.y + 6, pos.z); T1.subVectors(P.pos, p).normalize(); T1.y = Math.max(T1.y, 0.45); launch(p, T1.normalize(), false, P, 60, { v0: 90, ...o }); for (let i = 0; i < 10; i++) PT.add(p.x, p.y - 3, p.z, rnd(-14, 14), rnd(0, 6), rnd(-14, 14), rnd(1.5, 3), 2, rnd(6, 10), 0.6, 0.52, 0.45, 0.7, 0.2, 1.4); SND.whoosh(clamp(500 / p.distanceTo(P.pos), 0.05, 0.6), 1.8, 1600, 200); };
function flyEnemy(e, dt, d, can) {
  const n = nearestS(e.pos.x, e.pos.z, e.s ?? -1, 900); e.s = n.s; const p = pathAt(e.s), low = p.w < 300 && e.pos.y < 420 && n.d < p.w + 260; let sp = 265; const ace = e.type === 'ace';
  const rel = T1.subVectors(P.pos, e.pos), ahead = GAME.s - e.s; const goal = e.goal ??= V3();
  if (low || e.ai === 'canyon') { // stay inside the walls: follow the canyon, close on the player along it
    const a = pathAt(e.s + (e.rev ? -1 : 1) * 240), jx = Math.sin(e.t * 0.9 + e.jt) * Math.min(34, p.w * 0.35), yT = clamp(can ? P.pos.y + 12 * Math.sin(e.t * 0.7 + e.jt) : 90, 40, 330); goal.set(a.x - Math.sin(a.h) * jx - e.pos.x, yT - e.pos.y, a.z + Math.cos(a.h) * jx - e.pos.z); if (goal.y > 90) goal.y = 90; goal.normalize();
    if (ahead > 0) { if (d < 900 && losClear(V3().copy(e.pos), P.pos, 3)) goal.lerp(T2.copy(P.pos).addScaledVector(P.vel, d / 1100).sub(e.pos).normalize(), 0.75).normalize(); sp = P.v + clamp((d - 430) * 0.14, -55, 85); } else sp = P.v * (e.rev ? 0.9 : 0.93) + clamp((520 - d) * 0.1, -45, 45);
  } else { // open air: pursue with lead, break when the player is behind
    T2.copy(e.pos).sub(P.pos).normalize(); const tail = T2.dot(P.fwd) > 0.93 && d < 1300 && e.dir.dot(P.fwd) > -0.2; e.evade = (e.evade || 0) - dt; if (tail && e.evade < -2.2) { e.evade = rnd(1.6, 3); e.ev = V3(rnd(-1, 1), rnd(-0.35, 0.7), rnd(-1, 1)).cross(e.dir).normalize(); }
    if (e.evade > 0) goal.copy(e.dir).addScaledVector(e.ev, 1.3).normalize(); else if (d < 260 && e.dir.dot(rel) > 0) goal.copy(e.dir).addScaledVector(e.up, 0.8).normalize(); else goal.copy(P.pos).addScaledVector(P.vel, clamp(d / 1100, 0, 1.5)).sub(e.pos).normalize(); sp = ace ? 310 : 268;
    const b = GAME.arena; if (b) { const ox = e.pos.x - b.x, oz = e.pos.z - b.z, r = Math.hypot(ox, oz); if (r > b.r) goal.add(T3.set(-ox / r, 0, -oz / r).multiplyScalar(clamp((r - b.r) / 500, 0, 2))).normalize(); if (e.pos.y > 760) goal.y -= 0.5; }
  }
  for (const t of [0.7, 1.5, 2.6]) { T2.copy(e.pos).addScaledVector(e.dir, e.v * t); const c = T2.y - groundH(T2.x, T2.z); if (c < 38) { normalAt(T2.x, T2.z, T3); goal.addScaledVector(T3, 0.6 + (38 - c) / 60); goal.y += 0.7 / t; goal.normalize(); break; } }
  T2.copy(e.dir); rotToward(e.dir, goal, (ace ? 0.72 : 0.52) * (low ? 1.5 : 1) * dt); e.v = damp(e.v, sp, 0.9, dt); e.vel.copy(e.dir).multiplyScalar(e.v); e.pos.addScaledVector(e.vel, dt); const fl = groundH(e.pos.x, e.pos.z) + 14; if (e.pos.y < fl) e.pos.y = damp(e.pos.y, fl + 6, 9, dt);
  T3.subVectors(e.dir, T2).divideScalar(Math.max(dt, 1e-3)).multiplyScalar(e.v * 0.9); T3.y += 9.81; T3.normalize(); e.up.lerp(T3, 1 - Math.exp(-3.2 * dt)).normalize(); basisQ(e.dir, e.up, e.g.quaternion); e.g.position.copy(e.pos); const bs = clamp((e.v - 240) / 90, 0.25, 1); for (const f of e.g.userData.flame) f.scale.set(bs * rnd(0.85, 1.1), 1, 1);
  if (ace) { e.trail ??= getTrail({ life: 2.6, w0: 0.3, w1: 1.8, a: 0.5, c: [1.1, 0.5, 0.42] }); e.trail.push(T1.copy(e.pos).addScaledVector(e.dir, -10), GAME.time); }
  if (!can) return; e.cool -= dt * GAME.D.eRate; e.mcool -= dt * GAME.D.eRate; const f = e.dir.dot(T1.copy(P.pos).addScaledVector(P.vel, d / 1300).sub(e.pos).normalize());
  if (e.cool < 0 && d < 950 && f > 0.988) { e.bt = (e.bt || 0) - dt; if (e.bt < 0) { e.bt = 0.06; e.n = (e.n || 0) + 1; shootAt(e, V3().copy(e.pos).addScaledVector(e.dir, 11), 1150 + e.v * 0.5, 0.013, 5); if (e.n > (ace ? 24 : 14)) { e.n = 0; e.cool = rnd(1.4, 3); } } }
  if (e.mcool < 0 && d > 550 && d < 2800 && f > 0.93 && MS.filter((m) => !m.friendly).length < 2 && losClear(V3().copy(e.pos), P.pos, 2)) { e.mcool = ace ? rnd(6, 9) : rnd(10, 16); launch(V3().copy(e.pos).addScaledVector(e.up, -2), e.dir, false, P, e.v, { life: 7, vmax: 600, turn: 1.2 }); }
}
