// =============================================================== BOUNDS: the route has soft sides that cannot be crossed. Height is free
const BOUND = { side: 320, soft: 260, basin: 2300, survive: 2500, turn: 550, edge: 9700 };
const WALL = { s: 0, push: 0, o: V3() }; // s: last station on the route. push: how hard the side is turning the jet. o: outward direction
WALL.reset = (s) => { WALL.s = s; WALL.push = 0; };
// room left before the side, as a share of the strip where turning starts: 1 or more is free flight, 0 is the side itself
WALL.room = (x, z) => {
  const m = GAME.mode; let best = -1e9;
  const disc = (cx, cz, r, soft) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz), f = (r - d) / soft; if (f > best) { best = f; WALL.o.set(dx / Math.max(d, 1), 0, dz / Math.max(d, 1)); } };
  if (m === 'free') { const ax = Math.abs(x), az = Math.abs(z); best = (BOUND.edge - Math.max(ax, az)) / BOUND.turn; WALL.o.set(ax > az ? Math.sign(x) : 0, 0, ax > az ? 0 : Math.sign(z)); return best; }
  if (m === 'survive') { disc(BASIN[0].x, BASIN[0].z, BOUND.survive, BOUND.turn); return best; }
  // searched near the last station only, so a later part of the canyon close by does not count as the route
  const n = nearestS(x, z, WALL.s, 1600), end = m === 'strike' ? stage().end : 1e9; WALL.s = n.s; if (n.s <= end + 800) { const p = pathAt(n.s); disc(p.x, p.z, p.w + BOUND.side, BOUND.soft); }
  for (const q of BASIN) if (m === 'strike' ? q.s === end : q === BASIN[0]) disc(q.x, q.z, BOUND.basin, BOUND.turn);
  return best;
};
const _wq = new THREE.Quaternion();
WALL.step = (dt) => {
  WALL.push = Math.max(0, WALL.push - dt * 1.5); if (P.dead || GAME.over || GAME.mode === 'menu') return;
  const f = WALL.room(P.pos.x, P.pos.z); if (f >= 1) return; const o = WALL.o, most = clamp(f, -0.5, 1); // the share of the heading that may still point outwards
  // turn a level heading along the side; the aim point is turned a little more, so the jet banks into it by itself
  const swing = (v, lim) => { const h = Math.hypot(v.x, v.z); if (h < 0.02 * v.length()) return 0; const a = (v.x * o.x + v.z * o.z) / h; if (a <= lim) return 0; const t = v.z * o.x - v.x * o.z, p = pathAt(WALL.s), side = Math.abs(t) > 0.02 * h ? Math.sign(t) : Math.sign(Math.sin(p.h) * o.x - Math.cos(p.h) * o.z) || 1; return side * (Math.acos(clamp(lim, -1, 1)) - Math.acos(clamp(a, -1, 1))); };
  const turn = (v, a) => v.applyAxisAngle(Y1, -a); turn(P.aim, swing(P.aim, most - 0.12));
  const a = clamp(swing(P.vel, most), -2.6 * dt, 2.6 * dt); if (a) { turn(P.vel, a); _wq.setFromAxisAngle(Y1, -a); P.quat.premultiply(_wq); P.fwd.applyQuaternion(_wq); P.up.applyQuaternion(_wq); P.right.applyQuaternion(_wq); WALL.push = Math.min(1, WALL.push + Math.abs(a) * 1.2 + dt * 2); }
  // whatever is left is taken off here: nothing gets past the side
  if (f < 0) { const soft = GAME.mode === 'strike' || GAME.mode === 'race' ? BOUND.soft : BOUND.turn, d = Math.min(-f * soft, 420 * dt); P.pos.addScaledVector(o, -d); }
};
