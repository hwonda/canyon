const KEYMAP = {
  touch: [
    ['drive', '비행', [['조이스틱', '위는 상승, 아래는 하강, 좌우는 선회. 끝까지 밀수록 크게 꺾이고, 손을 떼면 수평으로 돌아옵니다'], ['가속', '애프터버너. 벽과 지면 가까이 날면 빨리 찹니다'], ['감속', '급선회하거나 적을 앞으로 보낼 때']]],
    ['act', '무기', [['기총', '누르는 동안 발사. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다'], ['미사일', '버튼이 붉게 켜지면 유도됩니다'], ['폭탄', '하늘색 원에 떨어집니다'], ['플레어', '날아오는 미사일을 속입니다'], ['표적', '다음 표적 고르기']]],
    ['view', '시야', [['시점', '추적, 근접 추적, 조종석'], ['뒤 보기', '누르는 동안 뒤를 봅니다'], ['작은 지도', '누르면 게임이 멈추고 전체 지도가 열립니다. 다시 누르면 닫힙니다']]],
    ['sys', '게임', [['정지', '일시 정지']]]],
  keys: { KeyW: ['drive', '기수 ↑', '기수 ↓'], KeyS: ['drive', '기수 ↓', '기수 ↑'], KeyA: ['drive', '왼쪽'], KeyD: ['drive', '오른쪽'], ArrowUp: ['drive', '기수 ↑', '기수 ↓'], ArrowDown: ['drive', '기수 ↓', '기수 ↑'], ArrowLeft: ['drive', '왼쪽'], ArrowRight: ['drive', '오른쪽'], ShiftLeft: ['drive', '가속'], ShiftRight: ['drive', '가속'], KeyQ: ['drive', '감속'], Space: ['act', '기총'], KeyF: ['act', '미사일'], KeyG: ['act', '폭탄'], KeyX: ['act', '플레어'], KeyR: ['act', '표적'], Tab: ['act', '표적'], KeyC: ['view', '시점'], KeyB: ['view', '뒤 보기'], KeyN: ['view', '지도'], Escape: ['sys', '정지'], KeyM: ['sys', '소리'] },
  mouse: { left: ['act', '기총'], right: ['act', '미사일'], move: ['drive', '기체 방향'] },
  groups: [
    ['drive', '비행', [['마우스', '노란 원을 움직이면 기체가 따라갑니다'], ['A|D', '좌우 선회'], ['W|S', '기수 올리기, 내리기', '기수 내리기, 올리기'], ['Shift', '애프터버너. 벽과 지면 가까이 날면 빨리 찹니다'], ['Q', '감속. 급선회하거나 적을 앞으로 보낼 때'], ['방향키', 'W A S D와 같음']]],
    ['act', '무기', [['왼쪽 버튼|Space', '기총. 쉬움과 보통에서는 표적이 조준선 가까이 오면 저절로 나갑니다'], ['오른쪽 버튼|F', '미사일. 표적 테두리가 붉어지면 유도됩니다'], ['G', '폭탄. 하늘색 원에 떨어집니다'], ['X', '플레어. 날아오는 미사일을 속입니다'], ['R|Tab', '표적 바꾸기']]],
    ['view', '시야', [['C', '시점 바꾸기'], ['B', '누르는 동안 뒤 보기'], ['N', '전체 지도 열기, 닫기. 보는 동안 게임이 멈춥니다']]],
    ['sys', '게임', [['Esc', '일시 정지'], ['M', '소리 끄기, 켜기']]]],
  pad: [['drive', '왼쪽 스틱', '조종'], ['drive', 'RB', '애프터버너'], ['drive', 'LB', '감속'], ['act', 'RT', '기총'], ['act', 'A', '미사일'], ['act', 'B', '폭탄'], ['act', 'X', '플레어'], ['act', 'Y', '표적'], ['view', 'LT', '뒤 보기'], ['view', 'Back', '시점'], ['sys', 'Start', '일시 정지']],
};
// =============================================================== HELP: a drawn keyboard and mouse with the working keys coloured by what they do
const HELP = { draw: null };
(() => {
  const U = (c, l, w = 1) => ({ c, l, w }), row = (s) => [...s].map((k) => U('Key' + k, k)), ROWS = [
    [U('Escape', 'Esc'), ...[...'1234567890'].map((k) => U('Digit' + k, k)), U('', '-'), U('', '='), U('', '←', 2)],
    [U('Tab', 'Tab', 1.5), ...row('QWERTYUIOP'), U('', '['), U('', ']'), U('', '\\', 1.5)],
    [U('', 'Caps', 1.75), ...row('ASDFGHJKL'), U('', ';'), U('', "'"), U('', 'Enter', 2.25)],
    [U('ShiftLeft', 'Shift', 2.25), ...row('ZXCVBNM'), U('', ','), U('', '.'), U('', '/'), U('ShiftRight', 'Shift', 2.75)],
    [U('', 'Ctrl', 1.5), U('', 'Win', 1.25), U('', 'Alt', 1.25), U('Space', 'Space', 6.5), U('', '한/영', 1.5), U('', 'Alt', 1.5), U('', 'Ctrl', 1.5)]];
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; }, box = $('keymap');
  const both = (a, b) => (b ? [el('span', 'nf', a), el('span', 'fl', b)] : [el('span', '', a)]); // second text: when up and down are inverted
  const key = ({ c, l, w }) => { const u = KEYMAP.keys[c], k = el('div', 'key' + (u ? ' on k-' + u[0] : '')); k.style.flexGrow = w; if (c) k.dataset.code = c; k.append(el('b', '', l)); if (u) k.append(...both(u[1], u[2])); return k; };
  const kb = el('div', 'kb'); kb.setAttribute('aria-hidden', 'true'); for (const r of ROWS) { const d = el('div', 'kr'); d.append(...r.map(key)); kb.append(d); }
  const side = el('div', 'kside'); side.setAttribute('aria-hidden', 'true'); const m = KEYMAP.mouse; const ms = el('div', 'mouse');
  ms.innerHTML = '<svg viewBox="0 0 100 132"><path class="k-' + m.left[0] + '" d="M47 4C22 4 8 20 8 44v14h39z"/><path class="k-' + m.right[0] + '" d="M53 4c25 0 39 16 39 40v14H53z"/><path class="body" d="M8 64h84v22c0 26-17 42-42 42S8 112 8 86z"/><rect x="45" y="20" width="10" height="24" rx="5"/><path class="mv k-' + m.move[0] + '" d="M50 76l7 9h-14zM50 116l7-9h-14zM30 96l9-7v14zM70 96l-9-7v14z"/></svg>';
  for (const k of ['left', 'right', 'move']) { const d = el('p', 'm-' + k + ' t-' + m[k][0]); d.append(el('small', '', { left: '왼쪽 버튼', right: '오른쪽 버튼', move: '움직이기' }[k]), el('b', '', m[k][1])); ms.append(d); }
  const ar = el('div', 'arrows'); const sp = () => el('i'); ar.append(sp(), key(U('ArrowUp', '↑')), sp(), key(U('ArrowLeft', '←')), key(U('ArrowDown', '↓')), key(U('ArrowRight', '→'))); side.append(ms, ar);
  const top = el('div', 'kbwrap'); top.dir = 'ltr'; top.append(kb, side);
  const groups = (list) => { const lg = el('div', 'kgroups'); for (const [id, name, items] of list) { const s = el('section'), dl = el('dl'); s.append(el('h3', 't-' + id, name), dl); for (const [ks, d, d2] of items) { const dt = el('dt'); ks.split('|').forEach((q) => dt.append(el('kbd', 'k-' + id, q))); const dd = el('dd'); dd.append(...both(d, d2)); dl.append(dt, dd); } lg.append(s); } return lg; };
  const pad = el('section', 'pad'), pl = el('ul'); pad.append(el('h3', '', '게임패드'), pl); for (const [id, k, d] of KEYMAP.pad) { const li = el('li'); li.append(el('kbd', 'k-' + id, k), document.createTextNode(d)); pl.append(li); }
  const kb1 = el('div', 'for-keys'), tch = el('div', 'for-touch'), demo = el('div', 'demo'); demo.setAttribute('aria-hidden', 'true'); kb1.append(top, groups(KEYMAP.groups)); tch.append(demo, el('p', 'note', '버튼 두 개 사이를 누르면 두 개가 함께 눌립니다. 휴대폰을 돌리면 화면 배치가 바뀝니다.'), groups(KEYMAP.touch)); box.append(kb1, tch, pad);
  HELP.draw = () => { demo.style.width = ''; const w = Math.min(demo.clientWidth || 0, innerHeight < 480 ? 300 : 460); if (!w) return; const u = w / 390, h = 290 * u, k = TOUCH.u; demo.style.width = w + 'px'; demo.style.height = h + 'px'; TOUCH.u = u; TOUCH.draw(demo, TOUCH.layout(w, h, true, u, { t: 0, r: 0, b: 0, l: 0 })); TOUCH.u = k; };
  // press a key while this sheet is open and its drawing goes down
  const lit = (e, on) => { if ($('help').hidden) return; const k = box.querySelector(`[data-code="${e.code}"]`); if (!k) return; if (on && ['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code) && !(e.target.closest?.('button') && e.code !== 'Tab') && e.code !== 'Tab') e.preventDefault(); k.classList.toggle('down', on); };
  addEventListener('keydown', (e) => lit(e, true)); addEventListener('keyup', (e) => lit(e, false)); addEventListener('blur', () => box.querySelectorAll('.down').forEach((n) => n.classList.remove('down')));
})();
