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
function settings() {
  stopTimer(); session = null; setNav('settings'); const c = cfg(); const u = USE.get();
  const field = 'w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm focus:bg-light-surface-container-lowest focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';
  const sec = (t, d, inner) => `<div class="${card} flex flex-col gap-gutter-md"><div><h3 class="font-headline text-headline-md">${t}</h3>${d ? `<p class="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">${d}</p>` : ''}</div>${inner}</div>`;
  const row = (l, inner, hint) => `<div class="flex flex-col gap-gutter-xs"><span class="font-label text-label-md">${l}</span>${inner}${hint ? `<span class="font-body text-label-sm text-light-on-surface-variant">${hint}</span>` : ''}</div>`;
  show(`<div class="max-w-2xl mx-auto flex flex-col gap-gutter-lg">
    <div><button type="button" onclick="landing()" class="${btnGhost}">${icon('arrow_back')}<span>Menu utama</span></button></div>
    ${sec('Tampilan', 'Berlaku langsung dan diingat di browser ini.',
      row('Tema', SEG('theme', [['light', 'Terang'], ['dark', 'Gelap'], ['auto', 'Ikuti sistem']], pf('theme'))) +
      row('Ukuran huruf dan tampilan', SEG('font', [['100', 'Normal'], ['110', 'Besar'], ['125', 'Sangat besar']], pf('font'))) +
      row('Halaman soal saat tema gelap', SEG('pages', [['normal', 'Asli'], ['dim', 'Redup'], ['invert', 'Balik warna']], pf('pages')), 'Gambar halaman buku berlatar putih. "Redup" mengurangi silau, "Balik warna" membuatnya gelap (grafik dan foto ikut terbalik).'))}
    ${sec('Saat tes', '',
      row('Bunyi peringatan', SEG('beep', [['1', 'Hidup'], ['0', 'Mati']], pf('beep')), 'Dua bunyi saat sisa 5 menit, tiga bunyi saat sisa 1 menit.') +
      row('Petunjuk waktu per bagian (kotak putus-putus)', SEG('soft', [['1', 'Tampil'], ['0', 'Sembunyikan']], pf('soft')), 'Timer utama tetap tampil.') +
      row('Nama peserta bawaan', `<input type="text" id="pn" value="${esc(store.get('ieltsName', ''))}" placeholder="Nama" class="${field}">`))}
    ${sec('Hemat API', 'API hanya dipakai di tempat yang memang butuh AI. Sisanya gratis dan berjalan di komputer Anda.',
      row('Mode', SEG('apiMode', [['hemat', 'Hemat otomatis'], ['semua', 'Semua fitur'], ['mati', 'Matikan API']], pf('apiMode')), 'Hemat otomatis: API hanya untuk Writing dan Speaking. Fitur lain memakai tombol Salin prompt (gratis).') +
      `<div id="apiTable" class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">${apiTable()}</div>` +
      row('Nilai Writing dan Speaking otomatis begitu tes selesai', SEG('autoEval', [['1', 'Otomatis'], ['0', 'Tunggu klik']], pf('autoEval')), 'Hanya jalan bila API key diisi. Satu hasil dinilai sekali saja.') +
      row('Model hemat untuk percakapan (examiner Speaking, tanya Belajar)', `<input type="text" id="ml" value="${esc(pf('modelLight'))}" class="${field}">`, 'Kosongkan untuk memakai model utama di bawah. Penilaian Writing tetap memakai model utama.') +
      `<div class="flex flex-wrap items-center gap-gutter-md font-body text-body-md text-light-on-surface-variant"><span>Pemakaian tercatat: <b id="uc">${u.calls || 0}</b> panggilan, ${(u.inp || 0).toLocaleString('id-ID')} token masuk, ${(u.out || 0).toLocaleString('id-ID')} token keluar${u.since ? ' sejak ' + fmtDT(u.since) : ''}.</span>${icb('undo', 'Nol-kan', 'usageReset()')}</div>`)}
    ${sec('API key dan audio', 'Key hanya disimpan selama tab ini terbuka, lalu hilang saat tab ditutup, jadi isi ulang tiap kali memakai. Di versi online (alamat github.io), sebaiknya jangan isi key milik Anda; unduh salinan ke komputer dan jalankan dari sana. Biaya API ditagih terpisah dari langganan Claude, sesuai jumlah teks yang dikirim dan diterima. Penilaian Writing dan percakapan Speaking memakai kredit paling banyak. Pasang batas pengeluaran bulanan (spend limit) di console.anthropic.com, menu Settings, bagian Limits, dan isi kredit secukupnya.',
      row('API key Anthropic', /\.github\.io$/i.test(location.hostname) ? `<input type="password" id="k" value="" disabled placeholder="Dinonaktifkan di versi web publik" class="${field}">` : `<input type="password" id="k" value="${esc(c.key)}" placeholder="sk-ant-..." class="${field}">`, /\.github\.io$/i.test(location.hostname) ? 'Fitur AI tidak tersedia di versi github.io demi keamanan kunci Anda. Unduh repo ini dan buka index.html di komputer untuk memakainya.' : '') +
      row('Model utama', `<input type="text" id="m" value="${esc(c.model)}" class="${field}">`) +
      row('Folder induk audio (diakhiri garis miring)', `<div class="relative flex items-center"><span class="absolute left-3 text-light-on-surface-variant pointer-events-none">${icon('folder_open')}</span><input type="text" id="ab" value="${esc(c.audioRoot)}" class="${field} pl-10"></div>`, 'Alamat folder induk file audio Anda.'))}
    ${sec('Data', 'Riwayat tes disimpan di browser ini. Untuk memindah ke komputer lain, pakai Ekspor dan Impor di menu Statistik.',
      `<div class="flex flex-wrap gap-gutter-sm">${icb('audiooff', 'Hapus pilihan audio manual', 'resetAudio()')}${icb('image', 'Cek gambar halaman soal', 'pgAudit()')}${icb('trash', 'Hapus semua riwayat tes', 'histClearAll()')}${icb('undo', 'Kembalikan tampilan bawaan', 'prefsReset()')}</div><p id="pgOut" class="font-body text-body-md text-light-on-surface-variant"></p>`)}
    <div class="flex flex-wrap items-center gap-gutter-sm">${icb('save', 'Simpan pengaturan', 'saveSettings()', 'ic-btn-primary')}<span class="font-body text-label-sm text-light-on-surface-variant">Pilihan tema dan sakelar tersimpan langsung; tombol ini untuk isian teks (key, model, folder, nama).</span></div></div>`);
}
function saveSettings() {
  try { const kv = document.getElementById('k').value.trim(); if (kv) sessionStorage.setItem('ieltsKey', kv); else sessionStorage.removeItem('ieltsKey'); } catch (_) {}
  store.del('ieltsKey');
  store.set('ieltsModel', document.getElementById('m').value.trim() || 'claude-sonnet-5-5');
  const ab = document.getElementById('ab').value.trim(); if (ab) store.set('ieltsAudioRoot', ab); else store.del('ieltsAudioRoot');
  PREF.set('modelLight', document.getElementById('ml').value.trim());
  const pn = document.getElementById('pn').value.trim(); if (pn) store.set('ieltsName', pn);
  refreshApiDot(); alert('Tersimpan.');
  const e = document.getElementById('apiTable'); if (e) e.innerHTML = apiTable();
};
function usageReset() { store.del('ieltsUsage'); settings(); }
function histClearAll() { if (confirm('Hapus SEMUA riwayat percobaan? Ini tidak bisa dibatalkan. Ekspor dulu di menu Statistik bila perlu.')) { HIST.set([]); alert('Riwayat dihapus.'); } }
function prefsReset() { Object.keys(PDEF).forEach(k => { if (!['apiMode', 'autoEval', 'modelLight'].includes(k)) store.del('pref.' + k); }); applyPrefs(); settings(); }

// Menu Tentang (gaya online test)
const ABOUT = [
  'Simulator ini lahir dari kegelisahan Prasha saat mulai menyiapkan diri untuk tes IELTS. Kursus dan tes percobaan berbayar tidak murah, sementara ia ingin tetap berlatih serius dan hemat. Maka ia mencoba berlatih sendiri di rumah dan merakit ruang latihan yang terasa seperti tes sungguhan, lengkap dengan soal, audio, pengatur waktu, dan perkiraan nilai.',
  'Tujuannya sederhana: untuk belajar. Simulator ini membantu Anda membiasakan diri dengan bentuk tes, melihat bagian mana yang masih lemah, dan mengukur kemajuan dari waktu ke waktu. Hasilnya tidak resmi, karena band Listening dan Reading dihitung dari tabel konversi umum dan penilaian Writing serta Speaking oleh AI hanya perkiraan. Untuk skor resmi, tetap ikuti tes di penyelenggara IELTS.',
  'Dibuat oleh Muhammad Prasha Risfi Silitonga, seorang peneliti dan akademisi.',
  'Lisensi: MIT. Kode ini bebas dipakai dan diubah dengan mencantumkan hak cipta penulis. Soal latihan resmi IELTS atau Cambridge tidak disertakan.'
];
function about() {
  stopTimer(); session = null; setNav('about');
  show(`<section style="max-width:820px;margin:0 auto;padding:8px 0 24px"><h2 class="font-headline text-headline-md" style="margin:0 0 20px">Tentang Simulasi</h2>${ABOUT.map(t => `<p style="font-size:17px;line-height:1.85;text-align:justify;margin:0 0 20px">${esc(t)}</p>`).join('')}</section>`);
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
