// =============================================================== INPUT
const keys = new Set(); const UI = { open: null, hideHud: false, busy: false };
const playing = () => GAME.state === 'play' && !GAME.paused && !GAME.over;
const lockMouse = () => { if (TOUCH.on) return TOUCH.full(); try { const p = canvas.requestPointerLock?.({ unadjustedMovement: true }); p?.catch?.(() => { try { canvas.requestPointerLock()?.catch?.(() => {}); } catch (e) { /* not allowed yet */ } }); } catch (e) { /* not allowed yet */ } };
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && playing()) pause(true); });
addEventListener('mousemove', (e) => { if (TOUCH.on || !playing() || P.dead || Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return; if (P.guide && (GAME.count > 0 || performance.now() - P.g0 < 700)) return; if (P.guide && (P.gm += Math.abs(e.movementX) + Math.abs(e.movementY)) < 40) return; P.guide = false; IN.mouse = true; const k = 0.00135 * OPT.sens * (camera.fov / 65); T1.set(1, 0, 0).applyQuaternion(camera.quaternion); T2.set(0, 1, 0).applyQuaternion(camera.quaternion); if (IN.back) return;
  P.aim.applyAxisAngle(T2, -e.movementX * k).applyAxisAngle(T1, -e.movementY * k * (OPT.flip ? -1 : 1)); const a = Math.acos(clamp(P.aim.dot(P.fwd), -1, 1)), m = CAM.mode === 2 ? 0.5 : 0.62; if (a > m) { T1.copy(P.fwd); P.aim.copy(rotToward(T1, P.aim, m)); } P.aim.normalize(); });
addEventListener('mousedown', (e) => { if (TOUCH.on || !playing() || e.target !== canvas) return; if (!document.pointerLockElement) { lockMouse(); } if (e.button === 0) keys.add('LMB'); if (e.button === 2) IN.msl = true; });
addEventListener('mouseup', (e) => { if (e.button === 0) keys.delete('LMB'); }); addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('keydown', (e) => {
  if (e.target.id === 'reg-name' && e.code !== 'Escape') return; // typing a name
  if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code) && playing()) e.preventDefault(); if (e.repeat) return;
  if (UI.map) { if (e.code === 'Escape' || e.code === 'KeyN') { e.preventDefault(); closeMap(); } return; } if (e.code === 'KeyN' && playing()) return openMap();
  if (e.code === 'Escape') { if (UI.open) return closeSheet(); if (GAME.state === 'play' && !GAME.over) pause(!GAME.paused); return; } if (e.code === 'KeyM') { AUDIO.setMuted(!AUDIO.muted); feed(AUDIO.muted ? '소리 끔' : '소리 켬'); return; }
  if (e.code === 'Space' && GAME.state === 'play' && !GAME.over && !UI.open) { const f = document.activeElement; if (!GAME.paused || !f || f === document.body || f.id === 'resume') { e.preventDefault(); pause(!GAME.paused); return; } } // on another button of the pause screen it presses that button
  if (MENU.key(e) || !playing()) return; keys.add(e.code); if (e.code === 'KeyF') IN.msl = true; if (e.code === 'KeyG') IN.bomb = true; if (e.code === 'KeyX') IN.flare = true; if (e.code === 'KeyR' || e.code === 'Tab') IN.next = true; if (e.code === 'KeyC') { CAM.mode = (CAM.mode + 1) % 3; CAM.init = false; feed(_t('시점: {0}', _t(CAMN[CAM.mode]))); }
});
addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'Space' && e.target.id === 'resume') e.preventDefault(); }); addEventListener('blur', () => { keys.clear(); if (playing() && !QS.has('dev')) pause(true); });
const padPrev = {};
function readInput(dt) {
  if (GAME.mode === 'menu' || GAME.over || UI.bot) return; const K = (...a) => a.some((k) => keys.has(k)) ? 1 : 0, iv = OPT.flip ? -1 : 1; // up climbs on every device; the setting turns all of them over
  IN.pitch = (K('ArrowUp') - K('ArrowDown')) * iv; IN.roll = K('KeyD', 'ArrowRight') - K('KeyA', 'ArrowLeft'); IN.yaw = 0; IN.boost = !!K('KeyW', 'ShiftLeft', 'ShiftRight'); IN.brake = !!K('KeyS', 'KeyQ'); IN.gun = !!K('LMB', 'KeyE'); IN.back = !!K('KeyB');
  const g = [...(navigator.getGamepads?.() || [])].find((p) => p && p.connected && p.mapping === 'standard'); if (g) { const dz = (v) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86), b = (i) => g.buttons[i]?.value > 0.4, edge = (i) => { const n = b(i), r = n && !padPrev[i]; padPrev[i] = n; return r; }, r = dz(g.axes[0]), p = dz(g.axes[1]);
    if (r || p) { IN.roll = r; IN.pitch = -p * iv; IN.mouse = false; } if (b(7)) IN.gun = true; if (b(5)) IN.boost = true; if (b(4)) IN.brake = true; if (b(10) || b(6)) IN.back = true; if (edge(0)) IN.msl = true; if (edge(1)) IN.bomb = true; if (edge(2)) IN.flare = true; if (edge(3)) IN.next = true; if (edge(9)) pause(true); if (edge(8)) { CAM.mode = (CAM.mode + 1) % 3; CAM.init = false; } }
  TOUCH.read(dt);
}

