/* Themes and display preferences, the Settings page, API saving mode, About page.
   Loaded last. */
const PREF = { get(k, d) { return store.get('pref.' + k, d); }, set(k, v) { store.set('pref.' + k, v); } };
const PDEF = { theme: 'light', font: '100', pages: 'dim', beep: '1', soft: '1', apiMode: 'hemat', autoEval: '1', modelLight: 'claude-haiku-5-5' };
const pf = k => PREF.get(k, PDEF[k]);

// Tema dan tampilan
const _mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function applyPrefs() {
  const t = pf('theme'), dark = t === 'dark' || (t === 'auto' && _mq && _mq.matches);
  const h = document.documentElement;
  h.setAttribute('data-theme', dark ? 'dark' : 'light');
  h.setAttribute('data-pages', pf('pages'));
  h.setAttribute('data-soft', pf('soft') === '1' ? 'on' : 'off');
  h.style.zoom = pf('font') === '100' ? '' : String(+pf('font') / 100);
}
if (_mq && _mq.addEventListener) _mq.addEventListener('change', applyPrefs);
applyPrefs();

// Hemat API
/* fitur: eval = penilaian Writing/Speaking dan examiner Speaking; explain = penjelasan soal Listening/Reading; learn = tanya Claude di Belajar */
function webOnly() { return /\.github\.io$/i.test(location.hostname); }
function apiOn(f) {
  if (!cfg().key) return false;
  const m = pf('apiMode');
  if (m === 'mati') return false;
  if (m === 'semua') return true;
  return f === 'eval';
}
const USE = { get() { try { return JSON.parse(store.get('ieltsUsage', '{}')); } catch (_) { return {}; } },
  add(i, o) { const u = USE.get(); u.calls = (u.calls || 0) + 1; u.inp = (u.inp || 0) + (i || 0); u.out = (u.out || 0) + (o || 0); u.since = u.since || new Date().toISOString(); store.set('ieltsUsage', JSON.stringify(u)); } };
async function askModel(system, messages, maxTokens) {
  const c = cfg(); if (!c.key) throw new Error('API key belum diisi.');
  const chat = !!system;                                   /* percakapan (examiner Speaking, tanya Belajar) */
  const model = chat && pf('modelLight').trim() ? pf('modelLight').trim() : c.model;
  let msgs = messages; if (chat && msgs.length > 10) msgs = msgs.slice(-9);
  const cap = chat ? 450 : 2000;
  const body = { model, max_tokens: Math.min(maxTokens || 1000, pf('apiMode') === 'semua' ? 2500 : cap), messages: msgs }; if (system) body.system = system;
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify(body) });
  const d = await r.json(); if (!r.ok) throw new Error((d.error && d.error.message) || r.status);
  if (d.usage) USE.add(d.usage.input_tokens, d.usage.output_tokens);
  return d.content.map(x => x.text || '').join('');
};

/* penilaian Writing/Speaking otomatis begitu hasil tampil (tanpa klik), sekali per prompt */
const _autoDone = new Set();
const _evalBlock0 = evalBlock;
evalBlock = function (prompt, extra) {
  const h = _evalBlock0(prompt, extra);
  if (apiOn('eval') && pf('autoEval') === '1' && !_autoDone.has(prompt)) {
    _autoDone.add(prompt);
    setTimeout(() => { if (document.getElementById('evalOut') && lastPrompt === prompt) autoEval(); }, 400);
  }
  return h;
};
const _sessionSummary0 = sessionSummary;
sessionSummary = function () {
  const r = _sessionSummary0.apply(this, arguments);
  if (apiOn('eval') && pf('autoEval') === '1' && session) {
    ['writing', 'speaking'].forEach((k, i) => {
      const x = session.res && session.res[k];
      if (x && x.prompt && !_autoDone.has(x.prompt)) { _autoDone.add(x.prompt); setTimeout(() => { if (document.getElementById('apiout-' + k)) apiBand(k); }, 600 + i * 1500); }
    });
  }
  return r;
};

