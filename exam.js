/* Exam screen, history and statistics, answer review, own Spotify list.
   Loaded after the main script; it replaces some of its functions and wraps others. */
const HIST = {
  get() { try { return JSON.parse(store.get('ieltsHistory', '[]')); } catch (_) { return []; } },
  set(a) { store.set('ieltsHistory', JSON.stringify(a)); },
  upsert(x) { const a = HIST.get(); const i = a.findIndex(y => y.id === x.id); if (i >= 0) a[i] = x; else a.push(x); HIST.set(a); },
  del(id) { HIST.set(HIST.get().filter(y => y.id !== id)); }
};
let attempt = null, ex = null, prepId = null, rv = null;
const fmtDT = iso => { try { return new Date(iso).toLocaleString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (_) { return iso; } };
const mmss = s => { const a = Math.abs(s); return (s < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0'); };
const dur = s => s == null ? '-' : Math.floor(s / 60) + ' menit ' + (s % 60) + ' dtk';
const SVG_BM = '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z" stroke-linejoin="round"/></svg>';
const KCOL = { listening: '#0B6BCB', reading: '#15803D', writing: '#D97706', speaking: '#7E1A8C', overall: '#111827' };

// CSS
(function () {
  const st = document.createElement('style');
  st.textContent = `
body.exam-mode .h-1 { display: none !important; }
body.exam-mode header { position: fixed !important; top: 0; left: 0; right: 0; height: 44px; z-index: 70; }
body.exam-mode header > div { height: 44px !important; max-width: none !important; padding: 0 14px !important; }
body.exam-mode header nav, body.exam-mode header #hdr-title, body.exam-mode header #hdr-sub { display: none !important; }
body.exam-mode header .logo-mark { pointer-events: none; padding: 2px 8px !important; }
body.exam-mode header .logo-mark span { font-size: 15px !important; line-height: 1.2; }
body.exam-mode header #music-toggle { display: none !important; }
body.exam-mode footer { position: fixed !important; bottom: 0; left: 0; right: 0; height: 30px; z-index: 70; margin: 0 !important; }
body.exam-mode footer > div { padding: 0 !important; height: 30px; display: flex; align-items: center; justify-content: center; }
body.exam-mode #app { max-width: none !important; padding: 0 !important; margin: 0 !important; }
#music-panel { z-index: 80 !important; }
#exam { position: fixed; inset: 44px 0 30px 0; z-index: 50; display: flex; background: #fff; font-family: Inter, 'Segoe UI', system-ui, sans-serif; color: #111827; }
#ex-side { width: 300px; flex: none; border-right: 1px solid #e5e7eb; display: flex; flex-direction: column; padding: 16px 22px; gap: 14px; overflow-y: auto; background: #fff; }
.ex-side-h { display: flex; align-items: center; gap: 14px; font-size: 20px; font-weight: 600; }
.ex-ham { border: 0; background: none; cursor: pointer; width: 28px; height: 28px; padding: 0; color: #111827; }
.ex-ham svg { width: 26px; height: 26px; fill: currentColor; }
#ex-grid { display: grid; grid-template-columns: repeat(4, 48px); gap: 12px 16px; justify-content: center; margin-top: 4px; }
#ex-grid.few { grid-template-columns: repeat(3, 64px); }
.ex-c { width: 48px; height: 48px; border-radius: 50%; border: 0; background: #e5e7eb; color: #374151; font-size: 16px; cursor: pointer; position: relative; font-family: inherit; }
#ex-grid.few .ex-c { width: 64px; height: 64px; font-size: 15px; }
.ex-c.na { background: #ef4444; color: #fff; } .ex-c.an { background: #22c55e; color: #fff; }
.ex-c.mk, .ex-c.am { background: #7e1a8c; color: #fff; }
.ex-c.am::after { content: ''; position: absolute; top: 0; right: 0; width: 13px; height: 13px; border-radius: 50%; background: #f59e0b; border: 2px solid #fff; }
.ex-c.cur { outline: 2px solid #1f2937; outline-offset: 2px; }
.ex-legend { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; font-size: 15px; color: #374151; }
.ex-legend div { display: flex; align-items: center; gap: 12px; }
.ex-dot { width: 18px; height: 18px; border-radius: 50%; display: inline-block; position: relative; flex: none; }
.ex-dot.am::after { content: ''; position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; border-radius: 50%; background: #f59e0b; border: 1px solid #fff; }
.ex-prof { margin-top: auto; display: flex; align-items: center; gap: 12px; padding-top: 12px; }
.ex-avatar { width: 40px; height: 40px; border-radius: 50%; background: #ede9fe; color: #5b21b6; display: flex; align-items: center; justify-content: center; font-weight: 700; flex: none; }
.ex-prof b { display: block; font-size: 15px; } .ex-prof small { color: #4b5563; font-size: 12px; }
.ex-quit { border: 1px solid #d1d5db; background: #fff; border-radius: 999px; padding: 8px 16px; cursor: pointer; font-size: 14px; margin-top: 8px; }
#ex-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
#ex-top { min-height: 72px; border-bottom: 1px solid #e5e7eb; padding: 10px 36px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.ex-sel { appearance: none; background: #e0ecf8; color: #0B3D6B; border: 0; border-radius: 999px; padding: 14px 26px; font-size: 16px; font-family: inherit; cursor: pointer; max-width: 340px; }
.ex-tag { background: #e0ecf8; color: #0B3D6B; border-radius: 999px; padding: 14px 26px; font-size: 16px; }
.ex-pill { border: 1.5px solid #0B3D6B; color: #0B3D6B; border-radius: 999px; padding: 10px 18px; display: inline-flex; gap: 8px; align-items: center; background: #fff; font-size: 15px; font-family: inherit; cursor: pointer; }
.ex-pill svg { width: 18px; height: 18px; fill: currentColor; }
.ex-soft { border-style: dashed; cursor: default; color: #374151; border-color: #9ca3af; }
.ex-timer { font-weight: 600; font-variant-numeric: tabular-nums; cursor: default; }
.ex-timer.warn { background: #C8102E; color: #fff; border-color: #C8102E; }
.ex-spacer { flex: 1; }
.ex-end { background: #0B3D6B; color: #fff; border-radius: 999px; padding: 12px 26px; font-weight: 600; border: 0; cursor: pointer; font-size: 15px; font-family: inherit; }
#ex-body { flex: 1; display: flex; min-height: 0; }
.ex-left { flex: 1.3; overflow-y: auto; padding: 26px 36px; min-width: 0; }
.ex-right { flex: 1; border-left: 1px solid #e5e7eb; overflow-y: auto; padding: 26px 32px; min-width: 300px; max-width: 540px; }
.ex-left img { width: 100%; display: block; border: 1px solid #e5e7eb; border-radius: 6px; margin-bottom: 14px; }
.ex-left h3 { font-size: 20px; font-weight: 600; margin-bottom: 10px; }
.ex-q { font-size: 22px; font-weight: 700; margin-bottom: 14px; }
.ex-row { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; border: 1.5px solid #d1d5db; border-radius: 8px; padding: 6px 8px 6px 12px; }
.ex-row.cur { border-color: #0B3D6B; box-shadow: 0 0 0 3px #dbeafe; }
.ex-n { min-width: 28px; text-align: right; font-variant-numeric: tabular-nums; color: #4b5563; }
.ex-row input { flex: 1; border: 0 !important; outline: 0 !important; box-shadow: none !important; font-size: 16px; background: transparent !important; padding: 6px; min-width: 0; }
.ex-bm { border: 0; background: #f3f4f6; border-radius: 50%; width: 34px; height: 34px; flex: none; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.ex-bm svg { width: 18px; height: 18px; stroke: #374151; fill: none; stroke-width: 2; }
.ex-bm.on { background: #7e1a8c; } .ex-bm.on svg { stroke: #fff; fill: #fff; }
.ex-right textarea { width: 100%; border: 1.5px solid #0B3D6B; border-radius: 8px; padding: 14px; font-size: 16px; line-height: 1.6; font-family: inherit; resize: vertical; }
#ex-bottom { min-height: 70px; border-top: 1px solid #e5e7eb; padding: 10px 36px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
#ex-hint { color: #4b5563; font-size: 14px; flex: 1; min-width: 200px; }
.ex-nav { border: 1.5px solid #0B3D6B; color: #0B3D6B; background: #fff; border-radius: 999px; padding: 10px 22px; font-size: 15px; font-family: inherit; cursor: pointer; display: inline-flex; gap: 8px; align-items: center; margin-left: 10px; }
.ex-nav svg { width: 18px; height: 18px; fill: currentColor; }
.ex-chat { display: flex; flex-direction: column; gap: 12px; flex: 1; min-height: 0; padding: 20px 36px; }
.ex-hamtop { display: none; }
@media (max-width: 900px) {
  #ex-side { position: fixed; left: -330px; top: 0; bottom: 0; z-index: 5; transition: left .2s; width: 300px; }
  #ex-side.open { left: 0; box-shadow: 0 0 40px rgba(0,0,0,.35); }
  #ex-body { flex-direction: column; overflow-y: auto; }
  .ex-left, .ex-right { overflow: visible; max-width: none; border-left: 0; padding: 18px; }
  #ex-top { padding: 8px 14px; } #ex-bottom { padding: 8px 14px; }
  .ex-hamtop { display: inline-flex; } .ex-sel { max-width: 200px; padding: 10px 16px; }
}/* mode tes ringkas: header, footer, dan bilah tes diperkecil */
body.exam-mode header, body.exam-mode header > div { height: 30px !important; }
body.exam-mode header .brand-np { font-size: 13px; gap: 6px; line-height: 1.2; }
body.exam-mode header .brand-np img { width: 18px !important; height: 18px !important; }
body.exam-mode header .logo-mark span { font-size: 13px !important; }
body.exam-mode header .lang-pick { height: 22px; padding: 0 7px; font-size: 11px; gap: 5px; border-radius: 6px; }
body.exam-mode header .lang-pick .fl-ic { width: 16px; height: 11px; }
body.exam-mode header .lang-menu { top: 26px; }
body.exam-mode header #theme-quick { width: 24px; height: 24px; min-width: 0; min-height: 0; padding: 0; }
body.exam-mode header #theme-quick svg { width: 15px; height: 15px; }
body.exam-mode footer, body.exam-mode footer > div { height: 18px; }
body.exam-mode footer span { font-size: 10.5px !important; line-height: 1; }
body.exam-mode footer svg { width: 12px; height: 12px; display: block; }
body.exam-mode footer .contact-ic { padding: 0; min-width: 0; min-height: 0; width: auto; height: auto; }
body.exam-mode #exam { inset: 30px 0 18px 0; }
#exam #ex-top { min-height: 46px; padding: 5px 20px; gap: 8px; }
#exam .ex-sel, #exam .ex-tag { padding: 6px 16px; font-size: 13.5px; }
#exam .ex-pill { padding: 4px 12px; font-size: 13px; }
#exam .ex-pill svg { width: 15px; height: 15px; }
#exam .ex-end { padding: 6px 18px; font-size: 13px; }
#exam #ex-bottom { min-height: 40px; padding: 4px 20px; gap: 8px; }
#exam #ex-hint { font-size: 12px; line-height: 1.35; }
#exam .ex-nav { padding: 4px 14px; font-size: 13px; }
#exam .ex-left, #exam .ex-right { padding-top: 14px; padding-bottom: 14px; }
#exam .ex-chat { padding: 10px 20px; overflow-y: auto; }
#exam .ex-chat > div { flex: 1 1 0; min-height: 0; }
#exam .ex-chat #chat { min-height: 90px; max-height: none; flex: 1 1 0; }
#exam .ex-chat #micState:empty { display: none; }
@media (max-width: 900px) { #exam #ex-top, #exam #ex-bottom { padding-left: 12px; padding-right: 12px; } #exam .ex-left, #exam .ex-right { padding: 14px; } }
`;
  document.head.appendChild(st);
})();

/* show() selalu keluar dari mode ujian */
const _show0 = show;
show = function (html) { document.body.classList.remove('exam-mode'); if (prepId) { clearInterval(prepId); prepId = null; } ex = null; _show0(html); };

// Nama peserta dan percobaan
function exAskName(then) {
  stopTimer(); const names = [...new Set(HIST.get().map(a => a.name))]; const last = store.get('ieltsName', '');
  show(`<div class="max-w-xl mx-auto ${card} flex flex-col gap-gutter-md">
    <h2 class="font-headline text-headline-lg">Siapa yang mengerjakan?</h2>
    <p class="font-body text-body-md text-light-on-surface-variant">Nama dipakai untuk riwayat dan statistik. Tanggal dan jam mulai dicatat otomatis begitu tes dimulai.</p>
    <input id="exName" list="exNames" value="${esc(last)}" placeholder="Nama peserta" autocomplete="off" class="rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-lg">
    <datalist id="exNames">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist>
    <div class="flex flex-wrap gap-gutter-sm"><button type="button" id="exGo" class="${btnPrimary}">${icon('play_arrow')}<span>Mulai tes</span></button><button type="button" onclick="home()" class="ic-btn ic-btn-box" data-tip="Batal" aria-label="Batal"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12"/><path d="M18 6 6 18"/></svg></button></div></div>`);
  const go = () => { const n = document.getElementById('exName').value.trim(); if (!n) { alert('Isi nama dulu.'); return; } store.set('ieltsName', n); then(n); };
  document.getElementById('exGo').onclick = go;
  const inp = document.getElementById('exName'); inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); inp.focus(); inp.select();
}
const _startModule0 = startModule, _startSession0 = startSession;
startModule = function (kind) {
  if (plan[kind] == null) return;
  exAskName(n => { attempt = { id: Date.now(), name: n, start: new Date().toISOString(), track, mode: 'single', mods: [] }; _startModule0(kind); });
};
startSession = function () {
  const q = KINDS.filter(k => inc[k] && plan[k] != null); if (!q.length) { alert('Pilih minimal satu modul.'); return; }
  exAskName(n => { attempt = { id: Date.now(), name: n, start: new Date().toISOString(), track, mode: q.length === 4 ? 'full' : 'partial', mods: [] }; _startSession0(); });
};
function recordMod(rec) {
  if (!attempt) attempt = { id: Date.now(), name: store.get('ieltsName', 'Tanpa nama'), start: new Date().toISOString(), track, mode: 'single', mods: [] };
  rec.at = new Date().toISOString(); if (ex && ex.t0) rec.durSec = Math.round((Date.now() - ex.t0) / 1000);
  const i = attempt.mods.findIndex(m => m.kind === rec.kind); if (i >= 0) attempt.mods[i] = rec; else attempt.mods.push(rec);
  HIST.upsert(attempt);
}
const _renderOverall0 = renderOverall;
renderOverall = function () {
  _renderOverall0();
  if (attempt && session) {
    attempt.mods.forEach(m => { if (session.res[m.kind] && m.kind !== 'listening' && m.kind !== 'reading') m.band = session.res[m.kind].band; });
    const o = overallBand(); attempt.overall = o ? { v: o.v, n: o.n } : null; HIST.upsert(attempt);
  }
};

// Kerangka ujian
function exFrame(o) {
  ex = Object.assign({ cur: 1, visited: new Set(), marked: new Set(), nums: [], secOf: () => 0, soft: null, softStart: Date.now(), sec: 0, t0: Date.now() }, o.state || {});
  stopTimer(); document.body.classList.add('exam-mode');
  const nm = attempt ? attempt.name : '';
  const circles = ex.nums.map(n => `<button type="button" class="ex-c" id="exc-${n}" onclick="exGo(${n})">${ex.circleLabel ? ex.circleLabel(n) : n}</button>`).join('');
  const lg = (c, t, am) => `<div><span class="ex-dot ${am ? 'am' : ''}" style="background:${c}"></span>${t}</div>`;
  app.innerHTML = `<div id="exam">
    <aside id="ex-side">
      <div class="ex-side-h"><button type="button" class="ex-ham" onclick="exSide()" title="Tutup/buka daftar soal"><svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z"/></svg></button><span>${esc(o.sideTitle || 'Semua Soal')}</span></div>
      <div id="ex-grid" class="${ex.nums.length <= 6 ? 'few' : ''}">${circles}</div>
      <div class="ex-legend">${lg('#e5e7eb', 'Belum dibuka')}${lg('#ef4444', 'Belum dijawab')}${lg('#22c55e', 'Sudah dijawab')}${lg('#7e1a8c', 'Ditandai untuk ditinjau')}${lg('#7e1a8c', 'Dijawab dan ditandai', true)}</div>
      <div class="ex-prof"><div class="ex-avatar">${esc((nm || '?').charAt(0).toUpperCase())}</div><div><b>${esc(nm)}</b><small>Mulai ${esc(fmtDT(attempt ? attempt.start : new Date().toISOString()))}</small></div></div>
      <button type="button" class="ex-quit" onclick="exitTest()">Keluar tanpa menilai</button>
    </aside>
    <section id="ex-main">
      <div id="ex-top">
        <button type="button" class="ex-pill ex-hamtop" onclick="exSide()" aria-label="Daftar soal"><svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z"/></svg></button>
        ${o.selectHTML || ''}
        <span id="softT" class="ex-pill ex-soft"></span>
        <div class="ex-spacer"></div>
        <button type="button" class="ex-pill" onclick="toggleMusicPanel()">${ic('music_note')}<span>Musik</span></button>
        <span class="ex-pill ex-timer" id="timerpill">${ic('schedule')}<span id="timer">${mmss(o.minutes * 60)}</span></span>
        <button type="button" class="ex-end" onclick="exEnd()">Akhiri tes</button>
      </div>
      <div id="ex-body">${o.bodyHTML}</div>
      <div id="ex-bottom"><span id="ex-hint">${o.hint || ''}</span>${o.noNav ? '' : `<div><button type="button" class="ex-nav" onclick="exStep(-1)">${ic('arrow_back')}<span>Sebelumnya</span></button><button type="button" class="ex-nav" onclick="exStep(1)"><span>Berikutnya</span>${ic('arrow_forward')}</button></div>`}</div>
    </section></div>`;
  window.scrollTo(0, 0);
  ex.onEnd = o.onEnd; ex.minutes = o.minutes;
  exClock(o.minutes * 60, o.onEnd);
}
function exSide() { const s = document.getElementById('ex-side'); if (s) s.classList.toggle('open'); }
function exClock(total, onEnd) {
  stopTimer(); const t0 = Date.now(); ex.t0 = t0; const el = document.getElementById('timer'), pill = document.getElementById('timerpill');
  const draw = () => {
    const left = Math.max(0, total - Math.floor((Date.now() - t0) / 1000)); ex.left = left;
    if (el) el.textContent = mmss(left); if (pill) pill.classList.toggle('warn', left <= 300);
    exSoft(left); return left;
  };
  draw(); timerId = setInterval(() => { if (draw() <= 0) { stopTimer(); alert('Waktu habis.'); onEnd(); } }, 1000);
}
function exSoft(left) {
  const e = document.getElementById('softT'); if (!e || !ex || ex.noSoft) return;
  if (ex.kind === 'listening') { e.textContent = left > 600 ? 'Dengar rekaman · sisa ' + mmss(left - 600) : 'Pindahkan jawaban · ' + mmss(left); return; }
  if (ex.kind === 'speaking') { if (!ex.prep) e.textContent = ex.partLabel || 'Speaking 11 sampai 14 menit'; return; }
  if (ex.soft) { const r = ex.soft[ex.sec] * 60 - Math.floor((Date.now() - ex.softStart) / 1000); e.textContent = (ex.secLabels[ex.sec] || '') + ' · saran ' + mmss(r); }
}
function exShowSec(i) {
  if (!ex || i === ex.sec && ex.shown) return; ex.shown = true;
  if (ex.sec !== i) { ex.sec = i; ex.softStart = Date.now(); }
  document.querySelectorAll('[data-lsec]').forEach(e => { e.style.display = +e.dataset.lsec === i ? '' : 'none'; });
  document.querySelectorAll('[data-rsec]').forEach(e => { e.style.display = +e.dataset.rsec === i ? '' : 'none'; });
  const s = document.getElementById('exSel'); if (s) s.value = i;
}
function exCirc() {
  ex.nums.forEach(n => {
    const b = document.getElementById('exc-' + n); if (!b) return;
    const a = ex.isAns(n), m = ex.marked.has(n), v = ex.visited.has(n);
    b.className = 'ex-c' + (m ? (a ? ' am' : ' mk') : a ? ' an' : v ? ' na' : '') + (n === ex.cur ? ' cur' : '');
  });
}
function exGo(n, noFocus) {
  if (!ex) return; ex.cur = n; ex.visited.add(n); exShowSec(ex.secOf(n));
  document.querySelectorAll('.ex-row').forEach(r => r.classList.toggle('cur', +r.dataset.n === n));
  exCirc(); const row = document.getElementById('exrow-' + n);
  if (row && !noFocus) { row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); const i = row.querySelector('input,textarea'); if (i && document.activeElement !== i) i.focus({ preventScroll: true }); }
  if (ex.kind === 'writing') { const t = document.getElementById('exw' + n); if (t && document.activeElement !== t && !noFocus) t.focus(); }
  const s = document.getElementById('ex-side'); if (s && window.innerWidth <= 900) s.classList.remove('open');
}
function exStep(d) { const i = ex.nums.indexOf(ex.cur) + d; if (i >= 0 && i < ex.nums.length) exGo(ex.nums[i]); }
function exTouch(n) { ex.visited.add(n); exCirc(); }
function exMark(n) { if (ex.marked.has(n)) ex.marked.delete(n); else ex.marked.add(n); const b = document.querySelector(`#exrow-${n} .ex-bm`) || document.getElementById('exbm-' + n); if (b) b.classList.toggle('on', ex.marked.has(n)); exCirc(); }
function exEnd() {
  if (ex.kind === 'speaking') { if (confirm('Akhiri speaking dan lanjut ke penilaian?')) { stopTimer(); ex.onEnd(); } return; }
  const un = ex.nums.filter(n => !ex.isAns(n)).length;
  if (confirm(`Akhiri dan kirim jawaban?\nBelum dijawab: ${un}. Ditandai untuk ditinjau: ${ex.marked.size}.`)) { stopTimer(); ex.onEnd(); }
}
function exitTest() { if (confirm('Keluar dari tes ini? Jawaban yang belum dinilai akan hilang.')) { stopTimer(); session = null; home(); } };
function finishNow() { if (ex) exEnd(); };

// Listening dan Reading
function exStartLR(t, kind) {
  cur = t; const gt = t.band === 'gt'; const L = kind === 'listening';
  const secs = L ? t.sections.map((s, i) => ({ label: s.title.replace(/^C\d+\s*/, ''), q: s.q })) : t.passageQ.map((q, i) => ({ label: (gt ? 'Section ' : 'Passage ') + (i + 1), q }));
  const secOf = n => Math.max(0, secs.findIndex(s => n >= s.q[0] && n <= s.q[1]));
  const selectHTML = `<select id="exSel" class="ex-sel" onchange="exGo(ex.secFirst[+this.value])">${secs.map((s, i) => `<option value="${i}">${esc(s.label)} (soal ${s.q[0]}-${s.q[1]})</option>`).join('')}</select>`;
  const g = n => groupOf(t, n);
  const row = n => { const gg = g(n); const other = gg ? (gg[1] - gg[0] > 1 ? gg[0] + '-' + gg[1] : (gg[0] === n ? gg[1] : gg[0])) : 0;
    return `<div class="ex-row" id="exrow-${n}" data-n="${n}"><span class="ex-n">${n}</span><input type="text" name="a${n}" autocomplete="off" spellcheck="false" placeholder="${gg ? 'urutan bebas dg no ' + other : 'Jawaban'}" onfocus="exGo(${n},true)" oninput="exTouch(${n})"><button type="button" class="ex-bm" title="Tandai untuk ditinjau" onclick="exMark(${n})">${SVG_BM}</button></div>`; };
  const right = secs.map((s, i) => { let h = ''; for (let n = s.q[0]; n <= s.q[1]; n++) h += row(n); return `<div data-rsec="${i}" style="display:none"><div class="ex-q">${esc(s.label)} <span style="font-weight:400;font-size:14px;color:#4b5563">soal ${s.q[0]}-${s.q[1]}</span></div>${h}</div>`; }).join('');
  const left = L
    ? t.sections.map((s, i) => `<div data-lsec="${i}" style="display:none"><h3>${esc(s.title)}</h3><div style="margin-bottom:14px">${audioHTML(t, i)}</div>${imgs(s.pages)}</div>`).join('')
    : `<div>${imgs(t.pages)}</div>`;
  const nums = Array.from({ length: QN(t) }, (_, i) => i + 1);
  exFrame({
    selectHTML, minutes: t.timeMinutes, sideTitle: 'Semua Soal', noNav: false, onEnd: exFinishLR,
    hint: L ? 'Dengarkan setiap rekaman sekali saja. Waktu tes sudah termasuk waktu memindahkan jawaban.' : 'Jawab sesuai batas jumlah kata pada petunjuk. Teks bacaan ada di kiri, jawaban di kanan.',
    bodyHTML: `<div class="ex-left">${left}</div><div class="ex-right">${right}</div>`,
    state: { kind, t, nums, secOf, secs, secLabels: secs.map(s => s.label), secFirst: secs.map(s => s.q[0]), soft: L ? null : secs.map(() => 20), isAns: n => !!userAns(n) }
  });
  exGo(1, true); exSoft(ex.left);
}
function exFinishLR() {
  const t = ex.t, kind = ex.kind; const ans = [null]; for (let n = 1; n <= QN(t); n++) ans.push(userAns(n));
  const table = kind === 'listening' ? BAND_L : (t.band === 'gt' ? BAND_GT : BAND_R);
  const res = exGrade(t, ans); const score = res.slice(1).filter(r => r.ok).length; const band = toBand(score, QN(t), table);
  const label = kind === 'listening' ? 'Listening' : (t.band === 'gt' ? 'Reading General Training' : 'Reading Academic');
  const rec = { kind, id: t.id, title: t.title, label, answers: ans, score, band, total: QN(t), line: score + ' / ' + QN(t) };
  if (session) session.res[kind] = { title: t.title, line: score + ' / ' + QN(t), band };
  recordMod(rec); exReview(rec, { live: true });
}
startListeningPaper = t => exStartLR(t, 'listening');
startReadingPaper = t => exStartLR(t, 'reading');

// Penilaian dan pembahasan
function exGrade(t, ans) {
  const res = new Array(QN(t) + 1).fill(null);
  (t.groups || []).forEach(g => {
    const rem = g[2].slice();
    Array.from({ length: g[1] - g[0] + 1 }, (_, k) => g[0] + k).forEach(n => { const a = (ans[n] || ''); const i = rem.findIndex(alts => matches(alts, a)); res[n] = { a, ok: i >= 0, shown: g[2].map(x => x[0]).join(' dan ') + ' (urutan bebas)', alts: g[2].reduce((x, y) => x.concat(y), []) }; if (i >= 0) rem.splice(i, 1); });
  });
  for (let n = 1; n <= QN(t); n++) { if (res[n]) continue; const alts = t.key[n - 1]; const a = ans[n] || ''; res[n] = { a, ok: matches(alts, a), shown: alts.slice(0, 3).join(' / '), alts }; }
  return res;
}
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function autoNote(r) {
  if (r.ok) return '';
  if (!r.a) return 'Tidak dijawab.';
  const x = nz(r.a); let best = 99; (r.alts || []).forEach(k => { best = Math.min(best, lev(x, nz(k))); });
  if (x.length > 3 && best <= 2) return 'Hampir benar, periksa ejaan atau bentuk kata (jamak, akhiran).';
  if (/^[a-i]$/i.test(r.a.trim()) && /^[a-i]$/i.test((r.alts || [''])[0])) return 'Pilihan huruf berbeda. Baca lagi pilihan dan cari kata kunci yang cocok di teks atau rekaman.';
  return 'Cek bagian teks atau rekaman yang menjawab soal ini; jawaban harus persis seperti yang tertulis.';
}
function exReview(rec, opt) {
  opt = opt || {}; const t = D[rec.kind].find(p => p.id === rec.id);
  if (!t) { show(`<div class="${card}"><p>Paket soal ${esc(rec.id)} tidak ada di data.js saat ini.</p>${icb('back', 'Kembali', 'stats()')}</div>`); return; }
  stopTimer(); const res = exGrade(t, rec.answers); const L = rec.kind === 'listening'; const gt = t.band === 'gt';
  rv = { rec, t, res, imgCache: {} };
  const secs = L ? t.sections.map(s => ({ label: s.title, q: s.q, pages: s.pages })) : t.passageQ.map((q, i) => ({ label: (gt ? 'Section ' : 'Passage ') + (i + 1), q, pages: t.pages }));
  const score = res.slice(1).filter(r => r.ok).length, blank = res.slice(1).filter(r => !r.a).length;
  const breakdown = secs.map(s => `<div class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm"><span class="font-body text-body-md">${esc(s.label)}</span><span class="font-mono text-mono-sm tabular-nums font-semibold text-light-primary">${res.slice(s.q[0], s.q[1] + 1).filter(r => r.ok).length} / ${s.q[1] - s.q[0] + 1}</span></div>`).join('');
  const blocks = secs.map((s, si) => {
    let rows = '';
    for (let n = s.q[0]; n <= s.q[1]; n++) { const r = res[n];
      rows += `<tr class="rv-row bg-light-surface-container-lowest align-top" data-ok="${r.ok ? 1 : 0}" data-blank="${r.a ? 0 : 1}">
        <td class="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">${n}</td>
        <td class="px-gutter-md py-gutter-sm font-body text-body-md">${esc(r.a || '(kosong)')}</td>
        <td class="px-gutter-md py-gutter-sm font-body text-body-md font-semibold">${esc(r.shown)}</td>
        <td class="px-gutter-md py-gutter-sm"><span class="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${r.ok ? 'bg-success-container text-on-success-container' : 'bg-light-error-container text-light-on-error-container'}">${r.ok ? 'Benar' : 'Salah'}</span></td>
        <td class="px-gutter-md py-gutter-sm font-body text-label-sm text-light-on-surface-variant">${esc(autoNote(r))}<div id="rvx-${n}" class="mt-gutter-xs whitespace-pre-wrap text-light-on-surface font-body text-body-md"></div></td>
        <td class="px-gutter-md py-gutter-sm">${icb('info', 'Jelaskan', 'exExplain(' + n + ')')}</td></tr>`; }
    return `<div class="flex flex-col gap-gutter-sm"><div class="flex flex-wrap items-center justify-between gap-gutter-sm"><h3 class="font-headline text-headline-md">${esc(s.label)}</h3>
      <button type="button" onclick="exExplainSec(${si})" class="${btnGhost} !py-gutter-xs !px-gutter-sm">Jelaskan semua yang salah di sini</button></div>
      <details class="border border-light-outline-variant rounded-md p-gutter-sm"><summary class="cursor-pointer font-label text-label-lg">Lihat halaman soal</summary><div class="mt-gutter-sm">${imgs(s.pages)}</div></details>
      <div class="overflow-x-auto border border-light-outline-variant rounded-md"><table class="w-full border-collapse text-left"><thead class="bg-light-surface-container-low border-b border-light-outline-variant"><tr>${['No', 'Jawaban Anda', 'Kunci', 'Status', 'Catatan dan penjelasan', ''].map(h => `<th class="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">${h}</th>`).join('')}</tr></thead><tbody class="divide-y divide-light-outline-variant">${rows}</tbody></table></div>
      <div id="rvs-${si}" class="whitespace-pre-wrap font-body text-body-md"></div></div>`;
  }).join('');
  const who = opt.live ? '' : '';
  const nav = opt.live ? `<div class="flex flex-wrap gap-gutter-sm">${afterButtons()}</div>` : `<div class="flex flex-wrap gap-gutter-sm"><button type="button" onclick="histDetail(${opt.attId})" class="${btnPrimary}">${icon('arrow_back')}<span>Kembali ke detail percobaan</span></button></div>`;
  show(`<div class="${card} flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
      <div><h2 class="font-headline text-headline-lg">${esc(t.title)}: Hasil dan pembahasan</h2>
      <p class="font-body text-body-md text-light-on-surface-variant">Perkiraan band ${esc(rec.label || '')} (tabel konversi perkiraan, bukan resmi).${rec.durSec != null ? ' Waktu pengerjaan ' + dur(rec.durSec) + '.' : ''}</p></div>
      <div class="flex items-center gap-gutter-md">
        <div class="bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm text-center"><span class="block font-label text-label-md text-light-on-surface-variant">Skor</span><span class="font-mono text-mono-lg tabular-nums">${score} / ${res.length - 1}</span></div>
        <div class="bg-light-primary text-light-on-primary rounded-md px-gutter-md py-gutter-sm text-center"><span class="block font-label text-label-md text-light-on-primary-container">Band</span><span class="font-mono text-mono-lg tabular-nums">${rec.band}</span></div></div></div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">${breakdown}</div>
    ${nav}
    <div class="flex flex-wrap items-center gap-gutter-sm"><span class="font-label text-label-md text-light-on-surface-variant">Tampilkan:</span>
      <button type="button" onclick="rvFilter('all')" class="${btnGhost} !py-gutter-xs !px-gutter-sm">Semua (${res.length - 1})</button>
      <button type="button" onclick="rvFilter('wrong')" class="${btnGhost} !py-gutter-xs !px-gutter-sm">Salah (${res.length - 1 - score})</button>
      <button type="button" onclick="rvFilter('blank')" class="${btnGhost} !py-gutter-xs !px-gutter-sm">Kosong (${blank})</button></div>
    <p class="font-body text-body-md text-light-on-surface-variant">Kunci jawaban ditampilkan untuk semua soal. Tombol Jelaskan menampilkan pembahasan tersimpan bila tersedia (tersedia untuk soal yang punya pembahasan di explain.js), tanpa API. Untuk paket lain, Jelaskan meminta Claude menerangkan kenapa jawabannya begitu: dengan API key, hasilnya muncul di sini; tanpa API key, prompt disalin untuk ditempel ke chat Claude.</p>
    ${blocks}${nav}</div>`);
}
function rvFilter(m) { document.querySelectorAll('.rv-row').forEach(r => { r.style.display = m === 'all' || (m === 'wrong' && r.dataset.ok === '0') || (m === 'blank' && r.dataset.blank === '1') ? '' : 'none'; }); }
function exImg64(src) {
  return new Promise(res => { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); const sc = Math.min(1, 1300 / im.width); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.78).split(',')[1]); } catch (_) { res(null); } }; im.onerror = () => res(null); im.src = src; });
}
function exQText(n) { const r = rv.res[n]; return `Soal ${n}: jawaban saya "${r.a || '(kosong)'}", kunci "${r.shown}" (${r.ok ? 'benar' : 'salah'}).`; }
function exExplainPrompt(items, si) {
  const k = rv.rec.kind === 'listening' ? 'Listening' : 'Reading';
  return `Kamu tutor IELTS ${k} yang sabar. Paket: ${rv.t.title}. Untuk setiap soal di bawah, jelaskan dalam bahasa Indonesia yang sederhana (istilah Inggris boleh): (1) jenis soal dan strategi mengerjakannya, (2) bagian ${k === 'Reading' ? 'teks yang menjadi bukti (kutip kalimat singkatnya)' : 'rekaman yang menjadi bukti, serta jebakan yang biasa muncul'}, (3) kenapa kuncinya benar dan kenapa jawaban saya salah atau kurang tepat. Gunakan hanya gambar halaman soal yang saya lampirkan; jika tidak terlihat, katakan terus terang dan jangan menebak.\n\n` + items.map(exQText).join('\n');
}
async function exExplainRun(items, si, outEl) {
  const ST = (window.IELTS_EXPL || {})[rv.rec.id];
  if (ST && items.length && items.every(n => ST[n])) {
    outEl.textContent = items.map(n => (items.length > 1 ? 'Soal ' + n + '\n' : '') + ST[n]).join('\n\n') + (items.length ? '\n\n(Penjelasan tersimpan, tanpa API.)' : '');
    return;
  }
  const prompt = exExplainPrompt(items, si); lastPrompt = prompt;
  const secPages = (rv.rec.kind === 'listening' ? rv.t.sections[si].pages : rv.t.pages) || [];
  if (!apiOn('explain')) {
    const done = () => alert('Prompt penjelasan tersalin. Tempel ke chat Claude dan lampirkan gambar halaman soal (buka "Lihat halaman soal").');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(prompt).then(done, () => alert('Salin manual dari kotak di bawah.')); else alert('Browser ini tidak bisa menyalin otomatis.');
    outEl.textContent = (cfg().key ? 'Mode hemat API: ' : 'Tanpa API key: ') + 'prompt sudah disalin. ' + (items.length ? '' : ''); return;
  }
  outEl.textContent = 'Claude sedang menjelaskan...';
  try {
    const blocks = []; let imgOk = 0;
    for (const p of secPages.slice(0, 10)) { const k = p; if (!(k in rv.imgCache)) rv.imgCache[k] = await exImg64(p); if (rv.imgCache[k]) { blocks.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: rv.imgCache[k] } }); imgOk++; } }
    blocks.push({ type: 'text', text: prompt + (imgOk ? '' : '\n\n(Catatan sistem: gambar halaman tidak bisa dikirim dari browser ini, jadi jawab berdasarkan strategi umum dan kunci saja, dan jelaskan keterbatasannya.)') });
    const r = await askModel('', [{ role: 'user', content: blocks }], 1800);
    outEl.textContent = r + (imgOk ? '' : '\n\n(Gambar soal tidak terkirim karena browser memblokir pembacaan gambar dari file lokal. Untuk pembahasan yang menunjuk teks, salin prompt dan lampirkan gambar secara manual, atau jalankan simulator lewat server lokal.)');
  } catch (e) { outEl.textContent = 'Gagal: ' + e.message; }
}
function exExplain(n) { const s = rv.rec.kind === 'listening' ? rv.t.sections.findIndex(x => n >= x.q[0] && n <= x.q[1]) : 0; exExplainRun([n], s, document.getElementById('rvx-' + n)); }
function exExplainSec(si) {
  const q = rv.rec.kind === 'listening' ? rv.t.sections[si].q : rv.t.passageQ[si]; const items = []; for (let n = q[0]; n <= q[1]; n++) if (!rv.res[n].ok) items.push(n);
  const out = document.getElementById('rvs-' + si); if (!items.length) { out.textContent = 'Semua soal di bagian ini sudah benar.'; return; }
  exExplainRun(items, si, out);
}

