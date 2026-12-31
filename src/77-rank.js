// =============================================================== RANKINGS: Supabase functions from supabase/setup.sql, called with plain fetch. Without a connection the game plays as before
const DB = { url: 'https://wjkmofrqolhlovsahdfo.supabase.co', key: 'sb_publishable_PfOroAmHyr7AiGlGdwQ9rg_6vw-mv5P' }; // both are meant to be public; the tables only open through the functions
const LANDS = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' '); // same order as assets/img/flags.webp, 16 to a row
const RANK = (() => {
  const R = { board: 'strike' }, cache = new Map(), el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
  const call = async (fn, body) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(`${DB.url}/rest/v1/rpc/canyon_${fn}`, { method: 'POST', signal: c.signal, headers: { apikey: DB.key, 'content-type': 'application/json' }, body: JSON.stringify(body) }), j = await r.json(); if (!r.ok) throw new Error(j.message || r.status); return j; } finally { clearTimeout(t); } };
  const player = () => { if (!/^[0-9a-f-]{36}$/.test(OPT.player || '')) { const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128; const h = [...b].map((v) => v.toString(16).padStart(2, '0')).join(''); OPT.player = h.replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-'); store.save(); } return OPT.player; };
  const boardOf = (mode, diff = OPT.diff, st = OPT.stage) => (mode === 'race' ? `race_${diff}` : mode === 'strike' ? `strike${st}` : mode); // the operation has one board for each stage
  const land = () => { if (LANDS.includes(OPT.country)) return OPT.country; for (const l of navigator.languages || []) { const c = l.split('-').pop().toUpperCase(); if (l.includes('-') && LANDS.includes(c)) return c; } return { ko: 'KR', ja: 'JP', 'zh-CN': 'CN', 'zh-TW': 'TW', es: 'ES', fr: 'FR', de: 'DE', 'pt-BR': 'BR' }[LANG.id] || ''; };
  const landName = (c) => { try { return new Intl.DisplayNames([LANG.id], { type: 'region' }).of(c) || c; } catch (e) { return c; } };
  const flag = (c) => { const n = el('i', 'flag'), i = LANDS.indexOf(c); if (i >= 0) n.style.backgroundPosition = `${(i % 16) / 15 * 100}% ${Math.floor(i / 16) / 15 * 100}%`; n.title = landName(c); n.setAttribute('role', 'img'); n.setAttribute('aria-label', landName(c)); return n; };
  const top = (board, limit) => { const k = `${board}:${limit}`, c = cache.get(k); if (c && performance.now() - c.t < 60000) return c.p; const p = call('top', { p_board: board, p_limit: limit, p_player: OPT.player || null }); cache.set(k, { t: performance.now(), p }); p.catch(() => cache.delete(k)); return p; };
  const fill = async (box, board, limit) => { // names come from strangers: always written as text, never as HTML
    const id = (box.want = `${board}:${limit}`), say = (s) => box.replaceChildren(el('li', 'say', _t(s))); if (box.shown !== id) say('불러오는 중'); let rows; try { rows = await top(board, limit); } catch (e) { if (box.want === id) { box.shown = ''; say('순위표에 연결하지 못했습니다.'); } return; }
    if (box.want !== id) return; box.shown = id; if (!rows.length) return say('아직 기록이 없습니다. 첫 번째로 이름을 올려 보십시오.'); const race = board.startsWith('race');
    box.replaceChildren(...rows.map((r) => { const n = el('li', r.me ? 'me' : ''), nm = el('b'); nm.append(el('bdi', '', r.name)); n.append(el('span', 'no', r.rank), flag(r.country), nm); if (!race) n.append(el('span', 'lv-tag', _t(DIFF[r.diff].name))); n.append(el('span', 'val', race ? fmtT(r.value / 1000, 2) : r.value.toLocaleString(LANG.num))); return n; }));
  };
  R.flag = flag;
  // title screen: the first five of the selected mode
  let wait = 0; R.title = () => { const m = MENU.sel, box = $('top'); box.hidden = m === 'free'; clearTimeout(wait); if (m === 'free' || !box.offsetWidth) return; $('top-h').textContent = _t(m === 'survive' ? '순위' : '{0} 순위', m === 'strike' ? `STAGE ${OPT.stage}` : _t(DIFF[OPT.diff].name)); wait = setTimeout(() => fill($('top-list'), boardOf(m), 5), 180); };
  // full list
  R.open = () => { const m = GAME.over?.mode || MENU.sel; R.mode = m === 'free' || !m ? 'strike' : m; R.diff = GAME.over ? GAME.diff0 : OPT.diff; R.stage = String(GAME.over?.stage || OPT.stage); R.draw(); };
  R.draw = () => { for (const b of $('rank-mode').children) b.setAttribute('aria-pressed', b.dataset.rank === R.mode); $('rank-stage').hidden = R.mode !== 'strike'; for (const b of $('rank-stage').children) b.setAttribute('aria-pressed', b.dataset.rank === R.stage); $('rank-diff').hidden = R.mode !== 'race'; for (const b of $('rank-diff').children) b.setAttribute('aria-pressed', b.dataset.rank === R.diff); fill($('rank-list'), boardOf(R.mode, R.diff, R.stage), 100); };
  $('ranks').addEventListener('click', (e) => { const v = e.target.dataset?.rank; if (!v) return; if (DIFF[v]) R.diff = v; else if (+v) R.stage = v; else R.mode = v; R.draw(); });
  // one number per flight, so that the server can time it
  R.start = (mode) => { GAME.diff0 = OPT.diff; GAME.mixed = false; GAME.run = mode === 'free' ? null : call('start', { p_mode: mode === 'strike' ? `strike${GAME.stage}` : mode, p_diff: OPT.diff }).catch(() => null); };
  // result screen
  let last = null; const say = (s, ...v) => { $('reg-msg').textContent = s ? _t(s, ...v) : ''; };
  R.lands = () => { const s = $('reg-land'), v = s.value || land(); let co; try { co = new Intl.Collator(LANG.id).compare; } catch (e) { /* plain order */ } s.replaceChildren(new Option(_t('나라'), ''), ...LANDS.map((c) => [landName(c), c]).sort((a, b) => (co ? co(a[0], b[0]) : a[0] < b[0] ? -1 : 1)).map((a) => new Option(a[0], a[1]))); s.value = v; };
  R.result = async (res) => {
    const f = $('reg'), ok = res.mode !== 'free' && (res.mode === 'race' || GAME.score > 0); last = null; f.hidden = true; $('reg-done').hidden = true; say(''); if (!ok) return; if (GAME.mixed) return say('비행 중에 난이도를 바꾼 판은 순위에 올릴 수 없습니다.'); if (res.mode === 'strike' && res.t < 20) return say('20초 넘게 비행해야 순위에 올릴 수 있습니다.'); // the server refuses shorter ones
    const cur = GAME.run, run = await cur; if (GAME.over !== res || GAME.run !== cur) return; if (!run) return say('순위표에 연결하지 못했습니다.');
    last = { p_run: run, p_value: res.mode === 'race' ? Math.round(res.T * 1000) : GAME.score, p_secs: Math.round(res.t * 100) / 100 }; $('reg-name').value = OPT.nick || ''; R.lands(); $('reg-send').disabled = false; f.hidden = false;
  };
  $('reg').addEventListener('submit', async (e) => {
    e.preventDefault(); const job = last, name = [...$('reg-name').value.normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, 10).join('').trim(), c = $('reg-land').value; if (!job) return; if (!name) { say('닉네임을 입력하십시오.'); return $('reg-name').focus(); } if (!c) { say('나라를 고르십시오.'); return $('reg-land').focus(); }
    $('reg-send').disabled = true; say('등록하는 중'); OPT.nick = name; OPT.country = c; const p_player = player(); store.save();
    try { const r = await call('submit', { ...job, p_player, p_name: name, p_country: c }); cache.clear(); $('top-list').shown = $('rank-list').shown = ''; if (last !== job) return; last = null; $('reg').hidden = true; $('reg-done').hidden = false; say(r.best ? '{0}위로 등록했습니다.' : '이전 기록이 더 좋습니다. 내 순위는 {0}위입니다.', r.rank); $('reg-done').focus(); }
    catch (err) { if (last !== job) return; $('reg-send').disabled = false; say(/bad name/.test(err.message) ? '닉네임에 쓸 수 없는 글자가 있습니다.' : '등록하지 못했습니다. 다시 눌러 주십시오.'); }
  });
  R.lang = () => { $('top-list').shown = $('rank-list').shown = ''; R.title(); if (UI.open === 'ranks') R.draw(); if (!$('reg').hidden) R.lands(); };
  addEventListener('resize', () => { if (!$('title').hidden) R.title(); });
  return R;
})();
