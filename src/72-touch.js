// =============================================================== TOUCH CONTROLS: a round stick and buttons laid out like a handheld console
// upright: the picture on top, the control deck below it.  sideways: the picture fills the screen, controls sit in the two lower corners
const TOUCH = (() => {
  const T = { on: false, up: false, ins: { t: 0, r: 0, b: 0, l: 0 }, u: 1, x: 0, y: 0, tx: 0, ty: 0, held: new Set(), specs: [], pad: null, shown: null };
  const root = document.documentElement, deck = $('deck'), force = QS.has('touch');
  const coarse = () => matchMedia('(pointer: coarse)').matches;
  // id, label, colour group, kind: hold = as long as pressed, tap = once per press
  const B = { gun: ['기총', 'act', 'hold'], boost: ['가속', 'drive', 'hold'], msl: ['미사일', 'act', 'tap'], bomb: ['폭탄', 'act', 'tap'], flare: ['플레어', 'act', 'tap'], brake: ['감속', 'drive', 'hold'], next: ['표적', 'act', 'tap'], back: ['뒤 보기', 'view', 'hold'], cam: ['시점', 'view', 'tap'], pause: ['정지', 'sys', 'tap'] };
  const ARMS = new Set(['gun', 'msl', 'bomb', 'flare', 'next']);

  // ---------------------------------------------------------------- where everything goes, in CSS pixels
  T.layout = (W, H, up, u, ins, arms = true) => { // y runs from the top of the deck (upright) or of the screen (sideways)
    const s = [], ci = (id, x, y, r) => s.push({ id, x, y, r }), pill = (id, x, y, w, h = 36) => s.push({ id, x, y, w: w * u, h: h * u }), R = 72 * u, row = up ? 54 * u : 0;
    const by = up ? row + (H - ins.b - row) / 2 + 100 * u : H - ins.b - 12 * u, ox = W - ins.r - (up ? 8 : 14) * u - 220 * u, oy = by - 200 * u, pad = { x: ins.l + (up ? 12 : 20) * u + R, y: up ? row + (H - ins.b - row) / 2 : H - ins.b - 16 * u - R, r: R };
    if (arms) { ci('gun', ox + 172 * u, oy + 154 * u, 41 * u); ci('boost', ox + 84 * u, oy + 164 * u, 33 * u); ci('msl', ox + 180 * u, oy + 62 * u, 32 * u); ci('flare', ox + 104 * u, oy + 92 * u, 26 * u); ci('bomb', ox + 34 * u, oy + 104 * u, 26 * u); }
    else ci('boost', ox + 164 * u, oy + 140 * u, 46 * u);
    if (up) { const ids = arms ? [['brake', 80], ['next', 62], ['back', 68], ['cam', 62], ['pause', 62]] : [['brake', 80], ['back', 76], ['cam', 76], ['pause', 76]], sum = ids.reduce((a, b) => a + b[1] * u, 0), gap = (W - 24 * u - sum) / (ids.length - 1); let x = 12 * u; for (const [id, w] of ids) { pill(id, x + w * u / 2, 32 * u, w); x += w * u + gap; } }
    else { let x = W - ins.r - 12 * u; for (const [id, w] of [['pause', 56], ['cam', 56], ['back', 68]]) { pill(id, x - w * u / 2, ins.t + 28 * u, w, 34); x -= (w + 8) * u; } pill('brake', pad.x, pad.y - R - 28 * u, 84, 34); if (arms) pill('next', ox + 112 * u, oy + 38 * u, 62, 32); }
    return { pad, s };
  };
  T.draw = (box, L) => { // builds the elements for a layout; also used, inert, by the help sheet
    const el = {}; box.replaceChildren(); const p = document.createElement('div'); p.className = 'dpad'; p.style.cssText = `left:${L.pad.x - L.pad.r}px;top:${L.pad.y - L.pad.r}px;width:${L.pad.r * 2}px;height:${L.pad.r * 2}px`;
    p.innerHTML = '<svg viewBox="0 0 144 144"><circle class="base" cx="72" cy="72" r="68"/><circle class="well" cx="72" cy="72" r="47"/><path data-d="u" d="M72 9l10 12H62z"/><path data-d="d" d="M72 135l10-12H62z"/><path data-d="l" d="M9 72l12-10v20z"/><path data-d="r" d="M135 72l-12-10v20z"/><g class="nub"><circle cx="72" cy="72" r="25"/><circle class="cap" cx="72" cy="72" r="16"/></g></svg>'; box.append(p); el.pad = p;
    for (const q of L.s) { const n = document.createElement('div'), w = q.r ? q.r * 2 : q.w, h = q.r ? q.r * 2 : q.h; n.className = `tb k-${B[q.id][1]}${q.r ? '' : ' pill'}`; n.style.cssText = `left:${q.x - w / 2}px;top:${q.y - h / 2}px;width:${w}px;height:${h}px;font-size:${(q.r ? clamp(q.r * 0.44, 12.5, 19) : 13.5 * T.u).toFixed(1)}px`; const b = document.createElement('b'); b.textContent = _t(B[q.id][0]); n.append(b); if (['msl', 'bomb', 'flare'].includes(q.id)) { const c = document.createElement('i'); n.append(c); } box.append(n); el[q.id] = n; }
    return el;
  };
  T.fit = () => {
    const cs = getComputedStyle($('safe')), W = innerWidth, H = innerHeight, px = (k) => parseFloat(cs[k]) || 0; T.ins = { t: px('paddingTop'), r: px('paddingRight'), b: px('paddingBottom'), l: px('paddingLeft') }; T.up = H > W * 1.05; const show = T.on && GAME.state === 'play' && !GAME.over; T.shown = show;
    T.u = T.up ? clamp(Math.min(W / 390, H / 700), 0.8, 1.45) : clamp(H / 390, 0.78, 1.35); const dh = T.up ? Math.round(clamp(H * 0.4, 276 * T.u, 330 * T.u) + T.ins.b) : 0;
    document.body.classList.toggle('touch', T.on); deck.hidden = !show; deck.className = T.up ? 'up' : 'side'; root.style.setProperty('--deck', (show ? dh : 0) + 'px'); deck.style.height = T.up ? dh + 'px' : '100%'; T.clear();
    if (show) { const L = T.layout(W, T.up ? dh : H, T.up, T.u, T.ins, GAME.mode !== 'race'); T.specs = L.s; T.pad = L.pad; T.el = T.draw(deck, L); T.txt = {}; }
  };
  T.set = (on) => { if (T.on === on) return; T.on = on; relayout(); };
  T.full = () => { if (!T.on || document.fullscreenElement || /iPhone|iPad|Macintosh/.test(navigator.userAgent)) return; try { root.requestFullscreen?.({ navigationUI: 'hide' })?.catch?.(() => {}); } catch (e) { /* not offered */ } };

  // ---------------------------------------------------------------- fingers
  const ptr = new Map(); T.clear = () => { ptr.clear(); T.tx = T.ty = 0; T.held.clear(); paint(); };
  const edge = (q, x, y) => (q.r ? Math.hypot(x - q.x, y - q.y) - q.r : Math.max(Math.abs(x - q.x) - q.w / 2, Math.abs(y - q.y) - q.h / 2));
  const hit = (x, y) => { // on a button: that one. in the gap between round buttons: both neighbours
    const c = T.specs.map((q) => [q, edge(q, x, y)]).filter((a) => a[1] < 13 * T.u).sort((a, b) => a[1] - b[1]); if (!c.length) return []; if (c[0][1] <= 0 || !c[1] || !c[0][0].r || !c[1][0].r) return [c[0][0].id]; return [c[0][0].id, c[1][0].id]; };
  const steer = (x, y) => { let a = (x - T.pad.x) / T.pad.r, b = (y - T.pad.y) / T.pad.r; const m = Math.hypot(a, b); if (m < 0.16) { T.tx = T.ty = 0; return; } const k = clamp((m - 0.16) / 0.62) / m; a *= k; b *= k; if (Math.abs(b) < Math.abs(a) * 0.36) b = 0; else if (Math.abs(a) < Math.abs(b) * 0.36) a = 0; T.tx = clamp(a * 1.12, -1, 1); T.ty = clamp(b * 1.12, -1, 1); };
  const paint = () => { if (!T.el) return; for (const q of T.specs) T.el[q.id]?.classList.toggle('down', T.held.has(q.id)); const S = { l: T.tx < -0.2, r: T.tx > 0.2, u: T.ty < -0.2, d: T.ty > 0.2 }; T.el.pad.querySelectorAll('[data-d]').forEach((n) => n.classList.toggle('lit', S[n.dataset.d])); T.el.pad.querySelector('.nub').setAttribute('transform', `translate(${(T.tx * 22).toFixed(1)} ${(T.ty * 22).toFixed(1)})`); };
  const regroup = () => { T.held.clear(); let pad = false; for (const p of ptr.values()) { if (p.pad) pad = true; else p.ids.forEach((i) => T.held.add(i)); } if (!pad) T.tx = T.ty = 0; paint(); };
  const tap = (id) => { if (id === 'pause') return pause(true); if (id === 'cam') { CAM.mode = (CAM.mode + 1) % 3; CAM.init = false; feed(_t('시점: {0}', _t(CAMN[CAM.mode]))); } else IN[id] = true; };
  const at = (e) => { const r = deck.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  deck.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!playing()) return; const [x, y] = at(e); try { deck.setPointerCapture(e.pointerId); } catch (_) { /* already gone */ } const p = { pad: ![...ptr.values()].some((q) => q.pad) && Math.hypot(x - T.pad.x, y - T.pad.y) < T.pad.r * 1.3, ids: [] }; if (!p.pad || edgeFree(x, y)) { const h = hit(x, y); if (h.length) { p.pad = false; p.ids = h; } } ptr.set(e.pointerId, p); if (p.pad) steer(x, y); regroup(); const t = p.ids.filter((i) => B[i][2] === 'tap'); if (p.ids.length) navigator.vibrate?.(10); t.forEach(tap); });
  const edgeFree = (x, y) => T.specs.some((q) => edge(q, x, y) <= 0); // a pill that sits over the rim of the stick wins
  deck.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) return; e.preventDefault(); const [x, y] = at(e); if (p.pad) steer(x, y); else { const h = hit(x, y).filter((i) => B[i][2] === 'hold' || p.ids.includes(i)); p.ids = h; } regroup(); });
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) deck.addEventListener(k, (e) => { if (ptr.delete(e.pointerId)) regroup(); });
  for (const k of ['touchstart', 'touchmove', 'gesturestart']) deck.addEventListener(k, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') T.set(true); else if (e.pointerType === 'mouse' && !force && !coarse()) T.set(false); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing()) pause(true); });

  // ---------------------------------------------------------------- once per frame, from readInput
  T.read = (dt) => {
    if (!T.on) return; const k = 1 - Math.exp(-(T.tx || T.ty ? 9 * OPT.sens : 13) * dt); T.x += (T.tx - T.x) * k; T.y += (T.ty - T.y) * k; if (Math.abs(T.x) < 0.02 && !T.tx) T.x = 0; if (Math.abs(T.y) < 0.02 && !T.ty) T.y = 0;
    if (T.x || T.y) P.guide = false;
    if (!P.guide && !P.out && !P.dead && !IN.roll && !IN.pitch) { // the pad places an aim point ahead; the aircraft banks towards it, and levels out when the thumb lifts
      IN.mouse = true; const m = Math.max(Math.abs(T.x), Math.abs(T.y)), psi = Math.atan2(P.fwd.z, P.fwd.x) + Math.sign(T.x) * Math.abs(T.x) ** 1.6 * 0.6 * GAME.D.turn, now = Math.asin(clamp(P.fwd.y, -1, 1)); let el = clamp(-T.y * (OPT.invert ? -1 : 1) * 0.85, now - 0.55, now + 0.55);
      if (OPT.diff !== 'hard') for (const t of [0.6, 1.1, 1.7]) { const c = P.pos.y + P.vel.y * t - groundH(P.pos.x + P.vel.x * t, P.pos.z + P.vel.z * t); if (c < 16) { el = Math.max(el, now + clamp((16 - c) / 60, 0, 0.45)); break; } }
      P.aim.set(Math.cos(el) * Math.cos(psi), Math.sin(el), Math.cos(el) * Math.sin(psi));
      if ((T.held.has('gun') || (P.auto && P.auto === lockT && lockT.air)) && lockT && !lockT.dead && lockT.d < 1900) { leadPoint(lockT, P.pos, BSPD + P.v, T2).sub(P.pos).normalize(); if (T2.dot(P.fwd) > 0.95) P.aim.lerp(T2, (OPT.diff === 'hard' ? 0.45 : 0.85) * (1 - 0.65 * m)).normalize(); } // thumbs are coarse: draw the nose onto the target while firing
    }
    for (const i of ['gun', 'boost', 'brake', 'back']) if (T.held.has(i)) IN[i] = true;
  };
  T.sync = () => { // shows or hides the deck as play starts and ends, and keeps the counts on the buttons current
    const show = T.on && GAME.state === 'play' && !GAME.over, arms = GAME.mode !== 'race'; document.body.classList.toggle('paused', GAME.paused); if (show !== T.shown || (show && arms !== T.arms)) { T.arms = arms; relayout(); } if (!show) return;
    const put = (id, v, off, hot) => { const n = T.el[id], s = `${v}|${off}|${hot}`; if (!n || T.txt[id] === s) return; T.txt[id] = s; if (v !== '') n.querySelector('i').textContent = v; n.classList.toggle('off', off); n.classList.toggle('hot', hot); };
    put('msl', GAME.D.freeMsl ? '∞' : P.msl, !P.msl, lockP >= 1 && !!lockT && P.msl > 0); put('bomb', P.bomb, !P.bomb, false); put('flare', P.flare, !P.flare, !!GAME.threat && P.flare > 0 && Math.sin(GAME.time * 14) > 0); put('gun', '', P.jam, false); put('boost', '', P.lockout || P.boost < 1, false);
  };
  T.on = force || coarse(); return T;
})();
function relayout() { TOUCH.fit(); sizePost(true); sizeHud(); }