// Writing
function exWritingPrompt(t, a, b) {
  const block = (k, text) => `SOAL ${k.label.toUpperCase()}:\n${k.prompt}\n\nJUMLAH KATA: ${wc(text)} (minimal ${k.min})\n\nJAWABAN SAYA:\n${text.trim() || '(tidak dikerjakan)'}`;
  return `Kamu adalah examiner IELTS Writing berpengalaman. Nilai jawaban saya dengan 4 kriteria resmi: Task Achievement (Task 1) atau Task Response (Task 2), Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy. Beri band 0 sampai 9 (boleh .5) per kriteria untuk tiap task, lalu band Writing keseluruhan (Task 2 bobotnya dua kali Task 1). Jelaskan dalam bahasa Indonesia yang sederhana, tunjukkan kesalahan terpenting beserta perbaikannya, dan beri contoh perbaikan untuk beberapa kalimat kunci. Akhiri jawabanmu dengan satu baris persis seperti ini: BAND WRITING: 6.5 (ganti angkanya).\n\n${t.task1.academic ? 'Catatan: grafik, tabel, atau peta untuk Task 1 ada di halaman buku (gambar terlampir bila saya menambahkannya). Nilai Task 1 hanya dari yang tertulis di jawaban saya dan jangan menebak data yang tidak terlihat.\n\n' : ''}${block(t.task1, a)}\n\n==========\n\n${block(t.task2, b)}`;
}
function startWritingPaper(t) {
  cur = t; const tasks = [t.task1, t.task2];
  const selectHTML = `<select id="exSel" class="ex-sel" onchange="exGo(+this.value + 1)">${tasks.map((k, i) => `<option value="${i}">${esc(k.label)}</option>`).join('')}</select>`;
  const left = tasks.map((k, i) => `<div data-lsec="${i}" style="display:none"><h3>${esc(k.label)}</h3><p style="white-space:pre-wrap;line-height:1.65;margin-bottom:16px">${esc(k.prompt)}</p>${i === 0 && t.pages && t.pages.length ? imgs(t.pages) : ''}</div>`).join('');
  const right = tasks.map((k, i) => `<div data-rsec="${i}" style="display:none"><div class="ex-q">${esc(k.label)} <span style="font-weight:400;font-size:14px;color:#4b5563">sekitar ${k.minutes} menit, minimal ${k.min} kata</span></div>
    <div class="ex-row" id="exrow-${i + 1}" data-n="${i + 1}" style="display:none"></div>
    <textarea id="exw${i + 1}" rows="${i ? 18 : 14}" placeholder="Tulis jawaban ${esc(k.label)} di sini" spellcheck="true" onfocus="exGo(${i + 1},true)" oninput="exWC(${i + 1})"></textarea>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><button type="button" id="exbm-${i + 1}" class="ex-bm" title="Tandai untuk ditinjau" onclick="exMark(${i + 1})">${SVG_BM}</button><span id="exwc${i + 1}" style="font-variant-numeric:tabular-nums;color:#4b5563">0 kata</span></div></div>`).join('');
  exFrame({
    selectHTML, minutes: t.timeMinutes, sideTitle: 'Task', onEnd: exFinishW, hint: 'Task 1 sekitar sepertiga waktu, Task 2 sisanya (bobot Task 2 dua kali lipat).',
    bodyHTML: `<div class="ex-left">${left}</div><div class="ex-right">${right}</div>`,
    state: { kind: 'writing', t, nums: [1, 2], secOf: n => n - 1, circleLabel: n => 'Task ' + n, secLabels: ['Task 1', 'Task 2'], soft: [tasks[0].minutes, tasks[1].minutes], isAns: n => wc((document.getElementById('exw' + n) || { value: '' }).value) > 0 }
  });
  exGo(1, true);
};
function exWC(n) { const v = document.getElementById('exw' + n).value; document.getElementById('exwc' + n).textContent = wc(v) + ' kata'; exTouch(n); }
function exFinishW() {
  const t = ex.t, a = document.getElementById('exw1').value, b = document.getElementById('exw2').value; stopTimer();
  const p = exWritingPrompt(t, a, b); const line = wc(a) + ' kata (Task 1), ' + wc(b) + ' kata (Task 2)';
  if (session) session.res.writing = { title: t.title, line, band: null, prompt: p };
  recordMod({ kind: 'writing', id: t.id, title: t.title, label: 'Writing', t1: a, t2: b, wc1: wc(a), wc2: wc(b), prompt: p, band: null, line });
  const links = (t.pages || []).map(x => `<a class="text-light-primary underline" href="${esc(x)}" download>${esc(x.split('/').pop())}</a>`).join(', ');
  show(`<div class="${card} flex flex-col gap-gutter-md"><h2 class="font-headline text-headline-lg">Writing selesai</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
      <div class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md"><span class="block font-label text-label-md text-light-on-surface-variant">Task 1</span><span class="font-mono text-mono-lg tabular-nums">${wc(a)} kata</span><span class="font-body text-body-md text-light-on-surface-variant"> (minimal ${t.task1.min})</span></div>
      <div class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md"><span class="block font-label text-label-md text-light-on-surface-variant">Task 2</span><span class="font-mono text-mono-lg tabular-nums">${wc(b)} kata</span><span class="font-body text-body-md text-light-on-surface-variant"> (minimal ${t.task2.min})</span></div>
    </div><div class="flex flex-wrap gap-gutter-sm">${afterButtons()}</div>
    <p class="font-body text-body-md text-light-on-surface-variant">Jawaban tersimpan di riwayat. Setelah Claude menilai, isi band-nya di menu Statistik (Detail percobaan) agar masuk grafik.</p></div>
    ${evalBlock(p, t.task1.academic && links ? `<p class="font-body text-body-md text-light-on-surface-variant">Untuk Task 1 bergrafik, lampirkan gambar soalnya ke chat Claude: ${links}</p>` : '')}`);
};