// =============================================================== SCREENS
const show = (id) => ['title', 'pause', 'result'].forEach((k) => ($(k).hidden = k !== id));
function pause(on) { if (GAME.state !== 'play' || GAME.over || on === GAME.paused) return; GAME.paused = on; keys.clear(); TOUCH.clear(); show(on ? 'pause' : null); $('pause-obj').textContent = _t(GAME.objective); if (on) { SND.gun(0); SND.lock(0); document.exitPointerLock?.(); $('resume').focus(); } else { closeSheet(); lockMouse(); AUDIO.ctx?.resume?.(); } }
// full-screen map: stops the game while it is open, then goes back to whatever was there before (flight, or the pause screen)
function openMap() { if (GAME.state !== 'play' || GAME.over || UI.map) return; UI.map = { resume: !GAME.paused, armed: false }; GAME.paused = true; keys.clear(); TOUCH.clear(); SND.gun(0); SND.lock(0); document.exitPointerLock?.(); $('map').hidden = false; drawBigMap(); }
function closeMap() { const m = UI.map; if (!m) return; UI.map = null; $('map').hidden = true; if (m.resume) { GAME.paused = false; lockMouse(); AUDIO.ctx?.resume?.(); } }
addEventListener('pointerdown', (e) => { const m = UI.mini; if (!TOUCH.on || !m || !playing() || Math.hypot(e.clientX - m.x, e.clientY - m.y) > m.r * 1.15) return; e.preventDefault(); e.stopPropagation(); openMap(); }, true);
$('map').addEventListener('pointerdown', () => { if (UI.map) UI.map.armed = true; }); $('map').addEventListener('click', (e) => { e.stopPropagation(); if (UI.map?.armed || e.detail === 0) closeMap(); }); // the tap that opened the map must not close it as well
addEventListener('resize', () => { if (UI.map) requestAnimationFrame(drawBigMap); });
function openSheet(id) { closeSheet(); UI.open = id; $(id).hidden = false; syncOpts(); if (id === 'help') HELP.draw(); if (id === 'ranks') RANK.open(); $(id).querySelector(id === 'help' ? 'h2' : 'button')?.focus(); } function closeSheet() { if (UI.open) $(UI.open).hidden = true; UI.open = null; }
const wake = async () => { AUDIO.vol = OPT.vol; await AUDIO.init(); SND.init(); };
function begin(mode) { wake(); show(null); closeSheet(); POST.fade = 1; IN.mouse = true; UI.last = mode; startMode(mode); RANK.start(mode); lockMouse(); document.activeElement?.blur(); }
function toMenu() { GAME.mode = 'menu'; clearWorld(); clearRace(); Object.assign(GAME, { state: 'menu', paused: false, over: null, radio: [], feed: [], trig: [], slowT: 0, arena: null, count: 0, near: 0 }); GAME.s = 1200; resetPlayer(1200); CAM.shot = null; POST.fade = 1; POST.dmgT = 0; document.exitPointerLock?.(); syncBest(); show('title'); MENU.open(); }
function showResult(R) { if (GAME.over !== R) return; document.exitPointerLock?.(); $('r-title').textContent = (R.stage ? `STAGE ${R.stage}  ` : '') + _t(R.mode === 'strike' ? (R.win ? '임무 완료' : R.why === 'rock' ? '지형 충돌' : '격추당함') : R.mode === 'race' ? '완주' : '전투 종료'); $('r-sub').textContent = _t(R.best ? '새로운 최고 기록입니다.' : '수고하셨습니다.'); $('r-rank').textContent = R.rank; $('r-rank').className = R.rank; $('r-rows').replaceChildren(...R.rows.flatMap(([a, b]) => { const t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = _t(a); d.textContent = b; return [t, d]; })); const nx = R.stage && R.win && R.stage < 4; $('next').hidden = !nx; $('again').className = nx ? 'text' : 'big'; const hd = GAME.diff0 !== 'hard' && (R.mode === 'survive' ? R.best : R.win); $('harder').hidden = !hd; $('harder').textContent = _t(R.mode === 'race' ? '어려움으로 도전' : '어려움으로 도전 (점수 5배)'); show('result'); UI.resAt = performance.now(); $(nx ? 'next' : 'again').focus(); RANK.result(R); }
const DN = { easy: '기총과 플레어가 저절로 나가고 미사일은 무제한입니다. 애프터버너가 아주 빨리 차고, 기체가 잘 돌며 벽을 알아서 피합니다. 받는 피해도 크게 줄어듭니다. 점수 0.2배.', normal: '표적이 조준선 가까이 오면 기총이 저절로 나갑니다. 애프터버너와 무기가 빨리 찹니다. 벽을 피하도록 도와주지만 정면으로 부딪치면 추락합니다. 점수 1배.', hard: '보조 없이 직접 조종하고 직접 쏩니다. 점수 5배.' };
function syncOpts() { document.documentElement.classList.toggle('flip', !!OPT.flip); document.querySelectorAll('[data-opt]').forEach((n) => { const k = n.dataset.opt; if (n.classList.contains('seg')) n.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === OPT[k])); else if (n.type === 'checkbox') n.checked = OPT[k]; else n.value = OPT[k]; }); $('diff-note').textContent = _t(DN[OPT.diff]); }
function syncBest() { const b = OPT.best; for (const n of document.querySelectorAll('[data-best]')) { const v = b[n.dataset.best]; if (n.dataset.best === 'strike') { n.innerHTML = '<span>STAGE</span>' + [1, 2, 3, 4].map((k) => `<i data-st="${k}"${String(k) === OPT.stage ? ' class="on"' : ''}>${k}</i>`).join(''); continue; } n.textContent = v ? (n.dataset.best === 'race' ? _t('최고 기록 {0}', fmtT(v, 2)) : _t('최고 점수 {0}', v.toLocaleString(LANG.num))) : ''; } }
async function setOpt(k, v) { OPT[k] = v; store.save(); syncOpts(); if (k === 'lang') { LANG.set(v); syncOpts(); syncBest(); MENU.pick(MENU.sel, true); relayout(); RANK.lang(); if (!$('title').hidden && !UI.open && !LANG.keys) MENU.open(); if (GAME.paused) $('pause-obj').textContent = _t(GAME.objective); } if (k === 'stage') { syncBest(); MENU.pick(MENU.sel, true); } if (k === 'vol') AUDIO.setVol(v); if (k === 'quality' || k === 'fps') { if (k === 'quality') delete OPT.auto; applyQuality(); } if (k === 'diff') { GAME.D = DIFF[v]; if (GAME.state === 'play' && v !== GAME.diff0) GAME.mixed = true; if (!$('title').hidden) RANK.title(); } if (k === 'time' && WORLD.time !== v) { UI.busy = true; try { await loadPic(SKY[v].key); applyTime(v); await bakeLight(); } finally { UI.busy = false; } } }
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) { if (e.target.classList?.contains('sheet')) closeSheet(); return; } if (MENU.busy) return; if (e.detail && b.closest('#result') && performance.now() - UI.resAt < 500) return; /* a click still meant for the gun */ if (b.dataset.mode === 'strike' && MENU.sel === 'strike' && e.target.dataset?.st) MENU.stage(e.target.dataset.st); else if (b.dataset.mode) MENU.tap(b.dataset.mode); else if (b.id === 'go') MENU.start(); else if (b.id === 'show-map') openMap(); else if (b.dataset.open) openSheet(b.dataset.open); else if ('close' in b.dataset) closeSheet(); else if (b.dataset.v) { setOpt(b.parentNode.dataset.opt, b.dataset.v); if (e.detail && b.closest('#title')) MENU.open(); } else if (b.id === 'resume') pause(false); else if (b.id === 'restart' || b.id === 'again' || b.id === 'harder') { const m = UI.last, o = GAME.over; if (o?.stage) { OPT.stage = String(o.stage); store.save(); } if (b.id === 'harder') setOpt('diff', 'hard'); GAME.paused = false; begin(m); } else if (b.id === 'next') { OPT.stage = String(GAME.over.stage + 1); store.save(); begin('strike'); } else if (b.id === 'quit' || b.id === 'home') toMenu(); });
document.addEventListener('input', (e) => { const k = e.target.dataset?.opt; if (k) setOpt(k, e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value); });


