// =============================================================== SYNTHESISED SOUNDS: gun, seeker tones, warnings, launch, score, voice, music
const SND = (() => {
  const S = { ready: false, gunOn: 0 }; let ctx, out, noise, gunG, lockO, lockG, warnG, mus;
  S.init = () => {
    if (S.ready || !AUDIO.ok) return; ctx = AUDIO.ctx; out = ctx.createGain(); out.gain.value = 0.9; out.connect(AUDIO.comp);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    // rotary cannon: noise and a low thump chopped at the firing rate
    const gb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = gb.getChannelData(0), R = 62; let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / ctx.sampleRate, f = (t * R) % 1, e = Math.exp(-f * 5.5); lp += (Math.random() * 2 - 1 - lp) * 0.32; d[i] = Math.tanh((lp * 2.1 + Math.sin(f * 6.283 * 1.6) * 0.9) * e * 1.5) * 0.8; } }
    const gs = ctx.createBufferSource(); gs.buffer = gb; gs.loop = true; gunG = ctx.createGain(); gunG.gain.value = 0; gs.connect(gunG); gunG.connect(out); gs.start();
    lockO = ctx.createOscillator(); lockO.type = 'square'; lockO.frequency.value = 900; lockG = ctx.createGain(); lockG.gain.value = 0; const lf = ctx.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 2400; lockO.connect(lf); lf.connect(lockG); lockG.connect(out); lockO.start();
    S.ready = true; S.music.start();
  };
  const T = () => ctx.currentTime;
  S.gun = (on) => { if (S.ready && on !== S.gunOn) { S.gunOn = on; gunG.gain.setTargetAtTime(on ? 0.5 : 0, T(), on ? 0.008 : 0.035); } };
  let lockSt = 0; S.lock = (st) => { if (!S.ready || st === lockSt) return; lockSt = st; const g = lockG.gain, t = T(); g.cancelScheduledValues(t); g.setValueAtTime(0, t); lockO.frequency.setValueAtTime(st === 2 ? 1480 : 820, t); if (st === 2) g.setValueAtTime(0.035, t + 0.01); else if (st === 1) for (let i = 0; i < 40; i++) { g.setValueAtTime(0.03, t + i * 0.16); g.setValueAtTime(0, t + i * 0.16 + 0.07); } };
  S.beep = (f, d = 0.07, v = 0.08, type = 'square', at = 0) => { if (!S.ready) return; const o = ctx.createOscillator(), g = ctx.createGain(), t = T() + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.setValueAtTime(v, t + d * 0.7); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.02); };
  S.whoosh = (v = 0.5, d = 1.6, f0 = 2600, f1 = 260, pan = 0) => { if (!S.ready || v < 0.01) return; const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner(), t = T(); s.buffer = noise; f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + d); p.pan.value = pan; s.connect(f); f.connect(g); g.connect(p); p.connect(out); s.start(t, Math.random()); s.stop(t + d + 0.05); };
  S.hit = () => { S.whoosh(0.5, 0.16, 3200, 900); S.beep(150, 0.1, 0.22, 'triangle'); };
  S.kill = () => { S.beep(880, 0.07, 0.05, 'triangle'); S.beep(1320, 0.12, 0.05, 'triangle', 0.07); };
  S.boom = (p, big = 1) => { const d = camera.position.distanceTo(p); AUDIO.play(d > 900 || big < 0.8 ? 'explosion_far' : 'explosion', { delay: Math.min(1.6, d / 900), gain: clamp(big * 0.9 / (1 + d / 520), 0.05, 1), rate: rnd(0.88, 1.12) }); };
  // cockpit voice
  let vLast = {}, voice = null; S.say = (txt, gap = 5) => { const n = performance.now(); if (AUDIO.muted || n - (vLast[txt] || -1e9) < gap * 1000 || !('speechSynthesis' in window)) return; vLast[txt] = n; try { if (speechSynthesis.speaking) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); voice ??= speechSynthesis.getVoices().find((v) => /en[-_]US/i.test(v.lang) && /zira|aria|jenny|samantha|female/i.test(v.name)) || speechSynthesis.getVoices().find((v) => /^en/i.test(v.lang)) || null; if (voice) u.voice = voice; u.lang = 'en-US'; u.rate = 1.2; u.pitch = 1.05; u.volume = clamp(OPT.vol * 1.3); speechSynthesis.speak(u); } catch (e) { /* no voice */ } };
  // music: a driving minor sequence whose layers open with the intensity of the fight
  S.music = (() => {
    const M = { level: 0, on: false }, BPM = 126, st = 60 / BPM / 4; let next = 0, step = 0, G, LP;
    const roots = [38, 38, 34, 36], mtof = (m) => 440 * 2 ** ((m - 69) / 12);
    M.start = () => { G = ctx.createGain(); G.gain.value = 0; LP = ctx.createBiquadFilter(); LP.type = 'lowpass'; LP.frequency.value = 500; LP.Q.value = 3; G.connect(AUDIO.comp); LP.connect(G); next = T() + 0.1; M.on = true; setInterval(M.tick, 60); };
    const note = (f, t, d, v, type, dst) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g); g.connect(dst); o.start(t); o.stop(t + d + 0.02); };
    const hat = (t, v, d, hp) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d); s.connect(f); f.connect(g); g.connect(G); s.start(t, Math.random()); s.stop(t + d + 0.02); };
    M.tick = () => {
      if (ctx.state !== 'running') { next = T() + 0.1; return; } const L = M.level; G.gain.setTargetAtTime(OPT.music * 0.55 * (GAME.paused ? 0.25 : 1), T(), 0.3); LP.frequency.setTargetAtTime(320 + 2300 * L, T(), 0.6);
      if (next < T() - 0.3) next = T() + 0.05;
      while (next < T() + 0.16) {
        const bar = (step >> 4) % 8, k = step % 16, r = roots[bar >> 1]; const pat = [0, 0, 12, 0, 0, 7, 0, 10, 0, 0, 12, 0, 3, 0, 10, 7][k];
        note(mtof(r + pat), next, st * 1.5, 0.16, 'sawtooth', LP); if (k % 8 === 0) note(mtof(r - 12), next, st * 7, 0.24, 'triangle', G);
        if (L > 0.15 && k % 4 === 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, next); o.frequency.exponentialRampToValueAtTime(42, next + 0.11); g.gain.setValueAtTime(0.5, next); g.gain.exponentialRampToValueAtTime(0.001, next + 0.22); o.connect(g); g.connect(G); o.start(next); o.stop(next + 0.24); }
        if (L > 0.3 && k % 2 === 0) hat(next, k % 4 === 2 ? 0.09 : 0.035, 0.05, 7500); if (L > 0.45 && k % 8 === 4) { hat(next, 0.2, 0.16, 1500); note(190, next, 0.1, 0.14, 'triangle', G); }
        if (L > 0.55 && k % 16 === 0) for (const c of [0, 3, 7]) note(mtof(r + 24 + c), next, st * 14, 0.045, 'sawtooth', LP);
        if (L > 0.7 && [0, 3, 6, 10, 12].includes(k)) note(mtof(r + 36 + [0, 7, 10, 12, 15][(bar + k) % 5]), next, st * 2.4, 0.05, 'square', LP);
        step++; next += st;
      }
    };
    return M;
  })();
  return S;
})();