// Speaking
function shell(title, minutes, body, onFinish, finishLabel) {
  curFinish = onFinish; const st = (cur && cur.id) || '';
  const body2 = `<div class="ex-chat" style="flex:1">${body.replace('max-w-4xl mx-auto', 'w-full')}</div>`;
  exFrame({
    selectHTML: `<span class="ex-tag">${esc(title)}</span>`, minutes: 14, sideTitle: 'Bagian', onEnd: finishSpeaking, noNav: true, hint: 'Speaking sekitar 11 sampai 14 menit. Part 2: 1 menit persiapan lalu bicara 1 sampai 2 menit.',
    bodyHTML: body2, state: { kind: 'speaking', nums: [1, 2, 3], secOf: () => 0, circleLabel: n => 'Part ' + n, isAns: n => ex.partSeen && ex.partSeen >= n, partSeen: 0, partLabel: 'Part 1' }
  });
  ex.visited.add(1);
};
exPart = function (p) { if (!ex || ex.kind !== 'speaking') return; ex.cur = p; ex.partSeen = Math.max(ex.partSeen || 0, p - 1); ex.visited.add(p); ex.partLabel = 'Part ' + p; ex.prep = false; exCirc(); const e = document.getElementById('softT'); if (e) e.textContent = ex.partLabel; };
function nextStep() {
  sp.step++;
  if (sp.step >= sp.steps.length) { sp.done = true; addMsg('examiner', 'Thank you. That is the end of the speaking test.'); setTimeout(finishSpeaking, 800); return; }
  const s = sp.steps[sp.step]; addMsg('examiner', s.text); exPart(s.part);
  if (s.cue) {
    let sec = 60; clearInterval(prepId); const el = document.getElementById('softT'); ex.prep = true; if (el) el.textContent = 'Persiapan Part 2 · 60 dtk';
    prepId = setInterval(() => { sec--; const e = document.getElementById('softT'); if (e) e.textContent = 'Persiapan Part 2 · ' + sec + ' dtk'; if (sec <= 0) { clearInterval(prepId); prepId = null; if (ex) ex.prep = false; if (e) e.textContent = 'Part 2 · bicara 1 sampai 2 menit'; addMsg('examiner', 'Your preparation time is over. Please begin.'); } }, 1000);
  }
};
const _finishSpeaking0 = finishSpeaking;
finishSpeaking = function () {
  if (!document.getElementById('chat')) return; const dsec = ex && ex.t0 ? Math.round((Date.now() - ex.t0) / 1000) : null;
  const log = sp.log.slice(); const turns = log.filter(m => m.who === 'you').length; const t = cur;
  _finishSpeaking0();
  const transcript = log.map(m => (m.who === 'examiner' ? 'EXAMINER: ' : 'CANDIDATE: ') + m.text).join('\n\n');
  ex = { t0: Date.now() - (dsec || 0) * 1000 };
  recordMod({ kind: 'speaking', id: t.id, title: t.title, label: 'Speaking', turns, transcript, prompt: lastPrompt, band: null, line: turns + ' giliran bicara' }); ex = null;
};

