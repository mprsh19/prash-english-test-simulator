/* Simpan otomatis progres tes, lanjutkan tes terakhir, peringatan sebelum menutup halaman.
   Dimuat setelah exam.js. Berlaku untuk Listening, Reading, Writing, dan Speaking. */
(function () {
  const KEY = 'ieltsProgress', SAVE_KINDS = ['listening', 'reading', 'writing'];
  const spActive = () => typeof ex !== 'undefined' && ex && ex.kind === 'speaking' && typeof sp !== 'undefined' && sp && !sp.done && typeof cur !== 'undefined' && cur && document.getElementById('chat');
  const T = (id, en) => (window.LANG === 'en' ? en : id);
  let off = false;            // true setelah tes selesai atau ditutup, agar tidak tersimpan lagi
  let lastSave = 0;

  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && s.v === 1 ? s : null; } catch (e) { return null; } };
  const clear = () => { off = true; try { localStorage.removeItem(KEY); } catch (e) { } };
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  function active() { return typeof ex !== 'undefined' && ex && ex.t && SAVE_KINDS.includes(ex.kind) && document.getElementById('exam'); }

  function saveSp() {
    if (off || !spActive() || !sp.log.some(m => m.who === 'you')) return;
    const list = (window.IELTS_DATA || {}).speaking || []; const idx = list.indexOf(cur); if (idx < 0) return;
    const old = load(); const sess = session || (old && old.id === cur.id && old.kind === 'speaking' ? old.session : null);
    const m = document.getElementById('msg');
    const s = {
      v: 1, kind: 'speaking', idx, id: cur.id, title: cur.title, track, ts: Date.now(),
      left: Math.max(0, ex.left || 0), minutes: ex.minutes || 14, cur: ex.cur || 1,
      answers: {}, w: {}, marked: [],
      sp: { log: sp.log, step: sp.step, steps: sp.steps, api: sp.api, history: sp.history, voice: !!spVoice, draft: m ? m.value : '', partSeen: ex.partSeen || 0 },
      session: sess ? { queue: sess.queue, i: sess.i, res: sess.res, picked: sess.picked } : null,
      attempt: attempt || null
    };
    try { localStorage.setItem(KEY, JSON.stringify(s)); lastSave = Date.now(); } catch (e) { }
  }

  function save() {
    if (off) return;
    if (spActive()) { saveSp(); return; }
    if (!active()) return;
    const answers = {}; let n = 0;
    document.querySelectorAll('#exam input[name^=a]').forEach(i => { if (i.value) { answers[i.name] = i.value; n++; } });
    const w = {};
    [1, 2].forEach(k => { const e = document.getElementById('exw' + k); if (e && e.value) { w[k] = e.value; n++; } });
    if (!n) return;
    const kind = ex.kind, list = (window.IELTS_DATA || {})[kind] || [];
    const idx = list.indexOf(ex.t); if (idx < 0) return;
    const old = load(); const sess = session || (old && old.id === ex.t.id && old.kind === kind ? old.session : null);
    const s = {
      v: 1, kind, idx, id: ex.t.id, title: ex.t.title, track, ts: Date.now(),
      left: Math.max(0, ex.left || 0), minutes: ex.minutes, cur: ex.cur, marked: [...ex.marked],
      answers, w,
      session: sess ? { queue: sess.queue, i: sess.i, res: sess.res, picked: sess.picked } : null,
      attempt: attempt || null
    };
    try { localStorage.setItem(KEY, JSON.stringify(s)); lastSave = Date.now(); } catch (e) { }
  }

  // hook: mulai tes baru membuka kembali penyimpanan
  const _frame = exFrame;
  exFrame = function (o) { off = false; return _frame(o); };

  // hook: selesai atau keluar menghapus progres
  const _fLR = exFinishLR; exFinishLR = function () { clear(); return _fLR.apply(this, arguments); };
  const _fW = exFinishW; exFinishW = function () { clear(); return _fW.apply(this, arguments); };
  const _fS = finishSpeaking; finishSpeaking = function () { clear(); return _fS.apply(this, arguments); };
  exitTest = function () {
    if (confirm(T('Keluar dari tes ini? Jawaban yang belum dinilai akan hilang.', 'Leave this test? Answers that have not been graded will be lost.'))) { clear(); stopTimer(); session = null; home(); }
  };

  // hook: pindah halaman memicu simpan terakhir sebelum tes ditutup
  const _show = show;
  show = function (html) { save(); return _show(html); };

  // simpan berkala dan saat mengetik
  setInterval(save, 3000);
  let deb = null;
  document.addEventListener('input', () => { clearTimeout(deb); deb = setTimeout(save, 600); }, true);

  // peringatan sebelum menutup atau memuat ulang
  window.addEventListener('beforeunload', e => {
    if (typeof ex !== 'undefined' && ex && document.getElementById('exam')) { save(); e.preventDefault(); e.returnValue = ''; return ''; }
  });

  // lanjutkan tes terakhir
  function resume() {
    const s = load(); if (!s) return;
    const t = ((window.IELTS_DATA || {})[s.kind] || [])[s.idx];
    if (!t || t.id !== s.id) { alert(T('Paket soal ini sudah berubah, tes tidak bisa dilanjutkan.', 'This test paper has changed, so it cannot be resumed.')); clear(); home(); return; }
    track = s.track || track; session = s.session || null; attempt = s.attempt || null; off = false;
    if (s.kind === 'speaking') { resumeSp(s, t); return; }
    startItem(s.kind, s.idx);
    if (!active()) return;
    if (s.left > 0) { exClock(s.left, ex.onEnd); ex.t0 = Date.now() - ((s.minutes || 0) * 60 - s.left) * 1000; }
    Object.keys(s.answers || {}).forEach(k => { const i = document.querySelector(`#exam input[name=${k}]`); if (i) { i.value = s.answers[k]; ex.visited.add(+k.slice(1)); } });
    Object.keys(s.w || {}).forEach(k => { const e = document.getElementById('exw' + k); if (e) { e.value = s.w[k]; exWC(+k); } });
    (s.marked || []).forEach(n => { ex.marked.add(n); const b = document.querySelector(`#exrow-${n} .ex-bm`) || document.getElementById('exbm-' + n); if (b) b.classList.add('on'); });
    exGo(s.cur || 1, true);
  }
  function resumeSp(s, t) {
    const d = s.sp; if (!d) { clear(); home(); return; }
    curKind = 'speaking'; cur = t; spVoice = !!d.voice;
    const _ns = nextStep, _at = apiTurn;
    nextStep = function () { }; apiTurn = async function () { };       // cegah pertanyaan pembuka dan panggilan API saat memulihkan
    try { startSpeaking(!!d.api); } finally { nextStep = _ns; apiTurn = _at; }
    sp.steps = d.steps; sp.step = d.step; sp.history = d.history || []; sp.done = false; sp.log = [];
    (d.log || []).forEach(m => addMsg(m.who, m.text));
    ex.partSeen = d.partSeen || 0; ex.visited.add(1);
    const st = sp.steps[sp.step]; if (st && st.part) exPart(st.part);
    if (s.left > 0) { exClock(s.left, ex.onEnd); ex.t0 = Date.now() - ((s.minutes || 14) * 60 - s.left) * 1000; }
    const m = document.getElementById('msg'); if (m && d.draft) m.value = d.draft;
    if (st && st.cue) addMsg('examiner', T('(Waktu persiapan sudah lewat saat dilanjutkan. Silakan mulai bicara.)', '(Preparation time passed while paused. Please begin.)'));
  }
  function discard() { if (confirm(T('Hapus progres tes yang tersimpan?', 'Delete the saved test progress?'))) { clear(); off = false; home(); } }
  window.resumeTest = resume; window.discardProgress = discard;

  // kartu di beranda simulator
  function banner() {
    const s = load(); if (!s || document.getElementById('resume-card') || !document.getElementById('app')) return;
    const names = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
    const d = new Date(s.ts); const when = d.toLocaleString(window.LANG === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const n = s.kind === 'speaking' ? ((s.sp && s.sp.log) || []).filter(m => m.who === 'you').length : Object.keys(s.answers || {}).length + Object.keys(s.w || {}).length;
    const info = T(`${names[s.kind]}: ${s.title}. Sisa waktu ${mmss(s.left)}, ${n} ${s.kind === 'speaking' ? 'giliran bicara' : 'jawaban terisi'}, disimpan ${when}.`, `${names[s.kind]}: ${s.title}. ${mmss(s.left)} left, ${n} ${s.kind === 'speaking' ? 'speaking turns' : 'answers filled'}, saved ${when}.`);
    const html = `<section id="resume-card" class="mb-gutter-lg bg-light-surface-container-lowest border border-light-primary rounded-lg p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md" role="region" aria-label="${T('Tes yang belum selesai', 'Unfinished test')}">
      <div class="flex flex-col gap-gutter-xs"><h3 class="font-headline text-headline-md">${T('Tes yang belum selesai', 'Unfinished test')}</h3><p class="font-body text-body-md text-light-on-surface-variant">${info.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p></div>
      <div class="flex flex-wrap gap-gutter-sm shrink-0"><button type="button" onclick="resumeTest()" class="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">${T('Lanjutkan tes terakhir', 'Resume last test')}</button>
      ${icb('trash', 'Hapus progres', 'discardProgress()')}</div></section>`;
    document.getElementById('app').insertAdjacentHTML('afterbegin', html);
  }
  const _home = home;
  home = function () { save(); const r = _home.apply(this, arguments); banner(); return r; };
  // beranda pertama kali tampil sebelum file ini dimuat: pasang kartu setelah halaman siap
  // beranda pertama tampil sebelum file ini dimuat: gambar ulang sekali supaya kartu muncul
  setTimeout(() => { if (load() && !document.getElementById('exam') && !document.getElementById('resume-card')) home(); }, 0);
})();