// =============================================================== FRAME
const _pv = V3(); let hudT = 0, hudN = 0, lastT = 0, dispT = 0, sprayT = 0, dopp = 1, lastD = 0;
function lowFx(dt) { // spray over the river, dust over sand
  if (P.dead) return; sprayT -= dt; if (sprayT > 0) return; const h = P.agl; if (h > 26 || P.v < 120) return; sprayT = 0.022; const k = 1 - h / 26, x = P.pos.x - P.fwd.x * 14, z = P.pos.z - P.fwd.z * 14, g = groundH(x, z), wet = sampleH(x, z) < 0.05;
  for (const s of [-1, 1]) PT.add(x + P.right.x * s * 3 + rnd(-1, 1), g + 0.6, z + P.right.z * s * 3 + rnd(-1, 1), P.vel.x * 0.12 + P.right.x * s * rnd(6, 16), rnd(3, 11) * k + 1, P.vel.z * 0.12 + P.right.z * s * rnd(6, 16), rnd(0.8, wet ? 1.6 : 3), 1.2, rnd(5, 9) * (0.5 + k), ...(wet ? [0.82, 0.84, 0.84] : [0.48, 0.31, 0.21]), (wet ? 0.5 : 0.42) * k, 0, 1.5, wet ? -5 : 0.5);
}
function damageFx(dt) { if (P.dead || P.hp > 45 || Math.random() > dt * 40) return; PT.add(P.pos.x - P.fwd.x * 6, P.pos.y - P.fwd.y * 6, P.pos.z - P.fwd.z * 6, P.vel.x * 0.35, P.vel.y * 0.35, P.vel.z * 0.35, rnd(0.8, 1.6), 0.7, 4.5, 0.09, 0.085, 0.08, 0.5, P.hp < 20 ? 0.6 : 0, 0.8); }
function sim(dt) {
  stepPlayer(dt); stepWeapons(dt); stepMissiles(dt); stepEnemies(dt); stepMode(dt); lowFx(dt); damageFx(dt); stepFx(dt, GAME.time); GAME.time += dt;
}
function frame(now) {
  requestAnimationFrame(frame); const gap = frameGap(); if (gap && now - lastT < gap) return; const raw = Math.min(1, (now - lastT) / 1000); lastT = now; if (UI.busy || UI.manual) return; adapt(raw); step(Math.min(raw, 0.05), now / 1000); }