// Bunyi peringatan waktu
let _ac = null;
function beep(n) {
  try { _ac = _ac || new (window.AudioContext || window.webkitAudioContext)(); const t0 = _ac.currentTime;
    for (let i = 0; i < n; i++) { const o = _ac.createOscillator(), g = _ac.createGain(); o.frequency.value = 880; o.connect(g); g.connect(_ac.destination);
      g.gain.setValueAtTime(0.0001, t0 + i * .32); g.gain.exponentialRampToValueAtTime(.25, t0 + i * .32 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + i * .32 + .24); o.start(t0 + i * .32); o.stop(t0 + i * .32 + .26); } } catch (_) {}
}
const _exSoft0 = exSoft;
exSoft = function (left) {
  if (pf('beep') === '1' && ex && ex.minutes > 5) { ex._b = ex._b || {}; if ((left === 300 || left === 60) && !ex._b[left]) { ex._b[left] = 1; beep(left === 300 ? 2 : 3); } }
  return _exSoft0.apply(this, arguments);
};

// Pengaturan

// Tombol ikon dengan awan nama
const ICB = { save: '<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3"/><path d="M8 21v-7h8v7"/>', trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/>', undo: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>', image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/><path d="M9 9v.01"/>', audiooff: '<path d="M4 15v-3a8 8 0 0 1 14-5.3"/><path d="M4 15h3v5H4z"/><path d="M17 15h3v5h-3z"/><path d="M3 3l18 18"/>' };
function icb(k, label, onclick, extra) {
  return `<button type="button" onclick="${onclick}" class="ic-btn ic-btn-box ${extra || ''}" data-tip="${label}" aria-label="${label}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICB[k]}</svg></button>`;
}
ICB.copy = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>';
ICB.download = '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>';
ICB.upload = '<path d="M12 16V5"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/>';
ICB.eye = '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
ICB.back = '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>';
ICB.home = '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>';
ICB.refresh = '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v5h-5"/>';
ICB.external = '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>';
ICB.login = '<path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4"/><path d="m15 8 4 4-4 4"/><path d="M19 12H9"/>';
ICB.play = '<path d="M7 4.5v15l12-7.5z"/>';
ICB.info = '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8v.01"/>';
function ICB_SVG(k) { return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICB[k]}</svg>`; }
function quickTheme() { prefSeg('theme', document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }
const SEG = (name, opts, val) => `<div class="inline-flex flex-wrap gap-gutter-xs" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" onclick="prefSeg('${name}','${v}')" class="px-gutter-md py-gutter-xs rounded border font-label text-label-md ${String(val) === v ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-variant'}">${l}</button>`).join('')}</div>`;
function prefSeg(name, v) {
  PREF.set(name, v); applyPrefs();
  document.querySelectorAll(`[data-seg="${name}"] button`).forEach(b => {
    const on = b.dataset.v === v;
    b.className = 'px-gutter-md py-gutter-xs rounded border font-label text-label-md ' + (on ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-variant');
  });
  if (name === 'apiMode') { const e = document.getElementById('apiTable'); if (e) e.innerHTML = apiTable(); }
}
function apiTable() {
  const row = (n, f, free) => `<tr class="border-t border-light-outline-variant"><td class="py-gutter-xs pr-gutter-md">${n}</td><td class="py-gutter-xs font-label ${apiOn(f) || (!cfg().key && false) ? 'text-light-primary' : ''}">${pf('apiMode') === 'mati' || !cfg().key ? 'Gratis (salin prompt)' : (apiOn(f) ? 'Pakai API' : 'Gratis (salin prompt)')}</td><td class="py-gutter-xs text-light-on-surface-variant">${free}</td></tr>`;
  return `<table class="w-full text-left font-body text-body-md"><tbody>
    ${row('Penilaian Writing', 'eval', 'Wajib butuh AI')}${row('Examiner dan penilaian Speaking', 'eval', 'Wajib butuh AI')}
    ${row('Penjelasan soal Listening dan Reading', 'explain', 'Kunci sudah ada tanpa AI')}${row('Tanya Claude di Belajar', 'learn', 'Materi sudah tertulis')}
    <tr class="border-t border-light-outline-variant"><td class="py-gutter-xs pr-gutter-md">Nilai Listening dan Reading, band, statistik</td><td class="py-gutter-xs">Tanpa API</td><td class="py-gutter-xs text-light-on-surface-variant">Dihitung otomatis di komputer</td></tr></tbody></table>`;
}
/* ---------- Menu Pengaturan: baris pendek dengan tombol ikon ---------- */
const SI = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m5 17 5-6 4 5 2-2 3 3"/>',
  imageoff: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m5 17 5-6 4 5M3 3l18 18"/>',
  dim: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M15 8h3M15 12h3M15 16h3"/>',
  invert: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/><path d="M12 8h4M12 12h5M12 16h4"/>',
  play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M8 5v14M16 5v14"/>',
  full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  belloff: '<path d="M6 16v-5c0-1 .3-2 .8-3M9 5.700A6 6 0 0 1 18 11v4M4 18h13M10 21h4M3 3l18 18"/>',
  leaf: '<path d="M20 4C10 4 5 9 5 15c0 3 2 5 5 5 7 0 10-7 10-16z"/><path d="M4 21 14 11"/>',
  spark: '<path d="M11 4c.6 4.500 2.500 6.400 7 7-4.500.6-6.400 2.500-7 7-.6-4.500-2.500-6.400-7-7 4.500-.6 6.400-2.500 7-7z"/><path d="M18.500 15.500v5M16 18h5"/>',
  off: '<path d="M12 3v9"/><path d="M6.500 7a8 8 0 1 0 11 0"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  hand: '<path d="m6 3 12 9-5 1 3 6-3 1.500-3-6-4 3.500z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  undo: '<path d="M9 7 4 12l5 5"/><path d="M4 12h10a5 5 0 0 1 0 10"/>'
};
const si = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${SI[k]}</svg>`;
(function () {
  const s = document.createElement('style');
  s.textContent = `.st-wrap{max-width:42rem;margin:0 auto;display:flex;flex-direction:column;gap:16px}
.st-card{background:#fff;border:1px solid #DCDFE8;border-radius:16px;padding:20px 24px 8px}
.st-card h3{font-family:"Jost","Segoe UI",sans-serif!important;font-weight:600;font-size:22px;margin-bottom:4px}
.st-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 0;border-top:1px solid #E6E8EF}
.st-card h3+.st-row{border-top:0}
.st-row b{display:block;font-size:14px;font-weight:600}.st-row small{display:block;font-size:12px;color:#4b5563}
.st-btns{display:flex;gap:8px;margin-left:auto}
.st-b{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #DCDFE8;border-radius:10px;background:#fff;color:#191C21;font-weight:600;font-size:14px}
.st-b:hover{border-color:#004D99}.st-b[aria-pressed=true]{background:#004D99;border-color:#004D99;color:#fff}
.st-b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.st-b .fl-ic{width:22px;height:15px}.st-b .fl-ic svg{width:100%;height:100%;stroke:none}
.st-in{width:100%;max-width:270px;height:40px;padding:0 12px;border:1px solid #DCDFE8;border-radius:10px;background:#fff;color:inherit;font-size:13px;margin-left:auto}
.st-note{font-size:12px;color:#4b5563;padding:0 0 10px}
html[data-theme=dark] .st-card,html[data-theme=dark] .st-b,html[data-theme=dark] .st-in{background:#191C21;border-color:#2E323D;color:#E1E2EA}
html[data-theme=dark] .st-row{border-color:#2E323D}
html[data-theme=dark] .st-row small,html[data-theme=dark] .st-note{color:#C2C6D4}
html[data-theme=dark] .st-b[aria-pressed=true]{background:#A9C7FF;border-color:#A9C7FF;color:#003063}
@media(max-width:700px){.st-card{padding:16px 16px 6px}.st-in{max-width:none}}`;
  document.head.appendChild(s);
})();
const stBtn = (label, inner, click, on) => `<button type="button" class="st-b" title="${label}" aria-label="${label}"${on === undefined ? '' : ` aria-pressed="${!!on}"`} onclick="${click}">${inner}</button>`;
const stRow = (title, sub, ctl) => `<div class="st-row"><div><b>${title}</b><small>${sub}</small></div>${ctl}</div>`;
const stSet = (name, v) => { PREF.set(name, v); applyPrefs(); if (window.bgApply) window.bgApply(); settings(); };
function stFont(step) { const a = ['100', '110', '125']; let i = a.indexOf(pf('font')); i = step === 0 ? 0 : Math.max(0, Math.min(2, i + step)); stSet('font', a[i]); }
function stFull() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
function stText(id, v) {
  v = v.trim();
  if (id === 'k') { try { if (v.trim()) sessionStorage.setItem('ieltsKey', v.trim()); else sessionStorage.removeItem('ieltsKey'); } catch (_) {} store.del('ieltsKey'); refreshApiDot(); }
  if (id === 'm') store.set('ieltsModel', v || 'claude-sonnet-5-5');
  if (id === 'ab') { if (v) store.set('ieltsAudioRoot', v); else store.del('ieltsAudioRoot'); }
  if (id === 'pn') { if (v) store.set('ieltsName', v); else store.del('ieltsName'); }
}
function settings() {
  const keep = document.getElementById('st-root') ? window.scrollY : null;
  stopTimer(); session = null; setNav('settings'); const c = cfg();
  const opts = (name, list, def) => `<div class="st-btns">${list.map(([v, l, ic]) => stBtn(l, si(ic), `stSet('${name}','${v}')`, String(PREF.get(name, def === undefined ? PDEF[name] : def)) === v)).join('')}</div>`;
  const input = (id, label, val, type, ph) => `<input id="${id}" class="st-in" type="${type || 'text'}" aria-label="${label}" value="${esc(val)}" placeholder="${ph || ''}" autocomplete="off" onchange="stText('${id}', this.value)">`;
  const card = (title, rows) => `<div class="st-card"><h3>${title}</h3>${rows}</div>`;
  const lang = window.LANG === 'en' ? 'en' : 'id';
  const flags = `<div class="st-btns">${[['id', 'Indonesia'], ['en', 'English']].map(([v, l]) => stBtn(l, `<span class="fl-ic">${window.FLAGS ? window.FLAGS[v].replace(/ukc/g, 'ukc3') : v}</span>`, `setLang('${v}')`, lang === v)).join('')}</div>`;
  show(`<div id="st-root" class="st-wrap">
    ${card('Tampilan',
      stRow('Bahasa', 'Indonesia atau Inggris', flags) +
      stRow('Tema', 'Terang, gelap, atau ikut sistem', opts('theme', [['light', 'Terang', 'sun'], ['dark', 'Gelap', 'moon'], ['auto', 'Ikuti sistem', 'auto']])) +
      stRow('Ukuran tulisan', `<span data-notr>${pf('font')}%</span>`, `<div class="st-btns">${stBtn('Perkecil', '<span data-notr>A−</span>', 'stFont(-1)')}${stBtn('Normal', '<span data-notr>Aa</span>', 'stFont(0)')}${stBtn('Perbesar', '<span data-notr>A+</span>', 'stFont(1)')}</div>`) +
      stRow('Halaman soal', 'Dipakai saat tema gelap', opts('pages', [['normal', 'Asli', 'image'], ['dim', 'Redup', 'dim'], ['invert', 'Balik warna', 'invert']])) +
      stRow('Latar siluet', 'Landmark Inggris dan musimnya', opts('bg', [['1', 'Tampil', 'image'], ['0', 'Sembunyi', 'imageoff']], '1')) +
      stRow('Gerak latar', 'Bergerak atau diam', opts('motion', [['1', 'Bergerak', 'play'], ['0', 'Diam', 'pause']], '1')) +
      stRow('Layar penuh', 'Agar fokus saat tes', `<div class="st-btns">${stBtn('Layar penuh', si('full'), 'stFull()')}</div>`))}
    ${card('Tes',
      stRow('Bunyi peringatan', 'Saat sisa 5 menit dan 1 menit', opts('beep', [['1', 'Hidup', 'bell'], ['0', 'Mati', 'belloff']])) +
      stRow('Nama peserta', 'Terisi otomatis saat tes', input('pn', 'Nama peserta', store.get('ieltsName', ''), 'text', 'Nama')))}
    ${card('AI (opsional)',
      stRow('Pemakaian API', 'Hemat, semua fitur, atau mati', opts('apiMode', [['hemat', 'Hemat otomatis', 'leaf'], ['semua', 'Semua fitur', 'spark'], ['mati', 'Matikan API', 'off']])) +
      stRow('Nilai otomatis', 'Writing dan Speaking', opts('autoEval', [['1', 'Otomatis', 'bolt'], ['0', 'Tunggu klik', 'hand']])) +
      stRow('API key', 'Anthropic', /\.github\.io$/i.test(location.hostname) ? '<input id="k" class="st-in" type="password" aria-label="API key Anthropic" disabled placeholder="Dinonaktifkan di versi web publik">' : input('k', 'API key Anthropic', c.key, 'password', 'sk-ant-...')) +
      stRow('Model', 'Model utama', input('m', 'Model utama', c.model)) +
      '<p class="st-note">Key hanya disimpan selama tab ini terbuka. Di versi online fitur AI dimatikan. Biaya API ditagih terpisah.</p>')}
    ${card('Data',
      stRow('Folder audio', 'Diakhiri garis miring', input('ab', 'Folder induk audio', c.audioRoot)) +
      stRow('Riwayat tes', 'Hapus semua', `<div class="st-btns">${stBtn('Hapus semua riwayat tes', si('trash'), 'histClearAll()')}</div>`) +
      stRow('Pengaturan awal', 'Tampilan kembali seperti semula', `<div class="st-btns">${stBtn('Kembalikan tampilan bawaan', si('undo'), 'prefsReset()')}</div>`))}
  </div>`);
  if (keep !== null) window.scrollTo(0, keep);
}
saveSettings = function () { };
function histClearAll() { if (confirm('Hapus SEMUA riwayat percobaan? Ini tidak bisa dibatalkan. Ekspor dulu di menu Statistik bila perlu.')) { HIST.set([]); alert('Riwayat dihapus.'); } }
function prefsReset() { Object.keys(PDEF).forEach(k => { if (!['apiMode', 'autoEval', 'modelLight'].includes(k)) store.del('pref.' + k); }); store.del('pref.bg'); store.del('pref.motion'); applyPrefs(); if (window.bgApply) window.bgApply(); settings(); }

/* ---------- Menu Tentang (gaya online test) ---------- */
const LINKEDIN = 'https://www.linkedin.com/in/muhammad-prasha-risfi-silitonga-518100128/';
const ABOUT = {
  id: ['Prash English Test Simulator adalah alat latihan mandiri untuk persiapan tes IELTS Academic dan General Training buatan ', ', seorang peneliti dan akademisi. Isinya simulasi tes berwaktu, materi belajar, statistik hasil, dan info tes. Soal yang disertakan hanya demo buatan sendiri, dan Anda bisa menambahkan soal sendiri. Nilai yang muncul hanya perkiraan, data latihan tersimpan di browser ini, dan aplikasi ini bukan produk resmi IELTS. Kode berlisensi MIT.'],
  en: ['Prash English Test Simulator is a self-study practice tool for IELTS Academic and General Training preparation made by ', ', a researcher and academic. It has timed test simulations, study materials, result statistics and test information. Only original demo questions are included, and you can add your own. Scores are estimates, practice data stays in this browser, and this app is not an official IELTS product. The code is MIT licensed.']
};
(function () {
  const s = document.createElement('style');
  s.textContent = `.ab-card{max-width:820px;margin:0 auto;background:#fff;border:1px solid #DCDFE8;border-radius:16px;padding:24px 30px}
.ab-card h2{font-family:"Jost","Segoe UI",sans-serif!important;font-weight:600;font-size:30px;margin-bottom:10px}
.ab-card p{font-weight:400;font-size:17px;line-height:1.9;text-align:justify}
.ab-card a{color:#004D99;text-decoration:underline;font-family:inherit!important}
html[data-theme=dark] .ab-card{background:#191C21;border-color:#2E323D;color:#E1E2EA}
html[data-theme=dark] .ab-card a{color:#A9C7FF}
@media(max-width:700px){.ab-card{padding:18px}.ab-card p{text-align:left;font-size:15.5px}}`;
  document.head.appendChild(s);
})();
function about() {
  stopTimer(); session = null; setNav('about');
  const t = ABOUT[window.LANG === 'en' ? 'en' : 'id'];
  show(`<section id="ab-root" class="ab-card" data-notr><h2>Prash English Test Simulator</h2><p>${t[0]}<a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">M.Prash</a>${t[1]}</p></section>`);
}

// Gambar halaman soal: cadangan otomatis + cek berkas
const PGLOAD = {};
function pgLoadBook(b) {
  if (PGLOAD[b]) return PGLOAD[b];
  return PGLOAD[b] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'pages-' + b + '.js'; s.onload = ok; s.onerror = () => no(new Error('pages-' + b + '.js tidak ada')); document.head.appendChild(s); });
}
function pgMissing(im, why) {
  const d = document.createElement('div');
  d.className = 'bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md font-body text-body-md text-light-on-surface-variant';
  d.textContent = 'Gambar halaman tidak ditemukan: ' + (im.getAttribute('data-p') || im.getAttribute('src')) + '. Salin folder "pages" lengkap atau file pages-' + ((String(im.getAttribute('src')).match(/pages\/([a-z0-9]+)-/i) || [])[1] || 'xx') + '.js ke folder simulator ini.';
  im.replaceWith(d);
}
function pgFix(im) {
  if (im.dataset.fx) { pgMissing(im); return; }
  im.dataset.fx = '1'; const p = im.getAttribute('src'); im.setAttribute('data-p', p);
  const m = String(p).match(/pages\/([a-z0-9]+)-/i);
  if (!m || m[1] === 'p') { pgMissing(im); return; }
  pgLoadBook(m[1]).then(() => { const d = (window.PGDATA || {})[p]; if (d) im.src = d; else pgMissing(im); }, () => pgMissing(im));
}
async function pgAudit() {
  const out = document.getElementById('pgOut'); out.textContent = 'Memeriksa...';
  const all = new Set(); const walk = o => { if (typeof o === 'string') { if (/^pages\/.+\.jpg$/i.test(o)) all.add(o); } else if (o && typeof o === 'object') for (const k in o) walk(o[k]); };
  walk(window.IELTS_DATA);
  const bad = []; const test = src => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });
  const arr = [...all]; let done = 0;
  for (let i = 0; i < arr.length; i += 40) {
    await Promise.all(arr.slice(i, i + 40).map(async p => { let ok = await test(p); if (!ok) { const m = p.match(/pages\/([a-z0-9]+)-/i); if (m && m[1] !== 'p') { try { await pgLoadBook(m[1]); ok = !!(window.PGDATA || {})[p]; } catch (_) {} } } if (!ok) bad.push(p); done++; }));
    out.textContent = 'Memeriksa... ' + done + ' / ' + arr.length;
  }
  out.textContent = bad.length ? 'Kurang ' + bad.length + ' dari ' + arr.length + ' gambar. Contoh: ' + bad.slice(0, 5).join(', ') + '. Salin folder "pages" lengkap dan file pages-*.js ke folder simulator.' : 'Semua ' + arr.length + ' gambar halaman tersedia.';
}

// Spotify: tombol masuk, muat ulang, buka penuh
function spCur() { const f = document.getElementById('sp-frame'); const s = f && f.getAttribute('src') || ''; return s.replace('/embed/', '/').replace(/\?.*$/, ''); }
function spLogin() { window.open('https://accounts.spotify.com/login?continue=' + encodeURIComponent('https://open.spotify.com/'), '_blank', 'noopener'); const m = document.getElementById('sp-msg'); if (m) m.textContent = 'Setelah masuk di tab Spotify, kembali ke sini dan tekan "Muat ulang pemutar".'; }
function spReload() { const f = document.getElementById('sp-frame'); if (!f || !f.src) { alert('Pilih playlist atau tempel link dulu.'); return; } const u = f.src; f.src = 'about:blank'; setTimeout(() => { f.src = u; }, 150); }
function spOpen() { const u = spCur(); if (!u) { alert('Pilih playlist atau tempel link dulu.'); return; } window.open(u, '_blank', 'noopener'); }
(function spExtra() {
  const add = () => {
    const f = document.getElementById('sp-frame'); if (!f || document.getElementById('sp-extra')) return;
    const d = document.createElement('div'); d.id = 'sp-extra'; d.className = 'flex flex-col gap-gutter-xs';
    d.innerHTML = '<div class="flex flex-wrap gap-gutter-xs">' +
      '<button type="button" onclick="spLogin()" class="ic-btn ic-btn-box " data-tip="Masuk Spotify" aria-label="Masuk Spotify"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4"/><path d="m15 8 4 4-4 4"/><path d="M19 12H9"/></svg></button>' +
      '<button type="button" onclick="spReload()" class="ic-btn ic-btn-box " data-tip="Muat ulang pemutar" aria-label="Muat ulang pemutar"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v5h-5"/></svg></button>' +
      '<button type="button" onclick="spOpen()" class="ic-btn ic-btn-box " data-tip="Buka penuh di Spotify" aria-label="Buka penuh di Spotify"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></button></div>' +
      '<p id="sp-msg" class="font-body text-label-sm text-light-on-surface-variant">Lagu hanya cuplikan 30 detik kalau Anda belum masuk Spotify di browser ini. Tekan Masuk Spotify, login di tab baru, lalu Muat ulang pemutar. Jika masih cuplikan, browser Anda mungkin memblokir cookie pihak ketiga (mode penyamaran atau Brave); izinkan untuk halaman ini, atau pakai Buka penuh di Spotify.</p>';
    f.parentNode.insertBefore(d, f.nextSibling);
    const old = [...f.parentNode.querySelectorAll('p')].find(p => /cuplikan 30 detik/.test(p.textContent) && p.id !== 'sp-msg'); if (old) old.remove();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

// Awan nama tombol (melayang, tidak terpotong tabel)
(function () {
  const box = document.createElement('div'); box.id = 'tipbox'; box.setAttribute('role', 'tooltip'); document.body.appendChild(box);
  let cur = null;
  function show(el) {
    const txt = el.getAttribute('data-tip'); if (!txt) return; cur = el; box.textContent = txt; box.style.opacity = '0'; box.style.display = 'block';
    const r = el.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
    let x = r.left + r.width / 2 - w / 2; x = Math.max(6, Math.min(x, innerWidth - w - 6));
    let y = r.top - h - 8; if (y < 6) y = r.bottom + 8;
    box.style.left = x + 'px'; box.style.top = y + 'px'; box.style.opacity = '1';
  }
  function hide() { cur = null; box.style.opacity = '0'; box.style.display = 'none'; }
  document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el); else if (cur) hide(); });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el) show(el); });
  document.addEventListener('focusout', hide); document.addEventListener('click', hide, true); document.addEventListener('scroll', () => { if (cur && document.body.contains(cur)) show(cur); else hide(); }, true);
})();
