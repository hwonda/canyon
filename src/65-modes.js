// =============================================================== MODES
const CS = path.cpS, km = (v) => (v / 1000).toFixed(1);
const at = (s, fn, cp) => GAME.trig.push({ s, fn, cp });
// the operation in four short stages. from: start, end: station of the basin, to: of the target when it is not there, quick: seconds under which time still pays
const STAGE = [
  { name: '레이더 기지', goal: '레이더 기지 파괴', from: 200, end: CS[6], quick: 150 },
  { name: '연료 기지', goal: '연료 기지 파괴', from: CS[7] + 700, end: CS[13], to: CS[13] - 420, quick: 150 },
  { name: '붉은 요새', goal: '지휘 벙커 파괴', from: CS[14] + 700, end: CS[19], quick: 140 },
  { name: '최종 기지', goal: '최종 기지 파괴', from: CS[19] - 2700, end: CS[19], quick: 150, air: true },
];
const stage = () => STAGE[GAME.stage - 1], startY = () => (GAME.mode === 'survive' ? 480 : GAME.mode === 'strike' && stage().air ? 240 : undefined); // low enough for the last base to show above the jet
const FIRST = () => !OPT.best.st?.some(Boolean);
function setupStrike() {
  // ground targets are placed up front; each side of the river is searched for flat ground
  let n = 0; const st = stage(), G = (t, s, side, lat, o) => { const e = putG(t, s, side, lat, o); if (e) n++; return e; }, R = (t, s, side) => { const e = putRim(t, s, side); if (e) n++; return e; };
  const convoy = (s, side, k, spd = 14) => { for (let i = 0; i < k; i++) { const lat = (q) => { const p = pathAt(q), c = p.w * lerp(0.15, 0.45, smooth(60, 150, p.w)) * Math.sin(q / 560 + 0.6 * Math.sin(q / 1700)); return c + side * 46; }; const p = pathAt(s + i * 34), l = lat(s + i * 34); const x = p.x - Math.sin(p.h) * l, z = p.z + Math.cos(p.h) * l; spawn('truck', V3(x, groundH(x, z), z), { path: true, s: s + i * 34, spd, latf: lat, h: p.h }); n++; } };
  const F = (ds, y, o) => { n++; return () => putFighter(GAME.s + ds, y, o); }, H = (ds, y, side) => { n++; return () => { const p = pathAt(GAME.s + ds); spawn('heli', V3(p.x - Math.sin(p.h) * side * 26, y, p.z + Math.cos(p.h) * side * 26), { s: GAME.s + ds }); }; };
  const base = (e) => { n++; GAME.boss = e; e.onDead = baseDown; };
  if (GAME.stage === 1) {
    convoy(2500, 1, 3); G('tank', 3300, -1, 90); G('tank', 3330, -1, 90); G('truck', 3360, -1, 100);
    G('radar', 5000, 1, 95, { hi: 90, flat: 0.93 }); G('aaa', 4850, 1, 80); G('aaa', 5150, -1, 80);
    G('boat', 7600, 1, 0, { lo: -9, hi: 0.5, flat: 0 }); G('aaa', 8800, 1, 55, { flat: 0.92 });
    G('aaa', 11300, -1, 45, { flat: 0.9 }); G('aaa', 13000, 1, 45, { flat: 0.9 }); G('sam', 15600, -1, 95);
    R('sam', 9800, 1); R('sam', 14200, -1);
    n--; base(G('station', CS[6] + 150, 1, 330)); G('aaa', CS[6] + 250, 1, 250); G('aaa', CS[6] - 60, 1, 420); G('sam', CS[6] + 420, 1, 300); G('truck', CS[6] + 60, 1, 270); G('truck', CS[6] + 60, 1, 290);
    at(300, () => radio('관제', '이글 1, 여기는 관제. 분지의 레이더 기지를 파괴하라. 능선 위로 올라가면 지대공 미사일에 노출된다.'));
    if (FIRST()) at(900, () => radio('관제', '벽과 지면에 붙어 날수록 애프터버너가 빨리 찬다.'));
    at(1500, () => radio('관제', '전방에 보급 차량과 연료 탱크. 기총과 미사일 사용을 허가한다.'));
    at(4000, () => radio('윙맨', '레이더 진지 확인. 대공포가 지키고 있다.'));
    at(6900, H(1500, 95, 1)); at(7000, H(1900, 80, -1)); at(7100, () => radio('윙맨', '적 헬기 두 대, 협곡 안에서 정지 비행 중.'));
    at(CS[3] - 400, () => radio('관제', '여기부터 좁아진다. 벽 간격 120미터. 속도를 조절해.'), true);
    const f1 = F(1300, 120, { ai: 'canyon' }); at(11800, () => { f1(); radio('윙맨', '적기가 앞에 있다. 꼬리를 물어!'); });
    const a = F(2300, 300, { back: true }), c = F(2500, 380, { back: true }); at(CS[5] + 800, () => { a(); c(); radio('관제', '레이더 기지가 보인다. 폭탄을 떨어뜨려라.'); }, true);
  } else if (GAME.stage === 2) {
    convoy(CS[8] - 600, 1, 4, 17); G('boat', CS[8] + 1200, 1, 0, { lo: -9, hi: 0.5, flat: 0 }); G('boat', CS[8] + 1330, 1, 0, { lo: -9, hi: 0.5, flat: 0 }); G('aaa', CS[9], 1, 65); G('aaa', CS[10] + 90, -1, 140); convoy(CS[10] + 900, -1, 3, 16); G('aaa', CS[11] + 100, 1, 50, { flat: 0.9 });
    { // flat ground that can be reached straight from the river, with no rock in between; pairs of tanks stand close enough to the pump house to take it with them
      const p = pathAt(st.to), x = p.x - Math.sin(p.h) * 430, z = p.z + Math.cos(p.h) * 430, put = (t, a, r) => { const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; n++; return spawn(t, V3(px, groundH(px, pz), pz), { h: a }); };
      base(spawn('depot', V3(x, groundH(x, z), z), { h: p.h })); for (let q = 0; q < 4; q++) for (const d of [-0.16, 0.16]) put('tank', q * 1.571 + 0.785 + d, 72);
      for (const [t, a, r] of [['aaa', 0.3, 210], ['aaa', 3.6, 220], ['radar', 5.2, 180], ['truck', 3.1, 120], ['truck', 3.4, 120]]) put(t, a, r);
    }
    at(st.from + 100, () => radio('관제', '철교 아래로 통과하라. 강변 도로에 수송대가 이동 중이다.'));
    { const a = F(-900, 110, { mcool: 11 }), c = F(-1200, 140, { mcool: 17 }); at(CS[9] + 600, () => { a(); c(); radio('윙맨', '6시 방향에 적기 2기! 감속해서 앞으로 보내.'); }); }
    at(CS[11] - 200, () => {}, true); at(CS[11] + 500, H(1500, 90, 1)); at(CS[11] + 700, H(1700, 70, -1));
    at(CS[12] + 800, () => radio('관제', '연료 기지 진입. 탱크는 연쇄 폭발한다. 폭탄(G)이 효과적이다.'), true); at(CS[13] - 900, F(2600, 350, { back: true, mcool: 12 }));
  } else if (GAME.stage === 3) {
    G('aaa', CS[15], 1, 45, { flat: 0.88 }); G('aaa', CS[16] - 500, -1, 40, { flat: 0.88 }); G('sam', CS[17], 1, 48, { flat: 0.88 }); G('aaa', CS[17] + 1400, -1, 45, { flat: 0.88 });
    base(spawn('bunker', V3(TARGET.x, groundH(TARGET.x, TARGET.z), TARGET.z), { h: pathAt(CS[19]).h + Math.PI }));
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.4, r = i % 2 ? 150 : 215, x = TARGET.x + Math.cos(a) * r, z = TARGET.z + Math.sin(a) * r; spawn(i % 2 ? 'aaa' : i === 4 ? 'radar' : 'sam', V3(x, groundH(x, z), z), { h: a }); n++; } for (let i = 0; i < 4; i++) { const x = TARGET.x - 95 + i * 26, z = TARGET.z + 105; spawn('tank', V3(x, groundH(x, z), z)); n++; }
    at(st.from + 100, () => radio('관제', '악마의 목구멍이다. 벽을 조심하고 끝까지 낮게 날아라.')); { const a = F(1200, 90, { ai: 'canyon' }), c = F(-1000, 110, {}); at(CS[15] + 700, a); at(CS[16] + 900, () => { c(); radio('윙맨', '뒤에 붙었다! 플레어(X)를 아끼지 마!'); }); }
    at(CS[17], () => {}, true); at(CS[18] + 1400, () => radio('관제', '붉은 요새가 보인다. 벙커는 장갑이 두껍다. 폭탄을 떨어뜨려라.'), true);
  } else {
    const b = BASIN[2], h = pathAt(st.from).h, mk = (type, a, y) => { const e = spawn(type, V3(b.x + Math.cos(a) * 1900, y, b.z + Math.sin(a) * 1900), { ai: 'dog', v: 290, cool: 2, mcool: rnd(4, 8), jt: rnd(6), s: b.s }); e.dir.set(-Math.cos(a), 0, -Math.sin(a)); return e; };
    const spot = (t, a, r) => { const x = TARGET.x + Math.cos(a) * r, z = TARGET.z + Math.sin(a) * r; return spawn(t, V3(x, groundH(x, z), z), { h: a }); };
    for (const a of [1, 4.2]) { const x = TARGET.x + Math.cos(a) * 170, z = TARGET.z + Math.sin(a) * 170; burn(V3(x, groundH(x, z) + 2, z), 7, 240); }
    base(spawn('core', V3(TARGET.x, groundH(TARGET.x, TARGET.z), TARGET.z), { h: pathAt(st.end).h + Math.PI })); for (const [t, a, q] of [['aaa', 0.4, 190], ['aaa', 3.6, 200]]) spot(t, a, q);
    for (const a of [-0.3, 0.6]) mk('fighter', h + a, 600).mcool = 9 + a * 5; n = 6;
    GAME.next = () => { // the escort is down or the base is badly hit: here comes the ace. The base alone decides the stage
      const ace = mk('ace', h + 2.2, 600); ace.hp = ace.max = 480; P.hp = Math.min(100, P.hp + 40); P.flare = 3; radio('관제', '붉은 늑대가 나타났다!'); radio('붉은 늑대', '내 하늘에서 살아 나갈 생각은 버려라.'); SND.beep(110, 0.7, 0.18, 'sawtooth');
      ace.onDead = () => { P.hp = Math.min(100, P.hp + 40); P.msl = 6; P.bomb = 2; if (!GAME.boss.dead) radio('관제', '붉은 늑대 격추! 이제 최종 기지를 폭파하라.'); };
    };
    at(0, () => radio('관제', '최종 기지가 보인다. 적 전투기를 조심하며 폭파하라.'));
  }
  GAME.total = n; GAME.objective = st.goal; GAME.sect = `STAGE ${GAME.stage}  ${_t(st.name)}`; GAME.sectT = 4;
}
// the base is gone: the stage is won
function baseDown(e) {
  const p0 = e.pos.clone(); GAME.slowT = 1.6; GAME.win = 1.6; P.inv = 9; for (let i = 0; i < 9; i++) setTimeout(() => { if (GAME.mode !== 'strike' || GAME.boss !== e) return; const p = V3(p0.x + rnd(-45, 45), p0.y + 2, p0.z + rnd(-45, 45)); explode(p, rnd(2.5, 5), { ground: true }); SND.boom(p, 1); }, 200 + i * 230); burn(p0, 9, 90);
  radio('관제', '표적 파괴 확인. 임무 완료, 귀환하라.');
}
function setupSurvive() { GAME.wave = 0; GAME.waveT = 3; GAME.total = 0; GAME.objective = '적기를 막아내십시오'; radio('관제', '분지 상공을 사수하라. 적기가 물결처럼 몰려온다.'); }
function stepSurvive(dt) {
  if (E.some((e) => !e.dead)) return; GAME.waveT -= dt; if (GAME.waveT > 0) return; GAME.waveT = 5; const w = ++GAME.wave; if (w > 1) { P.hp = Math.min(100, P.hp + 35); P.msl = 6; P.bomb = 2; P.flare = 3; addScore(300 * w, _t('{0}차 공격 격퇴', w - 1), false, '#ffd27a'); }
  const b = BASIN[0], nF = Math.min(7, 1 + Math.ceil(w * 0.8)), nH = w % 2 === 0 ? Math.min(4, 1 + (w >> 1)) : 0; for (let i = 0; i < nF; i++) { const a = rnd(6.28), e = spawn('fighter', V3(b.x + Math.cos(a) * 1900, rnd(560, 680), b.z + Math.sin(a) * 1900), { ai: 'dog', v: 280, jt: rnd(6), cool: rnd(2, 5), mcool: rnd(4, 14), s: b.s }); e.dir.set(-Math.cos(a), 0, -Math.sin(a)); }
  for (let i = 0; i < nH; i++) { const p = pathAt(b.s - 500 + i * 330); spawn('heli', V3(p.x + rnd(-90, 90), rnd(80, 200), p.z + rnd(-90, 90))); } if (w % 4 === 0) { const e = spawn('ace', V3(b.x - 1700, 620, b.z), { ai: 'dog', v: 300, jt: 0, cool: 3, mcool: 5, s: b.s }); e.dir.set(1, 0, 0); radio('관제', '붉은 늑대가 나타났다!'); } else radio('관제', nH ? _t('{0}차 공격. 전투기 {1}기, 헬기 {2}대.', w, nF, nH) : _t('{0}차 공격. 전투기 {1}기.', w, nF));
}
// ---- race: gates down the first canyon, with a ghost of the best run
const GATES = []; const gateM = (c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const GM = { on: gateM([6, 3, 0.7]), next: gateM([0.9, 0.95, 1]), done: gateM([0.3, 2.2, 0.9]) }; let ghost = null;
function setupRace() {
  const g = new THREE.TorusGeometry(30, 1.3, 8, 6), end = CS[6] - 200; for (let s = 1100, i = 0; s < end; s += 640, i++) { const p = pathAt(s), y = clamp(62 + 34 * Math.sin(i * 1.3), 34, 105), lat = Math.min(24, p.w * 0.25) * Math.sin(i * 2.1); const m = new THREE.Mesh(g, GM.next); m.position.set(p.x - Math.sin(p.h) * lat, y, p.z + Math.cos(p.h) * lat); m.rotation.y = -p.h + Math.PI / 2; scene.add(m); GATES.push({ m, p: m.position, d: V3(Math.cos(p.h), 0, Math.sin(p.h)), s, st: 0 }); }
  GAME.gate = 0; GAME.miss = 0; GAME.rec = []; GAME.recT = 0; GAME.count = 3.2; GAME.total = GATES.length; GAME.objective = '관문을 통과해 최단 시간에 도달'; const r = OPT.best.raceGhost; if (r && !ghost) { ghost = MODEL.fighter(); const gm = new THREE.MeshBasicMaterial({ color: 0x63c8ff, transparent: true, opacity: 0.28, depthWrite: false, fog: false }); ghost.traverse((o) => { if (o.isMesh) o.material = gm; }); } if (ghost) { scene.add(ghost); ghost.visible = false; }
}
function stepRace(dt) {
  if (GAME.count > 0) { const c0 = Math.ceil(GAME.count); GAME.count -= dt; if (Math.ceil(GAME.count) !== c0) SND.beep(GAME.count > 0 ? 660 : 1320, GAME.count > 0 ? 0.12 : 0.4, 0.1); if (GAME.count <= 0) GAME.t = 0; return; }
  const g = GATES[GAME.gate]; GATES.forEach((q, i) => { q.m.material = i < GAME.gate ? GM.done : i === GAME.gate ? GM.on : GM.next; q.m.visible = i >= GAME.gate - 1 && i < GAME.gate + 5; q.m.scale.setScalar(i === GAME.gate ? 1 + 0.04 * Math.sin(GAME.time * 8) : 1); });
  if (g && !P.dead) { const a = T1.subVectors(P.pos, g.p).dot(g.d); if (a > 0) { const lat = T1.addScaledVector(g.d, -a).length(); if (lat < 34) { P.boost = Math.min(100, P.boost + 30); SND.beep(990, 0.08, 0.08, 'triangle'); SND.beep(1480, 0.12, 0.07, 'triangle', 0.06); feed('관문 통과', 0, '#ffd27a'); } else { GAME.miss++; feed('관문 놓침  +2초', 0, '#ff6b5a'); SND.beep(180, 0.3, 0.12); } GAME.gate++; if (GAME.gate >= GATES.length) return finish(true); } }
  GAME.recT -= dt; if (GAME.recT <= 0) { GAME.recT += 0.1; const r = (v, k) => Math.round(v * k) / k; GAME.rec.push(r(P.pos.x, 10), r(P.pos.y, 10), r(P.pos.z, 10), r(P.quat.x, 1000), r(P.quat.y, 1000), r(P.quat.z, 1000), r(P.quat.w, 1000)); }
  const G = OPT.best.raceGhost; if (ghost && G) { const f = GAME.t * 10, i = Math.floor(f) * 7; if (i + 14 <= G.length) { ghost.visible = true; ghost.position.set(G[i], G[i + 1], G[i + 2]).lerp(T2.set(G[i + 7], G[i + 8], G[i + 9]), f % 1); ghost.quaternion.set(G[i + 3], G[i + 4], G[i + 5], G[i + 6]).slerp(QA.set(G[i + 10], G[i + 11], G[i + 12], G[i + 13]), f % 1); if (ghost.position.distanceTo(P.pos) < 14) ghost.visible = false; } else ghost.visible = false; }
}
function clearRace() { while (GATES.length) scene.remove(GATES.pop().m); if (ghost) scene.remove(ghost); ghost = null; }

// ---------------------------------------------------------------- start / progress / finish
const START = { strike: () => stage().from, race: 200, survive: () => BASIN[0].s - 1500, free: 200, menu: 1200 };
function startMode(mode) {
  clearWorld(); clearRace(); Object.assign(GAME, { mode, state: 'play', paused: false, t: 0, slow: 1, slowT: 0, score: 0, combo: 0, comboT: 0, best: 0, kills: 0, shots: 0, hits: 0, deaths: 0, dmgTaken: 0, sMax: 0, feed: [], radio: [], trig: [], over: null, near: 0, expo: 0, total: 0, boss: null, arena: null, D: DIFF[OPT.diff], topV: 0, minAgl: 999, wave: 0, sect: '', sectT: 0, objective: '', hint: 0, win: 0, next: null, stage: mode === 'strike' ? clamp(+OPT.stage || 1, 1, 4) : 0 });
  P.boost = 70; const s = typeof START[mode] === 'function' ? START[mode]() : START[mode]; resetPlayer(s, startY()); GAME.s = GAME.sMax = s; POST.dmgT = 0; trauma = 0; CAM.shot = null;
  if (mode === 'strike') setupStrike(); else if (mode === 'race') setupRace(); else if (mode === 'survive') setupSurvive(); else if (mode === 'free') GAME.objective = '자유 비행';
  GAME.trig.sort((a, b) => a.s - b.s);
}
// a crash ends a flight that has a score, so it can go on the ranking at once; race and free flight have none yet and start again from the beginning
function retry() { const m = GAME.mode; startMode(m); if (m === 'race') GAME.count = 1.2; RANK.start(m); POST.fade = 1; }
const underDone = new Set();
function stepMode(dt) {
  if (GAME.mode === 'menu') return autopilot(55);
  if (GAME.over) return autopilot(GAME.mode === 'survive' ? 300 : 160);
  if (!P.dead && !(GAME.count > 0)) GAME.t += dt; GAME.comboT -= dt; if (GAME.comboT <= 0) GAME.combo = 0;
  const n = nearestS(P.pos.x, P.pos.z, GAME.s, 1600); if (n.d < 2400) GAME.s = n.s; else { const m = nearestS(P.pos.x, P.pos.z); GAME.s = m.s; } GAME.off = n.d;
  let b = null; for (const q of BASIN) if (Math.hypot(P.pos.x - q.x, P.pos.z - q.z) < 2300) b = q; GAME.arena = b ? { x: b.x, z: b.z, r: 1250 } : null;
  if (GAME.win > 0 && (GAME.win -= dt) <= 0) return finish(true);
  if (GAME.next && !P.dead && !(GAME.win > 0) && (!E.some((e) => !e.dead && e.air) || GAME.boss.hp < GAME.boss.max * 0.45)) { const f = GAME.next; GAME.next = null; f(); }
  if (GAME.mode === 'strike') { if (GAME.s > GAME.sMax && GAME.s - GAME.sMax < 4000) GAME.sMax = GAME.s; while (GAME.trig.length && GAME.trig[0].s <= GAME.sMax) { const t = GAME.trig.shift(); if (t.cp) { P.hp = Math.min(100, P.hp + 40); P.msl = 6; P.bomb = 2; } t.fn(); } }
  GAME.sectT -= dt; if (GAME.mode === 'race') stepRace(dt); if (GAME.mode === 'survive') stepSurvive(dt);
  // flying under arches and bridges
  for (const a of PIECES) { const dx = P.pos.x - a.x, dz = P.pos.z - a.z, f = dx * Math.cos(a.h) + dz * Math.sin(a.h); if (a.pf !== undefined && a.pf * f < 0 && Math.abs(f) < 60 && Math.abs(-dx * Math.sin(a.h) + dz * Math.cos(a.h)) < a.half && P.pos.y < a.top && !P.dead) { addScore(a.kind === 'arch' ? 300 : 400, _t('{0} 아래 통과', _t(a.name)), GAME.mode === 'strike', '#ffd27a'); P.boost = Math.min(100, P.boost + 25); SND.beep(990, 0.08, 0.05, 'triangle'); } a.pf = f; }
  // radar ceiling: above the rim every battery on the plateau can see you
  const lim = GAME.arena ? 780 : 490; if (GAME.mode === 'strike' && !P.dead) { const up = P.pos.y > lim; GAME.expo = clamp(GAME.expo + (up ? dt / 3 : -dt / 1.5)); if (up && GAME.expo > 0.3) SND.say('Altitude', 5); if (GAME.expo >= 1) { GAME.expo = 0.45; const a = Math.atan2(P.vel.z, P.vel.x) + rnd(-0.7, 0.7), x = P.pos.x + Math.cos(a) * 2300, z = P.pos.z + Math.sin(a) * 2300; samLaunch(V3(x, groundH(x, z), z), { vmax: 640, turn: 1.35 }); radio('관제', '레이더에 포착됐다. 협곡 안으로 내려가!', 2.5); } } else GAME.expo = 0;
  WALL.step(dt);
  if (P.dead > 1 && !(GAME.win > 0)) return GAME.mode === 'survive' || GAME.mode === 'strike' ? finish(false) : retry(); // a base already hit still counts
  // ground proximity voice
  if (!P.dead && GAME.D.assist < 1) { T1.copy(P.pos).addScaledVector(P.vel, 1.3); if (T1.y < groundH(T1.x, T1.z) - 8 && P.fwd.y < 0.05) { GAME.pull = 0.4; SND.say('Pull up. Pull up', 5); } } GAME.pull = Math.max(0, (GAME.pull || 0) - dt);
}
function autopilot(h) { const n = nearestS(P.pos.x, P.pos.z, GAME.s, 1500); GAME.s = n.s; if (GAME.s > path.len - 2600 || n.d > 1500) { if (GAME.mode === 'menu') { resetPlayer(1200); CAM.shot = null; } } const a = pathAt(GAME.s + 300), t = GAME.time; P.aim.set(a.x - P.pos.x, Math.max(groundH(a.x, a.z), 5) + h + 18 * Math.sin(t * 0.35) - P.pos.y, a.z - P.pos.z).normalize(); IN.mouse = true; IN.pitch = IN.roll = IN.yaw = 0; IN.gun = IN.brake = false; IN.boost = GAME.mode === 'menu' && (MENU.sel === 'race' || Math.sin(t * 0.22) > 0.55); }
function finish(win) {
  if (GAME.over) return; const acc = GAME.shots ? GAME.hits / GAME.shots : 0, R = { win, mode: GAME.mode, t: GAME.t, why: P.why }; GAME.over = R; SND.lock(0); SND.gun(0); IN.gun = false;
  if (GAME.mode === 'strike') { const q = 55 * Math.min(1, GAME.kills / (GAME.total * 0.55)) + 25 * clamp(1 - GAME.dmgTaken / 160) + 20 * clamp((stage().quick - GAME.t) / 60); R.rank = !win ? 'F' : q >= 86 ? 'S' : q >= 72 ? 'A' : q >= 55 ? 'B' : 'C'; if (win) { const b = Math.round(Math.max(0, stage().quick - GAME.t) * GAME.D.mult) * 10; GAME.score += b; } R.rows = [['점수', GAME.score.toLocaleString(LANG.num)], ['임무 시간', fmtT(GAME.t)], ['격파', `${GAME.kills} / ${GAME.total}`], ['최고 연쇄', _t('{0}회', GAME.best)], ['기총 명중률', `${Math.round(acc * 100)}%`]]; R.val = GAME.score; R.stage = GAME.stage; const B = (OPT.best.st ??= []), Q = (OPT.best.sr ??= []), k = R.stage - 1, L = 'CBAS'; R.best = GAME.score > (B[k] || 0); if (R.best) B[k] = GAME.score; if (win && !(L.indexOf(Q[k]) >= L.indexOf(R.rank))) Q[k] = R.rank; if (win) { const o = [1, 2, 3, 4].map((v) => (k + v) % 4), n = o.filter((v) => v > k && !Q[v])[0] ?? o.find((v) => !Q[v]) ?? o[0]; OPT.stage = String(n + 1); } }
  else if (GAME.mode === 'race') { const T = R.T = GAME.t + GAME.miss * 2; R.rank = T < 62 ? 'S' : T < 70 ? 'A' : T < 82 ? 'B' : 'C'; R.rows = [['기록', fmtT(T, 2)], ['놓친 관문', `${GAME.miss} / ${GATES.length}`], ['최고 속도', `${Math.round(GAME.topV * 3.6)} km/h`], ['이전 최고', OPT.best.race ? fmtT(OPT.best.race, 2) : _t('없음')]]; R.best = !OPT.best.race || T < OPT.best.race; if (R.best) { OPT.best.race = T; OPT.best.raceGhost = GAME.rec; } }
  else { R.rank = GAME.wave > 9 ? 'S' : GAME.wave > 6 ? 'A' : GAME.wave > 3 ? 'B' : 'C'; R.rows = [['점수', GAME.score.toLocaleString(LANG.num)], ['버틴 공격', _t('{0}차', Math.max(0, GAME.wave - 1))], ['격추', _t('{0}기', GAME.kills)], ['생존 시간', fmtT(GAME.t)], ['최고 연쇄', _t('{0}회', GAME.best)]]; R.best = GAME.score > (OPT.best.survive || 0); if (R.best) OPT.best.survive = GAME.score; }
  store.save(); if (P.dead) { resetPlayer(GAME.s, 320); } setTimeout(() => showResult(R), win ? 900 : 300);
}
const fmtT = (s, d = 0) => (s = d ? s : Math.floor(s)) >= 0 && `${Math.floor(s / 60)}:${(s % 60).toFixed(d).padStart(d ? 3 + d : 2, '0')}`;
