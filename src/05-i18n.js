// =============================================================== LANGUAGE: the Korean text in the code is the key. The other languages are in src/lang/*.json, and build.mjs checks them and puts them here
const WORDS = {/*WORDS*/};
const LANG = { id: 'ko', rtl: false, num: 'ko', dict: null, nodes: [], seen: new WeakSet(), missing: new Set(), fn: '', cjk: false, pace: 0.085,
  names: { ko: '한국어', en: 'English', 'zh-CN': '简体中文', 'zh-TW': '繁體中文', ja: '日本語', es: 'Español', fr: 'Français', de: 'Deutsch', 'pt-BR': 'Português (Brasil)', ar: 'العربية' } };
const _t = (ko, ...v) => { let s = LANG.dict ? LANG.dict.get(ko) : ko; if (s === undefined) { s = ko; if (typeof ko === 'string' && /[가-힣]/.test(ko)) LANG.missing.add(ko); } return v.length ? s.replace(/\{(\d)\}/g, (_, i) => v[i]) : s; };
const ltr = (s) => (LANG.rtl ? `\u2066${s}\u2069` : s); // keeps "+500" and "1.2 km" in order inside Arabic
// remembers the Korean of every fixed piece of page text, so the language can change without a reload
LANG.scan = () => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), add = (n, set, s) => { const k = s.trim(); if (/[가-힣]/.test(k) && !(n.closest ? n : n.parentElement)?.closest('.d-btn')) LANG.nodes.push(() => set(s.replace(k, () => _t(k)))); };
  for (let n; (n = w.nextNode());) if (!LANG.seen.has(n) && !['SCRIPT', 'NOSCRIPT', 'OPTION'].includes(n.parentNode.tagName)) { LANG.seen.add(n); const m = n; add(m, (s) => (m.data = s), m.data); }
  for (const e of document.querySelectorAll('[placeholder]')) if (!LANG.seen.has(e)) add(e, (s) => (e.placeholder = s), e.placeholder);
  for (const e of document.querySelectorAll('[aria-label]')) if (!LANG.seen.has(e)) { LANG.seen.add(e); add(e, (s) => e.setAttribute('aria-label', s), e.getAttribute('aria-label')); }
};
const FONTS = { ja: "'Hiragino Sans', 'Yu Gothic UI', 'Noto Sans JP', Meiryo", 'zh-CN': "'PingFang SC', 'Microsoft YaHei UI', 'Noto Sans SC'", 'zh-TW': "'PingFang TC', 'Microsoft JhengHei UI', 'Noto Sans TC'", ar: "'Segoe UI', 'Geeza Pro', 'Noto Sans Arabic', Tahoma" };
LANG.set = (id) => {
  if (!LANG.names[id]) id = 'en'; LANG.id = id; LANG.rtl = id === 'ar'; LANG.num = LANG.rtl ? 'ar-u-nu-latn' : id; LANG.cjk = /^(ja|zh)/.test(id); LANG.pace = { ko: 0.085, ja: 0.08, 'zh-CN': 0.12, 'zh-TW': 0.12, ar: 0.058 }[id] || 0.048;
  LANG.dict = WORDS[id] ? new Map(WORDS.keys.map((k, i) => [k, LANG.rtl ? WORDS[id][i].replace(/[+×-](\{\d\}|[\d.]*\d)/g, ltr) : WORDS[id][i]])) : null;
  LANG.fn = `600 {s}px 'Saira Semi Condensed', ${FONTS[id] || "'Pretendard Variable', Pretendard"}, sans-serif`;
  document.documentElement.lang = id; document.documentElement.dir = LANG.rtl ? 'rtl' : 'ltr'; document.title = _t('붉은 협곡'); LANG.nodes.forEach((f) => f());
};
LANG.match = (tag) => { // zh-HK -> zh-TW, pt -> pt-BR, es-MX -> es
  const s = String(tag || '').toLowerCase(), all = Object.keys(LANG.names); if (/^zh\b/.test(s)) return /hant|tw|hk|mo/.test(s) ? 'zh-TW' : 'zh-CN'; return all.find((k) => k.toLowerCase() === s) || all.find((k) => k.slice(0, 2) === s.split('-')[0]);
};
LANG.guess = () => { for (const l of navigator.languages || [navigator.language]) { const k = LANG.match(l); if (k) return k; } return 'en'; };
for (const s of document.querySelectorAll('select[data-opt=lang]')) for (const k in LANG.names) s.add(new Option(LANG.names[k], k));
// after a choice with the mouse the arrow keys go back to the modes; someone choosing with the keyboard stays on the list
addEventListener('keydown', (e) => (LANG.keys = e.target.tagName === 'SELECT'), true); addEventListener('pointerdown', () => (LANG.keys = false), true);
OPT.lang = LANG.match(QS.get('lang')) || LANG.match(OPT.lang) || LANG.guess();
LANG.scan(); LANG.set(OPT.lang);
