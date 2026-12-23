/* Panel tes yang bisa digeser: klik tahan pada garis pemisah lalu geser. Klik dua kali untuk mengembalikan. */
(function () {
  const KEY = 'ieltsLayout';
  const L = (function () { try { return JSON.parse(store.get(KEY, '{}')) || {}; } catch (_) { return {}; } })();
  const save = () => { try { store.set(KEY, JSON.stringify(L)); } catch (_) {} };
  const st = document.createElement('style');
  st.textContent = `
.ex-gutter { flex: none; position: relative; z-index: 6; touch-action: none; background: transparent; transition: background-color .15s; }
.ex-gutter::after { content: ''; position: absolute; border-radius: 3px; background: #9ca3af; opacity: 0; transition: opacity .15s; }
.ex-gutter:hover, .ex-gutter.on, .ex-gutter:focus-visible { background: rgba(11,61,107,.14); outline: none; }
.ex-gutter:hover::after, .ex-gutter.on::after, .ex-gutter:focus-visible::after { opacity: 1; }
.ex-gutter.v { width: 9px; margin: 0 -4px; cursor: col-resize; }
.ex-gutter.v::after { left: 3px; top: 50%; width: 3px; height: 44px; margin-top: -22px; }
.ex-gutter.h { height: 9px; margin: -4px 0; cursor: row-resize; }
.ex-gutter.h::after { top: 3px; left: 50%; height: 3px; width: 44px; margin-left: -22px; }
html[data-theme=dark] .ex-gutter:hover, html[data-theme=dark] .ex-gutter.on { background: rgba(255,255,255,.14); }
body.ex-dragging { user-select: none !important; -webkit-user-select: none !important; }
body.ex-dragging.dv { cursor: col-resize !important; } body.ex-dragging.dh { cursor: row-resize !important; }
body.ex-dragging iframe, body.ex-dragging audio { pointer-events: none; }
#exam.sz-s #ex-side { width: var(--sw); overflow-x: hidden; }
#exam.sz-s #ex-grid:not(.few) { grid-template-columns: repeat(auto-fill, 48px); }
#exam.sz-r .ex-right { flex: none; width: var(--rw); max-width: none; min-width: 200px; }
#exam.sz-r .ex-left { min-width: 200px; }
#ex-top.sized, #ex-bottom.sized { min-height: 0 !important; overflow: hidden; }
#ex-top.sized.col, #ex-bottom.sized.col { padding-top: 0 !important; padding-bottom: 0 !important; border: 0 !important; }
#ex-top.sized.col > *, #ex-bottom.sized.col > * { visibility: hidden; }
@media (max-width: 900px) { .ex-gutter.side { display: none; } #exam.sz-s #ex-side { width: 300px; } }
`;
  document.head.appendChild(st);

  function mk(cls, label, extra) {
    const g = document.createElement('div');
    g.className = 'ex-gutter ' + cls; g.setAttribute('role', 'separator'); g.tabIndex = 0;
    g.setAttribute('aria-label', label); g.setAttribute('data-tip', cls.indexOf('v') >= 0 ? 'Geser untuk ubah lebar' : 'Geser untuk ubah tinggi');
    g.setAttribute('aria-orientation', cls.indexOf('v') >= 0 ? 'vertical' : 'horizontal');
    return g;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ex = () => document.getElementById('exam');

  function apply() {
    const e = ex(); if (!e) return;
    if (L.s) { e.style.setProperty('--sw', L.s + 'px'); e.classList.add('sz-s'); } else { e.classList.remove('sz-s'); }
    if (L.r) { e.style.setProperty('--rw', L.r + 'px'); e.classList.add('sz-r'); } else { e.classList.remove('sz-r'); }
  }
  // geser: opsi { axis:'x'|'y', get(), set(v), min, max, sign, reset() }
  function drag(g, o) {
    g.addEventListener('pointerdown', ev => {
      if (ev.button !== 0) return; ev.preventDefault();
      const start = o.get(), x0 = ev.clientX, y0 = ev.clientY; g.setPointerCapture(ev.pointerId);
      g.classList.add('on'); document.body.classList.add('ex-dragging', o.axis === 'x' ? 'dv' : 'dh');
      const mv = e2 => { const d = o.axis === 'x' ? e2.clientX - x0 : e2.clientY - y0; o.set(clamp(start + o.sign * d, o.min(), o.max())); };
      const up = () => { g.classList.remove('on'); document.body.classList.remove('ex-dragging', 'dv', 'dh'); g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); save(); };
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    });
    g.addEventListener('dblclick', () => { o.reset(); save(); });
    g.addEventListener('keydown', ev => {
      const k = o.axis === 'x' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
      const i = k.indexOf(ev.key); if (i < 0) return; ev.preventDefault();
      o.set(clamp(o.get() + o.sign * (i ? 24 : -24), o.min(), o.max())); save();
    });
  }
  function bar(b, name) { // atas / bawah: tinggi bisa dikecilkan sampai tersembunyi
    let nat = null;
    const natural = () => { if (nat == null || !b.dataset.nat) { const h = b.style.height; b.style.height = ''; b.classList.remove('sized', 'col'); nat = b.offsetHeight; b.dataset.nat = nat; if (h) { b.classList.add('sized'); b.style.height = h; } } return +b.dataset.nat; };
    const setH = v => { const n = natural(); v = clamp(v, 10, n); if (v >= n - 1) { b.style.height = ''; b.classList.remove('sized', 'col'); return; } b.classList.add('sized'); b.style.height = v + 'px'; b.classList.toggle('col', v < 44); };
    return { get: () => b.offsetHeight, set: setH, min: () => 10, max: () => natural(), reset: () => { b.style.height = ''; b.classList.remove('sized', 'col'); } };
  }
  function ensure() {
    const e = ex(); if (!e) return;
    apply();
    const side = document.getElementById('ex-side'), main = document.getElementById('ex-main');
    if (side && main && !e.querySelector(':scope > .ex-gutter.side')) {
      const g = mk('v side', 'Lebar daftar soal'); side.after(g);
      drag(g, { axis: 'x', sign: 1, get: () => side.offsetWidth, set: v => { L.s = Math.round(v); apply(); }, min: () => 220, max: () => Math.min(560, innerWidth * 0.5), reset: () => { delete L.s; apply(); } });
    }
    const body = document.getElementById('ex-body');
    if (body && !body.querySelector(':scope > .ex-gutter')) {
      const l = body.querySelector(':scope > .ex-left'), r = body.querySelector(':scope > .ex-right');
      if (l && r) {
        const g = mk('v', 'Lebar panel soal dan jawaban'); r.before(g);
        drag(g, { axis: 'x', sign: -1, get: () => r.offsetWidth, set: v => { L.r = Math.round(v); apply(); }, min: () => 220, max: () => Math.max(300, body.offsetWidth - 240), reset: () => { delete L.r; apply(); } });
      }
    }
    const top = document.getElementById('ex-top'), bot = document.getElementById('ex-bottom');
    if (top && !top.nextElementSibling.classList.contains('ex-gutter')) { const g = mk('h', 'Tinggi bar atas'); top.after(g); const o = bar(top); drag(g, Object.assign({ axis: 'y', sign: 1 }, o)); }
    if (bot && !bot.previousElementSibling.classList.contains('ex-gutter')) { const g = mk('h', 'Tinggi bar bawah'); bot.before(g); const o = bar(bot); drag(g, Object.assign({ axis: 'y', sign: -1 }, o)); }
  }
  let q = 0; const sched = () => { if (!q) q = requestAnimationFrame(() => { q = 0; ensure(); }); };
  new MutationObserver(sched).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  window.addEventListener('resize', sched); ensure();
})();
