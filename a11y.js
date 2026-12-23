/* Aksesibilitas: label untuk pembaca layar dan penanda tombol aktif.
   Berjalan otomatis setiap tampilan berubah. Dimuat setelah exam.js dan resume.js. */
(function () {
  const T = (id, en) => (window.LANG === 'en' ? en : id);
  const set = (el, k, v) => { if (el && el.getAttribute(k) !== v) el.setAttribute(k, v); };

  function patch() {
    // ikon hanya hiasan
    document.querySelectorAll('.icon:not([aria-hidden])').forEach(e => e.setAttribute('aria-hidden', 'true'));
    // menu utama: halaman yang aktif
    document.querySelectorAll('header nav button').forEach(b => {
      const on = /border-light-primary/.test(b.className) && !/border-transparent/.test(b.className);
      if (on) set(b, 'aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    set(document.getElementById('app'), 'aria-label', T('Isi halaman', 'Page content'));
    // kolom pengaturan
    const lab = { m: ['Nama model Claude', 'Claude model name'], ml: ['Nama model hemat', 'Economy model name'], ab: ['Alamat folder audio', 'Audio folder address'] };
    Object.keys(lab).forEach(id => { const e = document.getElementById(id); if (e && e.tagName === 'INPUT') set(e, 'aria-label', T(lab[id][0], lab[id][1])); });
    // pilihan di luar layar ujian
    document.querySelectorAll('select').forEach(e => {
      if (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.closest('label')) return;
      const oc = e.getAttribute('onchange') || '';
      if (/setAudio/.test(oc)) set(e, 'aria-label', T('Pilih file audio untuk bagian ini', 'Choose the audio file for this section'));
      else if (/stats\(/.test(oc)) set(e, 'aria-label', T('Pilih tes', 'Choose a test'));
    });
    document.querySelectorAll('audio:not([aria-label])').forEach(e => set(e, 'aria-label', T('Pemutar rekaman', 'Recording player')));
    document.querySelectorAll('img:not([alt])').forEach(e => set(e, 'alt', ''));
    // layar ujian
    const ex = document.getElementById('exam');
    if (ex) {
      set(document.getElementById('ex-side'), 'role', 'navigation');
      set(document.getElementById('ex-side'), 'aria-label', T('Daftar soal', 'Question list'));
      const tp = document.getElementById('timerpill'); if (tp) { set(tp, 'role', 'timer'); set(tp, 'aria-label', T('Sisa waktu', 'Time left')); set(tp, 'aria-live', 'off'); }
      const sel = document.getElementById('exSel'); if (sel) set(sel, 'aria-label', T('Pilih bagian soal', 'Choose a section'));
      const st = document.getElementById('softT'); if (st) set(st, 'role', 'status');
      document.querySelectorAll('#ex-grid .ex-c').forEach(b => {
        const c = b.className, n = b.textContent.trim();
        const state = /\bam\b/.test(c) ? T('dijawab dan ditandai', 'answered and flagged') : /\bmk\b/.test(c) ? T('ditandai', 'flagged') : /\ban\b/.test(c) ? T('sudah dijawab', 'answered') : /\bna\b/.test(c) ? T('belum dijawab', 'not answered') : T('belum dibuka', 'not opened');
        set(b, 'aria-label', (/^\d+$/.test(n) ? T('Soal ', 'Question ') : '') + n + ', ' + state);
        if (/\bcur\b/.test(c)) set(b, 'aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      document.querySelectorAll('#exam input[name^=a]').forEach(i => { const q = i.closest('.ex-row'); if (q) set(i, 'aria-label', T('Jawaban soal ', 'Answer to question ') + q.dataset.n); });
      document.querySelectorAll('#exam textarea[id^=exw]').forEach(t => set(t, 'aria-label', T('Jawaban Task ', 'Answer for Task ') + t.id.slice(3)));
      document.querySelectorAll('#exam .ex-bm').forEach(b => set(b, 'aria-pressed', b.classList.contains('on') ? 'true' : 'false'));
      document.querySelectorAll('#exam .ex-ham,#exam .ex-hamtop').forEach(b => { if (!b.getAttribute('aria-label')) set(b, 'aria-label', T('Buka atau tutup daftar soal', 'Open or close the question list')); });
    }
  }

  let pend = false;
  const obs = new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; patch(); }, 120); });
  obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  patch();
})();
