// =============================================================== BOUNDS: leaving the route starts a countdown; when it runs out the jet is put back where it left
const BOUND = { t: 10, wide: 650, basin: 2600, survive: 2900, edge: 9900, top: 2600 };
const RET = { s: 0, out: false, t: BOUND.t, blink: 0, side: 1, p: V3() }; // s: last station inside the route. p: the point the arrow leads to
RET.reset = (s) => { RET.s = s; RET.out = false; RET.t = BOUND.t; };
RET.step = (dt) => {
  RET.blink = Math.max(0, RET.blink - dt * 1.6); if (P.dead || GAME.over || GAME.mode === 'menu') { RET.out = false; return; }
  const m = GAME.mode, x = P.pos.x, z = P.pos.z, b = BASIN[0], slack = RET.out ? 0.94 : 1; let out = P.out;
  if (m === 'survive') out ||= Math.hypot(x - b.x, z - b.z) > BOUND.survive * slack;
  else { // searched near the last good station only, so cutting across to a later part of the canyon still counts as leaving
    const g = m === 'strike' && GAME.boss?.base ? GAME.boss.pos : null, near = !!g && RET.s > stage().end - 4500 && Math.hypot(x - g.x, z - g.z) < BOUND.basin * slack, n = nearestS(x, z, RET.s, 1600), free = near || n.d < (pathAt(n.s).w + BOUND.wide) * slack || BASIN.some((q) => Math.abs(q.s - RET.s) < 4500 && Math.hypot(x - q.x, z - q.z) < BOUND.basin * slack), past = m === 'strike' && !near && n.s > stage().end + 800 && !BASIN.some((q) => q.s === stage().end && Math.hypot(x - q.x, z - q.z) < BOUND.basin * slack);
    if (m === 'free') { if (!out) RET.s = nearestS(x, z).s; } else if (!out && free && !past) RET.s = n.s; else out = true;
  }
  if (!out) { RET.out = false; RET.t = Math.min(BOUND.t, RET.t + dt * 2); return; } // comes back slowly: skimming the border does not buy a fresh countdown
  if (!RET.out) { RET.out = true; SND.say('Return to the combat area', 6); }
  if (m === 'survive') RET.p.set(b.x, 480, b.z); else if (m === 'strike' && RET.s > stage().end - 1500) { const q = BASIN.find((k) => k.s === stage().end); if (GAME.boss?.base) RET.p.copy(GAME.boss.pos).setY(GAME.boss.pos.y + 120); else RET.p.set(q.x, 480, q.z); } else { const a = pathAt(Math.min(path.len - 800, RET.s + 250)); RET.p.set(a.x, groundH(a.x, a.z) + 120, a.z); }
  const c = Math.ceil(RET.t); RET.t -= dt; if (Math.ceil(RET.t) !== c) SND.beep(RET.t < 3 ? 880 : 620, 0.09, 0.09); if (RET.t <= 0) RET.back();
};
RET.back = () => { // no crash and no penalty, but no fresh hull or weapons either
  const keep = { hp: P.hp, msl: P.msl, bomb: P.bomb, flare: P.flare, boost: P.boost }; resetPlayer(GAME.mode === 'survive' ? START.survive() : GAME.mode === 'strike' ? Math.min(RET.s, (stage().to ?? stage().end) - 1800) : RET.s, startY()); Object.assign(P, keep); P.out = false; RET.blink = 1; feed('경로로 되돌렸습니다', 0, '#ffd27a');
};
// countdown, arrow and marker; y: the free line under the other warnings
RET.draw = (cx, cy, y, S, tc) => {
  if (RET.blink > 0) { hx.globalAlpha = RET.blink; hx.fillStyle = '#140a06'; hx.fillRect(0, 0, HW, HH); hx.globalAlpha = 1; } if (!RET.out || P.dead) return;
  const k = 1 - RET.t / BOUND.t, g = hx.createRadialGradient(HW / 2, HH / 2, Math.min(HW, HH) * 0.38, HW / 2, HH / 2, Math.hypot(HW, HH) * 0.56); g.addColorStop(0, 'rgba(70,10,4,0)'); g.addColorStop(1, `rgba(70,10,4,${0.45 + 0.5 * k})`); hx.fillStyle = g; hx.fillRect(0, 0, HW, HH);
  const hot = RET.t < 3, col = hot ? COL.r : COL.a, n = String(Math.max(1, Math.ceil(RET.t)));
  const name = _t(GAME.mode === 'strike' || GAME.mode === 'race' ? '경로 이탈' : '작전 구역 이탈');
  if (tc) { txt(name + '  ' + n, cx, y, 23, hot ? COL.r : COL.a, 'center'); if (!GAME.threat) txt('화살표를 따라 돌아가십시오', cx, y + 20 * S, 14, COL.w, 'center'); } // one line: the sight is close below on a phone
  else { txt(name, cx, y, 28, COL.r, 'center'); txt('화살표를 따라 돌아가십시오', cx, y + 22 * S, 16, COL.w, 'center'); txt(n, cx, y + 73 * S, 52 * (1 + 0.6 * Math.max(0, RET.t % 1 - 0.8)), col, 'center'); }
  const q = scr(RET.p), d = P.pos.distanceTo(RET.p), away = ltr(d > 995 ? km(d) + ' km' : Math.round(d) + ' m'), v = T1.copy(RET.p).applyMatrix4(camera.matrixWorldInverse), seen = !q.b && q.x > 40 && q.x < HW - 40 && q.y > 40 && q.y < HH - 40;
  if (seen) { const r = 11 * S; ln([[q.x, q.y - r], [q.x + r, q.y], [q.x, q.y + r], [q.x - r, q.y], [q.x, q.y - r]], COL.a, 2.6); txt(away, q.x, q.y + r + 17 * S, 14, COL.a, 'center'); }
  if (seen && Math.hypot(q.x - cx, q.y - cy) < 150 * S) return; // pointing at it already
  if (!q.b || Math.abs(v.x) > 60) RET.side = v.x < 0 ? -1 : 1; // behind: plainly left or right, the way to turn
  const a = q.b ? (RET.side < 0 ? Math.PI : 0) : Math.atan2(-v.y, v.x), R = (tc ? 92 : 135) * S + Math.sin(GAME.time * 7) * 5 * S; hx.save(); hx.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); hx.rotate(a); hx.beginPath(); hx.moveTo(26 * S, 0); hx.lineTo(-12 * S, 19 * S); hx.lineTo(-4 * S, 0); hx.lineTo(-12 * S, -19 * S); hx.closePath(); hx.lineWidth = 4 * S; hx.lineJoin = 'round'; hx.strokeStyle = 'rgba(16,8,4,.6)'; hx.stroke(); hx.fillStyle = COL.a; hx.fill(); hx.restore();
  if (!seen) { txt(away, cx + Math.cos(a) * R, cy + Math.sin(a) * R + 38 * S, 14, COL.a, 'center'); }
};