// Statistik
const _setNav0 = setNav;
function stats(selName) {
  stopTimer(); session = null; setNav('stats');
  const all = HIST.get().sort((a, b) => a.id - b.id); const names = [...new Set(all.map(a => a.name))];
  const nm = selName === undefined ? (stats._n || '') : selName; stats._n = nm; const list = nm ? all.filter(a => a.name === nm) : all;
  const modBand = (a, k) => { const m = a.mods.find(x => x.kind === k); return m && m.band != null ? +m.band : null; };
  const avg = arr => { const v = arr.filter(x => x != null); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : null; };
  const fm = v => v == null ? '-' : v.toFixed(1);
  const ser = [['listening', 'Listening'], ['reading', 'Reading'], ['writing', 'Writing'], ['speaking', 'Speaking'], ['overall', 'Overall']];
  const val = (a, k) => k === 'overall' ? (a.overall && a.overall.n >= 2 ? a.overall.v : null) : modBand(a, k);
  const kpi = ser.map(([k, l]) => { const vs = list.map(a => val(a, k)).filter(v => v != null); return `<div class="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md"><span class="block font-label text-label-md text-light-on-surface-variant">${l}</span><span class="font-mono text-mono-lg tabular-nums" style="color:${KCOL[k]}">${fm(avg(vs))}</span><span class="block font-body text-label-sm text-light-on-surface-variant">rata-rata · terbaik ${vs.length ? Math.max(...vs).toFixed(1) : '-'} · ${vs.length}x</span></div>`; }).join('');
  /* grafik */
  const W = 760, Hh = 280, pl = 36, pr = 16, pt = 14, pb = 34; const n = list.length;
  const X = i => n <= 1 ? pl + (W - pl - pr) / 2 : pl + i * (W - pl - pr) / (n - 1), Y = v => pt + (9 - v) * (Hh - pt - pb) / 9;
  let g = ''; for (let b = 0; b <= 9; b++) g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(b)}" y2="${Y(b)}" stroke="#e5e7eb"/><text x="${pl - 8}" y="${Y(b) + 4}" font-size="11" text-anchor="end" fill="#4b5563">${b}</text>`;
  list.forEach((a, i) => { if (n <= 12 || i % Math.ceil(n / 12) === 0) g += `<text x="${X(i)}" y="${Hh - 12}" font-size="10" text-anchor="middle" fill="#4b5563">${new Date(a.start).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</text>`; });
  ser.forEach(([k]) => { const pts = list.map((a, i) => [X(i), val(a, k)]).filter(p => p[1] != null); if (!pts.length) return;
    g += `<polyline fill="none" stroke="${KCOL[k]}" stroke-width="${k === 'overall' ? 3 : 2}" ${k === 'overall' ? '' : ''} points="${pts.map(p => p[0] + ',' + Y(p[1])).join(' ')}"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${Y(p[1])}" r="3.5" fill="${KCOL[k]}"><title>${k}: ${p[1]}</title></circle>`).join(''); });
  const legend = ser.map(([k, l]) => `<span class="inline-flex items-center gap-gutter-xs font-body text-label-sm"><span style="display:inline-block;width:14px;height:4px;background:${KCOL[k]};border-radius:2px"></span>${l}</span>`).join('');
  const rows = list.slice().reverse().map(a => {
    const cell = k => { const m = a.mods.find(x => x.kind === k); if (!m) return '<span class="text-light-on-surface-variant">-</span>'; return `<span class="font-mono text-mono-sm tabular-nums">${esc(m.line || '')}</span>${m.band != null ? ` <b class="text-light-primary">(${(+m.band).toFixed(1)})</b>` : ''}`; };
    const modeTxt = { full: 'Tes penuh', partial: 'Sebagian modul', single: 'Satu modul' }[a.mode] || a.mode;
    return `<tr class="bg-light-surface-container-lowest align-top"><td class="px-gutter-md py-gutter-sm font-body text-body-md whitespace-nowrap">${esc(fmtDT(a.start))}</td><td class="px-gutter-md py-gutter-sm font-body text-body-md">${esc(a.name)}<div class="text-label-sm text-light-on-surface-variant">${modeTxt} · ${a.track === 'gt' ? 'GT' : 'Academic'}</div></td>
      <td class="px-gutter-md py-gutter-sm">${cell('listening')}</td><td class="px-gutter-md py-gutter-sm">${cell('reading')}</td><td class="px-gutter-md py-gutter-sm">${cell('writing')}</td><td class="px-gutter-md py-gutter-sm">${cell('speaking')}</td>
      <td class="px-gutter-md py-gutter-sm font-mono text-mono-lg tabular-nums text-light-primary">${a.overall ? a.overall.v.toFixed(1) : '-'}</td>
      <td class="px-gutter-md py-gutter-sm whitespace-nowrap">${icb('eye', 'Detail', 'histDetail(' + a.id + ')')} ${icb('trash', 'Hapus', 'histDel(' + a.id + ')')}</td></tr>`; }).join('');
  show(`<div class="flex flex-col gap-gutter-lg">
    <div class="${card} flex flex-col gap-gutter-md"><div class="flex flex-wrap items-center justify-between gap-gutter-md"><div><h2 class="font-headline text-headline-lg">Statistik dan riwayat</h2><p class="font-body text-body-md text-light-on-surface-variant">${list.length} percobaan${nm ? ' atas nama ' + esc(nm) : ''}. Band Writing dan Speaking ikut tampil setelah Anda mengisinya di Detail.</p></div>
      <div class="flex flex-wrap items-center gap-gutter-sm"><select onchange="stats(this.value)" class="rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md"><option value="">Semua nama</option>${names.map(x => `<option ${x === nm ? 'selected' : ''} value="${esc(x)}">${esc(x)}</option>`).join('')}</select>
      ${icb('download', 'Ekspor', 'histExport()')}<label class="ic-btn ic-btn-box cursor-pointer" data-tip="Impor" aria-label="Impor">${ICB_SVG('upload')}<input type="file" accept=".json" class="hidden" onchange="histImport(this)"></label></div></div>
      ${list.length ? `<div class="grid grid-cols-2 lg:grid-cols-5 gap-gutter-sm">${kpi}</div>
      <div class="overflow-x-auto"><svg viewBox="0 0 ${W} ${Hh}" class="w-full" style="min-width:560px;max-height:300px">${g}</svg></div><div class="flex flex-wrap gap-gutter-md">${legend}</div>` : '<p class="font-body text-body-lg text-light-on-surface-variant">Belum ada riwayat. Kerjakan satu tes dulu, hasilnya akan tersimpan otomatis di sini.</p>'}</div>
    ${list.length ? `<div class="overflow-x-auto border border-light-outline-variant rounded-md"><table class="w-full border-collapse text-left"><thead class="bg-light-surface-container-low border-b border-light-outline-variant"><tr>${['Mulai', 'Nama', 'Listening', 'Reading', 'Writing', 'Speaking', 'Overall', ''].map(h => `<th class="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">${h}</th>`).join('')}</tr></thead><tbody class="divide-y divide-light-outline-variant">${rows}</tbody></table></div>` : ''}</div>`);
}
function histDel(id) { if (confirm('Hapus percobaan ini dari riwayat?')) { HIST.del(id); stats(); } }
function histExport() { const b = new Blob([JSON.stringify(HIST.get(), null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'riwayat ielts prash.json'; document.body.appendChild(a); a.click(); a.remove(); }
function histImport(inp) {
  const f = inp.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const arr = JSON.parse(r.result); if (!Array.isArray(arr)) throw 0; const cur = HIST.get(); arr.forEach(x => { if (x && x.id && !cur.some(y => y.id === x.id)) cur.push(x); }); HIST.set(cur); stats(); } catch (_) { alert('File riwayat tidak valid.'); } };
  r.readAsText(f);
}
function histFind(id) { return HIST.get().find(a => a.id === id); }
function histBand(id, i, v) {
  const a = histFind(id); if (!a) return; const x = parseFloat(String(v).replace(',', '.')); a.mods[i].band = (!isNaN(x) && x >= 0 && x <= 9) ? Math.round(x * 2) / 2 : null;
  const b = a.mods.map(m => m.band).filter(z => z != null); a.overall = b.length ? { v: ieltsRound(b.reduce((p, q) => p + q, 0) / b.length), n: b.length } : null; HIST.upsert(a);
  const el = document.getElementById('hov'); if (el) el.textContent = a.overall ? a.overall.v.toFixed(1) + (a.overall.n < 4 ? ' (dari ' + a.overall.n + ' subtes)' : '') : '-';
  histNarr(a);
}
function histNarr(a) {
  const nr = document.getElementById('hnarr'); if (!nr || !window.scholarNarrative) return;
  window._narrRefresh = () => { const b = {}; a.mods.forEach(m => { if (m.band != null) b[m.kind] = m.band; }); nr.innerHTML = window.scholarNarrative(b, window.LANG || 'id'); nr.hidden = !nr.innerHTML; };
  window._narrRefresh();
}
function histDetail(id) {
  stopTimer(); setNav('stats'); const a = histFind(id); if (!a) { stats(); return; }
  const mods = a.mods.map((m, i) => {
    const lr = m.kind === 'listening' || m.kind === 'reading';
    let body = '';
    if (lr) body = `<button type="button" onclick="histReview(${id},${i})" class="${btnPrimary} self-start">Lihat kunci jawaban dan pembahasan</button>`;
    if (m.kind === 'writing') body = `<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm"><div><b class="font-label text-label-md">Task 1 (${m.wc1} kata)</b><pre class="whitespace-pre-wrap font-body text-body-md bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-sm max-h-72 overflow-y-auto">${esc(m.t1 || '(kosong)')}</pre></div><div><b class="font-label text-label-md">Task 2 (${m.wc2} kata)</b><pre class="whitespace-pre-wrap font-body text-body-md bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-sm max-h-72 overflow-y-auto">${esc(m.t2 || '(kosong)')}</pre></div></div>`;
    if (m.kind === 'speaking') body = `<details><summary class="cursor-pointer font-label text-label-lg">Lihat transkrip</summary><pre class="whitespace-pre-wrap font-body text-body-md bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-sm max-h-96 overflow-y-auto mt-gutter-sm">${esc(m.transcript || '')}</pre></details>`;
    const manual = !lr ? `<div class="flex flex-wrap items-center gap-gutter-sm">${icb('copy', 'Salin prompt penilaian', 'histCopy(' + id + ',' + i + ')')}<label class="inline-flex items-center gap-gutter-xs font-body text-label-sm">Band dari Claude <input type="number" min="0" max="9" step="0.5" value="${m.band != null ? m.band : ''}" oninput="histBand(${id},${i},this.value)" class="w-20 rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-gutter-xs"></label></div>` : '';
    return `<div class="${card} flex flex-col gap-gutter-sm"><div class="flex flex-wrap items-baseline justify-between gap-gutter-sm"><h3 class="font-headline text-headline-md">${esc(m.label || m.kind)}: ${esc(m.title)}</h3><span class="font-mono text-mono-sm tabular-nums">${esc(m.line || '')}${m.band != null ? ' · band ' + (+m.band).toFixed(1) : ''}${m.durSec != null ? ' · ' + dur(m.durSec) : ''}</span></div>${body}${manual}</div>`;
  }).join('');
  show(`<div class="flex flex-col gap-gutter-lg"><div class="${card} flex flex-wrap items-center justify-between gap-gutter-md"><div><h2 class="font-headline text-headline-lg">${esc(a.name)}</h2><p class="font-body text-body-md text-light-on-surface-variant">Mulai ${esc(fmtDT(a.start))} · ${a.track === 'gt' ? 'General Training' : 'Academic'}</p></div>
    <div class="bg-light-primary text-light-on-primary rounded-md px-gutter-lg py-gutter-sm"><span class="block font-label text-label-md text-light-on-primary-container">Overall</span><span id="hov" class="font-mono text-mono-lg tabular-nums">${a.overall ? a.overall.v.toFixed(1) + (a.overall.n < 4 ? ' (dari ' + a.overall.n + ' subtes)' : '') : '-'}</span></div></div>
    <div id="hnarr" data-notr hidden class="flex flex-col gap-gutter-sm bg-light-surface-container-low border-l-4 border-light-primary rounded-sm p-gutter-md"></div>
    ${mods}<div><button type="button" onclick="stats()" class="${btnGhost}">${icon('arrow_back')}<span>Kembali ke statistik</span></button></div></div>`);
  histNarr(a);
}
function histReview(id, i) { const a = histFind(id); exReview(a.mods[i], { attId: id }); }
function histCopy(id, i) { const a = histFind(id); const p = a.mods[i].prompt || ''; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(p).then(() => alert('Prompt tersalin. Tempel ke chat Claude.'), () => alert('Tidak bisa menyalin.')); }

// Musik: daftar Spotify sendiri
const SP_PRESETS = [
  ['Fokus dan belajar', [['Peaceful Piano', 'playlist/37i9dQZF1DX4sWSpwq3LiO'], ['Classical Concentration', 'playlist/37i9dQZF1DX8NTLI2TtZa6'], ['Deep Focus', 'playlist/37i9dQZF1DWZeKCadgRdKQ'], ['Brain Food', 'playlist/37i9dQZF1DWXLeA8Omikj7'], ['Lofi Beats', 'playlist/37i9dQZF1DWWQRwui0ExPn'], ['Classical Essentials', 'playlist/37i9dQZF1DWWEJlAGA9gs0']]],
  ['Santai dan alam', [['Jazz Vibes', 'playlist/37i9dQZF1DX0SM0LYsmbMT'], ['Nature Sounds', 'playlist/37i9dQZF1DX4PP3DA4J0N8'], ['White Noise', 'playlist/37i9dQZF1DWUZ5bk6qqDSy']]]
];
const spMine = () => { try { return JSON.parse(store.get('ieltsSpList', '[]')); } catch (_) { return []; } };
function spRender() {
  const s = document.getElementById('sp-preset'); if (!s) return;
  s.innerHTML = '<option value="">Pilih playlist cepat</option>' + SP_PRESETS.map(([g, a]) => `<optgroup label="${g}">${a.map(([n, v]) => `<option value="${v}">${n}</option>`).join('')}</optgroup>`).join('') +
    (spMine().length ? `<optgroup label="Daftar saya">${spMine().map((m, i) => `<option value="mine:${i}">${esc(m.name)}</option>`).join('')}</optgroup>` : '');
}
function spPreset(v) { if (!v) return; if (v.startsWith('mine:')) { const m = spMine()[+v.slice(5)]; if (m) spLoad(m.v); } else spLoad(v); };
function spSave() {
  const raw = document.getElementById('sp-url').value.trim(), name = document.getElementById('sp-name').value.trim();
  if (!spEmbed(raw)) { alert('Tempel dulu link Spotify yang valid (playlist, album, lagu, atau podcast).'); return; }
  const l = spMine(); l.push({ name: name || raw.replace(/^https?:\/\/open\.spotify\.com\//, '').slice(0, 30), v: raw }); store.set('ieltsSpList', JSON.stringify(l)); document.getElementById('sp-name').value = ''; spRender(); alert('Tersimpan di Daftar saya.');
}
function spDelete() {
  const s = document.getElementById('sp-preset'); if (!s.value.startsWith('mine:')) { alert('Pilih dulu item dari "Daftar saya" yang mau dihapus.'); return; }
  const l = spMine(); l.splice(+s.value.slice(5), 1); store.set('ieltsSpList', JSON.stringify(l)); spRender();
}
(function () {
  const url = document.getElementById('sp-url'); if (!url) return; const row = url.parentElement;
  const extra = document.createElement('div'); extra.className = 'flex gap-gutter-xs';
  extra.innerHTML = `<input id="sp-name" type="text" placeholder="Nama (opsional)" class="flex-1 min-w-0 rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md"><button type="button" onclick="spSave()" class="ic-btn ic-btn-box " data-tip="Simpan" aria-label="Simpan"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3"/><path d="M8 21v-7h8v7"/></svg></button><button type="button" onclick="spDelete()" class="ic-btn ic-btn-box " data-tip="Hapus" aria-label="Hapus"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>`;
  row.after(extra); spRender();
})();
