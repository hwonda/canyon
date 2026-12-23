// =============================================================== AUDIO (recorded samples; loaded after ENTER, each file fails silently)
const AUDIO = (() => {
  const LOOPS = ['engine_mil', 'engine_ab', 'cockpit', 'wind', 'glide', 'fire'];
  const SHOTS = ['ab_ignite', 'flyby_fast', 'flyby_canyon', 'air_rip', 'bomb_release', 'bomb_fall', 'explosion', 'explosion_far', 'crash'];
  const PEAK_AT = { flyby_canyon: 1.86, flyby_fast: 2.22 }; // measured envelope peaks of the files
  const A = { ctx: null, ok: false, muted: false, vol: 0.2, buf: {}, status: {}, loops: {}, last: {}, mixLog: [] };
  const now = () => A.ctx.currentTime;
  const set = (p, v, tc = 0.08) => { try { p.cancelScheduledValues(now()); p.setTargetAtTime(v, now(), tc); } catch (e) { /* ignore */ } };
  // decoded-buffer conditioning: normalise peaks (several files clip), equal-power crossfade loop ends
  function condition(buf, loop) {
    const ch = buf.numberOfChannels, len = buf.length, sr = buf.sampleRate;
    let peak = 0; for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i])); }
    const g = peak > 0 ? Math.min(1, 0.89 / peak) : 1;
    const X = loop ? Math.floor(0.3 * sr) : 0;
    const out = A.ctx.createBuffer(ch, len - X, sr);
    for (let c = 0; c < ch; c++) {
      const s = buf.getChannelData(c), o = out.getChannelData(c);
      for (let i = 0; i < len - X; i++) o[i] = s[i] * g;
      for (let i = 0; i < X; i++) { const t = i / X; o[i] = (s[i] * Math.sqrt(t) + s[len - X + i] * Math.sqrt(1 - t)) * g; }
      if (!loop) { const F = Math.min(len - 1, Math.floor(0.004 * sr)); for (let i = 0; i < F; i++) { o[i] *= i / F; o[len - 1 - i] *= i / F; } }
    }
    return out;
  }
  A.init = async () => {
    if (A.ctx) { try { await A.ctx.resume(); } catch (e) { /* ignore */ } return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = new AC(); A.ctx = ctx;
      A.master = ctx.createGain(); A.master.gain.value = A.muted ? 0 : A.vol;
      A.comp = ctx.createDynamicsCompressor(); Object.assign(A.comp, {}); A.comp.threshold.value = -16; A.comp.knee.value = 8; A.comp.ratio.value = 5; A.comp.attack.value = 0.004; A.comp.release.value = 0.25;
      A.lim = ctx.createDynamicsCompressor(); A.lim.threshold.value = -2; A.lim.knee.value = 0; A.lim.ratio.value = 20; A.lim.attack.value = 0.001; A.lim.release.value = 0.1;
      A.comp.connect(A.lim); A.lim.connect(A.master); A.master.connect(ctx.destination);
      // buses: exterior (engine/air, low-passed for distance and when inside), cockpit, fx
      A.extF = ctx.createBiquadFilter(); A.extF.type = 'lowpass'; A.extF.frequency.value = 18000; A.extF.Q.value = 0.5;
      A.ext = ctx.createGain(); A.ext.connect(A.extF); A.extF.connect(A.comp);
      A.cab = ctx.createGain(); A.cab.connect(A.comp);
      A.fx = ctx.createGain(); A.fx.connect(A.comp);
      A.ok = true;
    } catch (e) { A.ok = false; return; }
    await Promise.all([...LOOPS, ...SHOTS].map(async (name) => {
      try {
        let ab, http = 200;
        try { if (location.protocol === 'file:') throw new Error('file'); const r = await fetch(`audio/${name}.mp3`); if (!r.ok) throw new Error(r.status); ab = await r.arrayBuffer(); }
        catch (e) { // 파일을 직접 열면(file://) fetch 가 막힌다 -> audio/sounds.js (base64) 로 대신 읽는다
          if (!A.sfxJs) A.sfxJs = new Promise((res) => { const sc = document.createElement('script'); sc.src = 'audio/sounds.js'; sc.onload = () => res(true); sc.onerror = () => res(false); document.head.appendChild(sc); });
          await A.sfxJs; const b64 = window.__SFX && window.__SFX[name]; if (!b64) throw e;
          const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); ab = u8.buffer; http = 'js';
        }
        const r = { status: http };
        const raw = await A.ctx.decodeAudioData(ab);
        A.buf[name] = condition(raw, LOOPS.includes(name));
        A.status[name] = { ok: true, http: r.status, dur: +raw.duration.toFixed(2), ch: raw.numberOfChannels };
      } catch (e) { A.status[name] = { ok: false, err: String(e && e.message || e) }; }
    }));
    for (const name of LOOPS) {
      if (!A.buf[name]) continue;
      const s = A.ctx.createBufferSource(); s.buffer = A.buf[name]; s.loop = true;
      const g = A.ctx.createGain(); g.gain.value = 0;
      let dest = name === 'cockpit' ? A.cab : name === 'fire' ? A.fx : A.ext;
      if (name === 'fire') { const p = A.ctx.createStereoPanner(); s.connect(g); g.connect(p); p.connect(dest); A.firePan = p; }
      else { s.connect(g); g.connect(dest); }
      s.start(now() + 0.05 + Math.random() * 0.1, Math.random() * (s.buffer.duration - 0.5));
      A.loops[name] = { s, g };
    }
  };
  // one-shot with click-free envelope; returns { stop(fadeSec) }
  A.play = (name, { gain = 1, delay = 0, rate = 1, bus = 'fx', offset = 0 } = {}) => {
    if (!A.ok || !A.buf[name]) return null;
    const t0 = now() + Math.max(0, delay), s = A.ctx.createBufferSource(), g = A.ctx.createGain();
    s.buffer = A.buf[name]; s.playbackRate.value = rate;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    s.connect(g); g.connect(bus === 'cab' ? A.cab : A.fx); s.start(t0, Math.max(0, offset));
    A.last[name] = performance.now();
    return { stop: (f = 0.25) => { try { const t = now(); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + f); s.stop(t + f + 0.05); } catch (e) { /* ignore */ } } };
  };
  A.cooled = (name, ms) => !A.last[name] || performance.now() - A.last[name] > ms;
  // pure mix law (also used to verify the run without hearing it)
  A.mix = (o) => {
    const near = 1 / (1 + Math.pow(Math.max(0, o.dist - 8) / 60, 1.25));
    const dry = clamp((o.thr - 0.3) / 0.55), ab = o.ab, inside = o.interior ? 1 : 0;
    const dop = clamp(o.doppler, 0.6, 1.6);
    const extDuck = inside ? 0.32 : 1;
    return {
      engine_mil: (0.28 + 0.62 * dry) * (1 - 0.85 * ab) * near * extDuck,
      engine_mil_rate: (0.82 + 0.3 * dry) * dop,
      engine_ab: 0.95 * ab * near * extDuck,
      engine_ab_rate: (0.94 + 0.08 * ab) * dop,
      glide: 0.55 * (1 - smooth(0.45, 0.72, o.thr)) * (inside ? 0.5 : near),
      wind: ((inside ? 0.28 : 0.5) * Math.pow(clamp(o.mach / 0.9), 2) * (inside ? 1 : 0.4 + 0.6 * near)) * (1 + 0.9 * (o.prox || 0)),
      wind_rate: 0.85 + 0.3 * clamp(o.mach),
      cockpit: inside * 0.75,
      extCut: inside ? 650 : clamp(18000 * Math.pow(near, 0.45), 1200, 18000),
      fire: o.fireAmt * clamp(1 / (1 + o.fireDist / 450)),
    };
  };
  A.update = (o) => {
    if (!A.ok) return;
    const m = A.mix(o); A.lastMix = m;
    const L = A.loops;
    if (L.engine_mil) { set(L.engine_mil.g.gain, m.engine_mil); set(L.engine_mil.s.playbackRate, m.engine_mil_rate, 0.15); }
    if (L.engine_ab) { set(L.engine_ab.g.gain, m.engine_ab, 0.12); set(L.engine_ab.s.playbackRate, m.engine_ab_rate, 0.15); }
    if (L.glide) set(L.glide.g.gain, m.glide, 0.2);
    if (L.wind) { set(L.wind.g.gain, m.wind, 0.2); set(L.wind.s.playbackRate, m.wind_rate, 0.3); }
    if (L.cockpit) set(L.cockpit.g.gain, m.cockpit, 0.15);
    if (L.fire) { set(L.fire.g.gain, m.fire, 0.3); if (A.firePan) set(A.firePan.pan, clamp(o.firePan, -0.9, 0.9), 0.2); }
    set(A.extF.frequency, m.extCut, 0.1);
  };
  A.setMuted = (mu) => { A.muted = mu; if (A.ok) set(A.master.gain, mu ? 0 : A.vol, 0.05); };
  A.setVol = (v) => { A.vol = v; if (A.ok && !A.muted) set(A.master.gain, v, 0.05); };
  A.PEAK_AT = PEAK_AT; A.LOOPS = LOOPS; A.SHOTS = SHOTS;
  return A;
})();