function step(real, clock) {
  let dt = GAME.paused ? 0 : real; if (GAME.slowT > 0) { GAME.slowT -= real; GAME.slow = damp(GAME.slow, 0.3, 10, real); } else GAME.slow = damp(GAME.slow, 1, 4, real); dt *= GAME.slow; if (GAME.count > 0 && !GAME.paused) { stepRace(dt); GAME.time += dt; }
  TOUCH.sync(); if (!GAME.paused) readInput(real); const run = dt > 0 && !(GAME.count > 0), n = dt > 0.021 ? 2 : 1;
  TR.begin(); if (run) for (let i = 0; i < n; i++) { if (i) TR.begin(); sim(dt / n); }
  // copy the flight state into the airframe animation
  const g = P.v * P.q / GAME.D.turn / 9.81 * 0.45 + P.up.y; J.pos.copy(P.pos); J.quat.copy(P.quat); J.vel.copy(P.vel); J.v = P.v; J.n = damp(J.n, g, 8, dt); J.aoa = 2 + Math.max(0, J.n - 1) * 1.7; J.p = P.p; J.q = P.q * 0.5; J.r = P.r; J.ab = P.ab; J.thr = damp(J.thr, IN.brake ? 0.35 : IN.boost && P.ab > 0.1 ? 0.85 : 0.72, 5, dt); animateJet(dt, GAME.time);
  if (dt > 0) { if (GAME.mode === 'menu' || GAME.over) cinemaCam(dt); else if (P.dead) deadCam(dt); else if (CAM.mode === 2) cockpitCam(dt); else chaseCam(dt); finishCam(dt, GAME.time); }
  if (dt > 0) MOTE(camera, P.vel, dt); for (const t of trails) if (t.busy) t.update(camera.position, GAME.time);
  TR.end(); PT.draw(camera); ATMO.uTime.value = FXU.uTime.value = GAME.time;
  // screen effects
  POST.dmgT = damp(POST.dmgT || 0, 0, 2.2, real); POST.dmg = clamp(POST.dmgT + (P.hp < 30 && !P.dead && GAME.mode !== 'menu' ? 0.14 + 0.08 * Math.sin(GAME.time * 6) : 0)); POST.gloc = CAM.mode === 2 ? 0.35 * smooth(7, 10, J.n) : 0.12 * smooth(7.5, 10, J.n); POST.fade = damp(POST.fade, 0, 3, real); const chase = GAME.mode !== 'menu' && !GAME.over && !P.dead; POST.blur = chase ? 0.022 * smooth(250, 400, P.v) + 0.01 * P.ab : 0;
  _pv.copy(P.pos).addScaledVector(P.fwd, -13).project(camera); const cd = camera.position.distanceTo(P.pos); POST.haze.set(_pv.x * 0.5 + 0.5, _pv.y * 0.5 + 0.5, clamp(3.4 / cd / Math.tan(camera.fov * DEG / 2), 0, 0.3), _pv.z < 1 && jet.visible && CAM.mode !== 2 ? 0.35 + 0.5 * P.ab : 0);
  // sound
  if (dt > 0) { const rv = (cd - lastD) / dt; lastD = cd; dopp = damp(dopp, Math.abs(rv) < 500 && !chase ? 340 / (340 + clamp(rv, -190, 400)) : 1, 6, dt); }
  let fd = 9999, fp = 0; for (const f of fires) { const d = f.p.distanceTo(camera.position); if (d < fd) { fd = d; T1.copy(f.p).applyMatrix4(camera.matrixWorldInverse); fp = T1.x / Math.max(d, 1); } } const q = GAME.paused ? 0.0 : 1; if (AUDIO.ok) { AUDIO.update({ dist: P.dead ? 2000 : cd, thr: J.thr * q, ab: P.ab * q, interior: CAM.mode === 2 && chase, doppler: dopp, mach: P.dead ? 0.2 : P.v / 340 * q, prox: GAME.near, fireAmt: fd < 2000 ? 0.5 * q : 0, fireDist: fd, firePan: fp }); }
  { const air = E.filter((e) => !e.dead && e.air && e.d < 2600).length, gd = E.filter((e) => !e.dead && !e.air && e.d < 1500).length; const t = GAME.mode === 'menu' ? 0.12 : GAME.over ? 0.3 : GAME.mode === 'race' ? 0.68 : GAME.mode === 'free' ? 0.2 : clamp(0.32 + air * 0.2 + gd * 0.05 + (GAME.threat ? 0.25 : 0)); SND.music.level = damp(SND.music.level, t, 0.8, real); }
  // draw
  const ck = CAM.mode === 2 && chase; canopyG.userData.glass.forEach((o) => (o.visible = !ck)); pilot.userData.head.visible = !ck; if (ck && (dispT -= real) < 0) { dispT = 0.2; const a = attitude(); cockpit.drawDisplays({ ...a, hdgRad: a.hdg * DEG, kts: P.v * MS2KT, agl: (P.agl || 0) * M2FT, n: J.n, thr: J.thr, ab: P.ab, x: P.pos.x, z: P.pos.z, phase: GAME.threat ? 'MISSILE' : 'LOW LVL', tgtKm: Math.hypot(P.pos.x - TARGET.x, P.pos.z - TARGET.z) / 1000, secs: GAME.t, gbu: P.bomb, time: fmtT(GAME.t), altLow: P.agl < 25, overG: J.n > 8.5 }); }
  const jv = jet.visible; if (GAME.mode === 'race' && ghost?.visible) ghost.children[0].visible = true; updateTerrain(camera); updateScatter(camera); renderJetShadow();
  renderer.setRenderTarget(sceneRT); renderer.setClearColor(0, 1); renderer.clear(); if (ck) jet.visible = false; renderer.render(scene, camera);
  if (ck) { jet.visible = jv; const nr = camera.near, fr = camera.far; camera.near = 0.03; camera.far = 60; camera.updateProjectionMatrix(); camera.layers.set(5); renderer.setRenderTarget(sceneRT); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.set(0); camera.near = nr; camera.far = fr; camera.updateProjectionMatrix(); }
  renderPost(); hudT += GAME.paused ? 0 : real; if (++hudN >= (QUAL.skip || 1) || GAME.paused) { drawHud(hudT); hudT = hudN = 0; }
}
// =============================================================== BOOT
(async () => {
  LANG.scan(); LANG.nodes.forEach((f) => f()); // the help sheet was built in Korean after the first pass
  if (!renderer.capabilities.isWebGL2) throw new Error(_t('WebGL2 를 지원하지 않는 브라우저입니다.')); if (!FRT) throw new Error(_t('이 기기의 그래픽 칩은 지형 계산을 지원하지 않습니다.'));
  loadMsg('바위 사진을 푸는 중', 0.08); await nextFrame(); const time0 = SKY[QS.get('time')] ? QS.get('time') : OPT.time; await loadImages(time0);
  // the browser builds shaders in the background, so they are ordered before the terrain work. They must be built for the picture buffer: the screen itself needs different ones
  const prebuild = () => { renderer.setRenderTarget(sceneRT); renderer.compile(scene, camera); renderer.setRenderTarget(null); }; buildSky(); buildTerrain(); buildWater(); buildScatter(); applyTime(time0); applyQuality(); prebuild();
  loadMsg('협곡을 깎는 중', 0.3); await nextFrame(); await buildHeight(); loadMsg('햇빛을 계산하는 중', 0.6); await nextFrame();
  buildPieces(); buildMap(); await bakeLight(0.6, 0.85); loadMsg('기체를 점검하는 중', 0.92); await nextFrame(); if (!QS.has('nomerge')) mergeJet();
  try { await Promise.race([Promise.all([document.fonts.load("600 20px 'Saira Semi Condensed'", '0123'), document.fonts.load("600 20px 'Pretendard Variable'", '협곡')]), new Promise((r) => setTimeout(r, 1500))]); } catch (e) { /* system font */ }
  // compile the effect and model shaders before play so the first explosion does not stall
  const warm = ['truck', 'fighter', 'heli', 'missile', 'bunker'].map((k) => { const m = MODEL[k](); m.position.copy(P.pos); scene.add(m); return m; }); trails[0].start().push(V3(), 0); PT.add(0, 0, 0, 0, 0, 0, 0.1, 1, 1, 1, 1, 1, 1); TR.begin(); TR.line(0, 0, 0, 1, 1, 1, 1, 1, 1, 1); TR.end(); prebuild(); warm.forEach((m) => scene.remove(m));
  toMenu(); step(0.016, 0); syncOpts(); $('load').classList.add('done'); setTimeout(() => $('load').remove(), 1000); relayout(); addEventListener('resize', relayout); addEventListener('orientationchange', () => setTimeout(relayout, 250)); requestAnimationFrame((t) => { lastT = t; frame(t); });
  if (QS.has('dev')) window.__ev = (s) => eval(s); // @dev-only
  window.__ready = true;
})().catch((e) => { console.error(e.stack || e); $('load-msg').textContent = _t('실행하지 못했습니다. ') + (e.message || e); window.__err = String(e); });
