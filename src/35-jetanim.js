// =============================================================== PLAYER JET ANIMATION (surfaces, nozzles, plume, vapour)
const J = { pos: V3(), quat: new THREE.Quaternion(), vel: V3(250, 0, 0), v: 250, n: 1, aoa: 2, thr: 0.8, ab: 0, p: 0, q: 0, r: 0 };
const surfState = { stab: 0, dstab: 0, ail: 0, flap: 0, lef: 0, rud: 0 };
const _up = V3(), _tip = V3(); let lastRib = -1;
const aglOf = (p) => p.y - groundH(p.x, p.z);
const attitude = () => { const f = _tip.set(1, 0, 0).applyQuaternion(J.quat), r = V3(0, 0, 1).applyQuaternion(J.quat), u = _up.set(0, 1, 0).applyQuaternion(J.quat); return { pitch: Math.asin(clamp(f.y, -1, 1)) / DEG, bank: Math.atan2(-r.y, u.y) / DEG, hdg: ((Math.atan2(f.x, -f.z) / DEG) + 360) % 360 }; };
jet.traverse((o) => { if (o.isMesh && !o.userData.fx) o.layers.enable(4); if (!(o.layers.mask === 4)) o.layers.enable(5); });
sun.layers.enable(5); hemi.layers.enable(5);
function animateJet(dt, time) {
  jet.position.copy(J.pos); jet.quaternion.copy(J.quat); jet.updateMatrixWorld(true); JET_INV.value.copy(jet.matrixWorld).invert();
  const k = 1 - Math.exp(-10 * dt), S = surfState;
  S.stab = lerp(S.stab, clamp(1.1 * (J.n - 1) + 16 * J.q, -12, 20), k); S.dstab = lerp(S.dstab, clamp(J.p * 2.4, -9, 9), k); S.ail = lerp(S.ail, clamp(J.p * 7.5, -25, 25), k);
  S.flap = lerp(S.flap, clamp((J.aoa - 4) * 1.1, 0, 22), k); S.lef = lerp(S.lef, clamp((J.aoa - 2) * 1.25, 0, 26), k); S.rud = lerp(S.rud, clamp(-J.r * 25 + J.p * 1.2, -18, 18), k);
  surf.stabR.userData.set((S.stab + S.dstab) * DEG); surf.stabL.userData.set((S.stab - S.dstab) * DEG);
  surf.ailR.userData.set((-S.ail + S.flap * 0.25) * DEG); surf.ailL.userData.set((S.ail + S.flap * 0.25) * DEG);
  surf.flapR.userData.set((S.flap - S.ail * 0.35) * DEG); surf.flapL.userData.set((S.flap + S.ail * 0.35) * DEG);
  surf.lefR.userData.set(-S.lef * DEG); surf.lefL.userData.set(-S.lef * DEG); surf.rudR.userData.set(S.rud * DEG); surf.rudL.userData.set(S.rud * DEG);
  const ab = J.ab, dry = clamp((J.thr - 0.3) / 0.55), petal = lerp(lerp(7, 13, dry), -3, smooth(0, 0.5, ab)) * DEG;
  for (const f of flames) {
    const len = 0.4 + 7.5 * ab * (0.75 + 0.25 * smooth(0.3, 1, ab)); f.g.scale.set(1, 1 + ab * 0.15, 1 + ab * 0.15);
    f.outer.scale.x = len; f.core.scale.x = len * 0.85; f.outer.material.uniforms.uAB.value = f.core.material.uniforms.uAB.value = ab; f.outer.material.uniforms.uPow.value = ab * 2.4; f.core.material.uniforms.uPow.value = ab * 3; f.outer.visible = f.core.visible = ab > 0.01;
    f.diamonds.forEach((d, i) => { d.position.x = -(0.55 + i * 0.95) * (len / 6.4); d.material.opacity = smooth(0.25 + i * 0.1, 0.7 + i * 0.06, ab) * (1 - i / 5) * (0.7 + 0.3 * Math.sin(time * 40 + i)); d.visible = ab > 0.2; d.scale.set(3.2 * (1 - i * 0.1), 1 - i * 0.12, 1 - i * 0.12); });
    const glow = 0.06 + 0.5 * dry * dry; f.hot.material.color.setRGB(glow * 1.8 + 7 * ab, glow * 0.44 + 2.8 * ab, glow * 0.1 + 0.7 * ab);
    f.flash.visible = ab > 0.05; f.flash.material.opacity = 0.35 * ab * (0.85 + 0.15 * Math.sin(time * 57)); f.flash.scale.setScalar(1.6 + ab); f.haze.visible = false;
    f.nozzle.userData.petals.forEach((h) => (h.rotation.z = petal));
  }
  const mach = J.v / 340, vg = smooth(6.0, 8.8, Math.abs(J.n)) * smooth(0.5, 0.75, mach), lx = smooth(8, 15, J.aoa) + smooth(5.5, 8.5, J.n) * 0.5;
  vapor.sheet.forEach((m) => { m.material.uniforms.uAmt.value = vg * 0.42; m.visible = vg > 0.01; }); vapor.lex.forEach((m) => { m.material.uniforms.uAmt.value = clamp(lx) * 0.45; m.visible = lx > 0.01; });
  const tip = smooth(4.2, 7, Math.abs(J.n));
  if (time - lastRib > 0.012) { ribbonSrc.forEach((o, i) => { o.getWorldPosition(_tip); ribbons[i].push(_tip, jet.visible ? (i < 2 ? tip : tip * 0.6 * smooth(6, 8.5, Math.abs(J.n))) : 0, time); }); lastRib = time; }
  ribbons.forEach((r) => r.update(camera.position, time));
  JM.strobe.color.setScalar(Math.sin(time * 7) > 0.93 ? 10 : 0.05);
  const att = attitude(), h = pilot.userData.head, look = Math.abs(att.bank) > 22 && Math.abs(J.n) > 2 ? clamp(att.bank * DEG, -1.2, 1.2) * 0.5 : 0;
  h.rotation.y = damp(h.rotation.y, -look, 3, dt); h.rotation.z = damp(h.rotation.z, clamp((J.n - 1) * 0.03, 0, 0.25), 4, dt); PILOT.lean(J, dt); cockpit.update(J, dt);
  SUNVIS.value = damp(SUNVIS.value, sunVis(J.pos.x, J.pos.y, J.pos.z), 8, dt);
  sun.position.copy(J.pos).addScaledVector(SUN_DIR, 45); sun.target.position.copy(J.pos);
}
const jetReset = () => { ribbons.forEach((r) => r.reset()); };
