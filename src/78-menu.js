// =============================================================== TITLE MENU: arrow keys or a tap move the selection, Enter or a second tap starts it
const MENU = (() => {
  const M = { sel: 'strike', busy: false }, ids = ['strike', 'survive', 'race', 'free'], root = $('title'), cur = $('cursor'), btn = (m) => root.querySelector(`[data-mode="${m}"]`);
  const INFO = { // go: start button, note: pitch of the selection sound, shots: camera angles behind the menu
    strike: { go: '출격', note: 330, shots: ['low', 'wing'], text: ['강을 따라 19 km를 날아가 레이더 기지를 부수십시오. 능선 위로 올라가면 미사일이 날아옵니다.', '철교 아래를 지나 연료 기지를 폭파하십시오. 연료 탱크를 맞히면 연달아 터집니다.', '가장 좁은 협곡 끝에 지휘 벙커가 있습니다. 장갑이 두꺼우니 폭탄을 쓰십시오.', '마지막 기지입니다. 폭파하면 작전이 끝납니다. 적 에이스 붉은 늑대를 조심하십시오.'] },
    race: { go: '출발', note: 660, shots: ['chase', 'flyby'], text: '관문을 놓치면 2초가 더해집니다. 벽과 바닥에 붙어 날수록 애프터버너가 빨리 찹니다.' },
    survive: { go: '교전', note: 440, shots: ['front', 'wing'], text: '한 번 추락하면 끝납니다. 공격을 막아낼 때마다 기체를 고치고 무장을 다시 채웁니다.' },
    free: { go: '이륙', note: 550, shots: ['over', 'flyby'], text: '적도 미사일도 없습니다. 바위 아치와 철교 아래로 마음껏 날아 보십시오.' },
  };
  M.list = () => btn('strike').offsetTop !== btn('race').offsetTop; // narrow screens stack the modes
  M.place = () => { const b = btn(M.sel); if (!b.offsetWidth) return; const x = M.list() ? (LANG.rtl ? b.offsetLeft + 10 : b.offsetLeft + b.offsetWidth - cur.offsetWidth - 10) : b.offsetLeft + (b.offsetWidth - cur.offsetWidth) / 2, y = M.list() ? b.offsetTop + (b.offsetHeight - cur.offsetHeight) / 2 : b.offsetTop - cur.offsetHeight - (innerHeight > 480 ? 12 : 4); cur.style.transform = `translate(${x}px, ${y}px)`; };
  M.pick = (m, quiet) => {
    const changed = m !== M.sel; M.sel = m; root.dataset.sel = m; for (const k of ids) { const b = btn(k), on = k === m; b.setAttribute('aria-current', on); b.tabIndex = on ? 0 : -1; }
    $('brief').textContent = _t(m === 'strike' ? INFO[m].text[OPT.stage - 1] : INFO[m].text); $('go-t').textContent = _t(INFO[m].go); M.place(); RANK.title(); if (quiet) return; btn(m).focus({ preventScroll: true });
    if (changed) { CAM.shot = null; M.i = 0; POST.fade = Math.max(POST.fade, 0.45); wake().then(() => { SND.beep(INFO[m].note, 0.06, 0.05, 'triangle'); SND.beep(INFO[m].note * 1.5, 0.09, 0.04, 'triangle', 0.05); }).catch(() => {}); }
  };
  M.move = (d) => M.pick(ids[(ids.indexOf(M.sel) + d + ids.length) % ids.length]);
  M.level = (d) => { const L = ['easy', 'normal', 'hard'], v = L[clamp(L.indexOf(OPT.diff) + d, 0, 2)]; if (v !== OPT.diff) { setOpt('diff', v); if (SND.ready) SND.beep(500, 0.05, 0.04, 'triangle'); } };
  M.stage = (v) => { if (v !== OPT.stage) { setOpt('stage', v); if (SND.ready) SND.beep(420, 0.05, 0.04, 'triangle'); } }; // the numbers on the selected operation card, or keys 1 to 4
  M.start = () => { if (M.busy) return; M.busy = true; wake(); root.classList.add('launch'); setTimeout(() => { M.busy = false; root.classList.remove('launch'); begin(M.sel); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380); };
  M.tap = (m) => { if (M.busy) return; if (m === M.sel) M.start(); else M.pick(m); };
  M.shot = () => { const s = INFO[M.sel].shots; M.i = ((M.i ?? -1) + 1) % s.length; return s[M.i]; };
  M.key = (e) => { // true when the title screen used the key
    if (root.hidden || UI.open || e.target.tagName === 'SELECT' || e.ctrlKey || e.altKey || e.metaKey) return false; if (M.busy) { e.preventDefault(); return true; }
    const dx = ({ ArrowRight: 1, KeyD: 1, ArrowLeft: -1, KeyA: -1 }[e.code] || 0) * (LANG.rtl ? -1 : 1), dy = { ArrowDown: 1, KeyS: 1, ArrowUp: -1, KeyW: -1 }[e.code] || 0;
    if (dx || dy) { e.preventDefault(); const l = M.list(), a = l ? dy : dx; if (a) M.move(a); else M.level(l ? dx : -dy); return true; }
    const st = /^(?:Digit|Numpad)([1-4])$/.exec(e.code); if (st && M.sel === 'strike') { e.preventDefault(); M.stage(st[1]); return true; }
    if (['Enter', 'NumpadEnter', 'Space'].includes(e.code) && (document.activeElement === document.body || !document.activeElement)) { e.preventDefault(); M.start(); return true; } return false;
  };
  M.open = () => { M.pick(M.sel, true); btn(M.sel).focus({ preventScroll: true }); };
  new ResizeObserver(() => { cur.style.transition = 'none'; M.place(); requestAnimationFrame(() => (cur.style.transition = '')); }).observe($('modes'));
  return M;
})();
