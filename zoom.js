/* Zoom halaman soal (Reading, Listening, Writing) di layar ujian.
   Tombol di pojok kiri bawah, Ctrl+scroll, dan klik dua kali pada gambar. Ukuran diingat. */
(function () {
  const KEY = 'ieltsZoom', MIN = 60, MAX = 260, STEP = 20;
  const T = (id, en) => (window.LANG === 'en' ? en : id);
  let z = 100;
  try { const s = parseInt(localStorage.getItem(KEY), 10); if (s >= MIN && s <= MAX) z = s; } catch (e) {}

  const st = document.createElement('style');
  st.textContent = `
  .ex-left img{width:calc(var(--exz,100) * 1%)!important;max-width:none!important;cursor:zoom-in}
  .ex-left.exz-on{overflow-x:auto}
  #exzoom{position:fixed;left:14px;top:60px;z-index:60;display:flex;align-items:center;gap:2px;background:#fff;border:1px solid #9ca3af;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.18);padding:3px}
  #exzoom button{min-width:34px;height:34px;border:0;background:transparent;border-radius:6px;font:600 17px/1 inherit;cursor:pointer;color:#111827}
  #exzoom button:hover{background:#e5e7eb}
  #exzoom .exz-v{min-width:52px;font-size:14px}
  html[data-theme=dark] #exzoom{background:#1f2530;border-color:#4b5563}
  html[data-theme=dark] #exzoom button{color:#e5e7eb}
  html[data-theme=dark] #exzoom button:hover{background:#2e3541}
  @media print{#exzoom{display:none}}`;
  document.head.appendChild(st);

  function apply() {
    document.documentElement.style.setProperty('--exz', z);
    const v = document.querySelector('#exzoom .exz-v'); if (v) v.textContent = z + '%';
    const L = document.querySelector('.ex-left'); if (L) L.classList.toggle('exz-on', z > 100);
    try { localStorage.setItem(KEY, z); } catch (e) {}
  }
  let ro;
  function place() {
    const b = document.getElementById('exzoom'), L = document.querySelector('.ex-left'); if (!b || !L) return;
    if (window.innerWidth <= 900) { b.style.visibility = 'visible'; b.style.left = '12px'; b.style.top = 'auto'; b.style.bottom = '168px'; return; }
    b.style.bottom = 'auto';
    const r = L.getBoundingClientRect(), B = document.getElementById('ex-body'), br = B ? B.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    const lo = Math.max(r.top, br.top), hi = Math.min(r.bottom, br.bottom);
    if (hi - lo < b.offsetHeight + 20) { b.style.visibility = 'hidden'; return; }
    b.style.visibility = 'visible';
    b.style.left = Math.max(r.left, 0) + 12 + 'px'; b.style.top = lo + 10 + 'px';
  }
  function watch() {
    const L = document.querySelector('.ex-left'); if (!L) return;
    if (ro) ro.disconnect();
    if (window.ResizeObserver) { ro = new ResizeObserver(place); ro.observe(L); }
    place();
  }
  window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
  function set(n) { z = Math.max(MIN, Math.min(MAX, Math.round(n))); apply(); }
  window.exZoom = d => set(d === 0 ? 100 : z + d);

  function bar() {
    const has = document.querySelector('#exam .ex-left img');
    let b = document.getElementById('exzoom');
    if (!has) { if (b) b.remove(); return; }
    if (b) return;
    b = document.createElement('div'); b.id = 'exzoom'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', T('Zoom halaman soal', 'Question page zoom'));
    b.innerHTML = `<button type="button" aria-label="${T('Perkecil', 'Zoom out')}" title="${T('Perkecil', 'Zoom out')}" onclick="exZoom(-${STEP})">−</button><button type="button" class="exz-v" aria-label="${T('Kembali ke 100%', 'Reset to 100%')}" title="${T('Kembali ke 100%', 'Reset to 100%')}" onclick="exZoom(0)">${z}%</button><button type="button" aria-label="${T('Perbesar', 'Zoom in')}" title="${T('Perbesar', 'Zoom in')}" onclick="exZoom(${STEP})">+</button>`;
    document.body.appendChild(b); apply(); watch();
  }
  new MutationObserver(bar).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey) || !e.target.closest || !e.target.closest('.ex-left')) return;
    e.preventDefault(); set(z + (e.deltaY < 0 ? STEP : -STEP));
  }, { passive: false });
  document.addEventListener('dblclick', e => {
    const im = e.target.closest && e.target.closest('.ex-left img'); if (!im) return;
    set(z >= 180 ? 100 : 200);
  });
  document.addEventListener('keydown', e => {
    if (!e.altKey || !document.getElementById('exzoom')) return;
    if (e.key === '=' || e.key === '+') { set(z + STEP); e.preventDefault(); }
    else if (e.key === '-') { set(z - STEP); e.preventDefault(); }
    else if (e.key === '0') { set(100); e.preventDefault(); }
  });
  apply(); bar();
})();
