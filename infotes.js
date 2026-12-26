/* Info Tes IELTS di Indonesia. Data dari situs resmi, dicek 26 Desember 2026.
   Untuk memperbarui: ubah angka dan tanggal di bawah, lalu ganti CHECKED. */
(function () {
  const CHECKED = '2026-12-26';
  const en = () => window.LANG === 'en';
  const T = (id, e) => en() ? e : id;
  const U = {
    idpBook: 'https://bxsearch.ielts.idp.com/wizard',
    idpLoc: 'https://ielts.idp.com/indonesia/test-dates',
    idpFee: 'https://ielts.idp.com/indonesia/faq/ielts-faq',
    idpOsr: 'https://ielts.idp.com/indonesia/about/ielts-one-skill-retake',
    bcBook: 'https://ieltsregistration.britishcouncil.org/?country=ID',
    bcFee: 'https://www.britishcouncilfoundation.id/tes/ielts/book-test',
    bcLoc: 'https://www.britishcouncilfoundation.id/tes/ielts/lokasi-ielts-british-council',
    ialf: 'https://ialf.edu/id/jadwal-lokasi-tes-ielts-indonesia/',
    ialfEn: 'https://www.ialf.edu/ielts-test-dates-locations-in-indonesia',
    org: 'https://ielts.org/test-centres'
  };
  /* IDP: [kota, nama, WhatsApp atau telepon] */
  const IDP = [
    ['Jakarta Selatan', 'IDP Pondok Indah', '0822 6008 0073'], ['Jakarta Selatan', 'IDP Kuningan', '0813 8805 0188'],
    ['Jakarta Utara', 'IDP Kelapa Gading', '0811 1000 0380'], ['Jakarta Barat', 'IDP Kebon Jeruk', '0878 7538 1599'],
    ['Tangerang', 'IDP Gading Serpong', '0812 1206 5993'], ['Bandung', 'IDP Bandung', '0811 9014 141'],
    ['Semarang', 'IDP Semarang', '0815 667 7001'], ['Yogyakarta', 'IDP Yogyakarta', '0877 6272 7417'],
    ['Surabaya', 'IDP Surabaya Barat', '0812 5667 7001'], ['Surabaya', 'IDP Surabaya Timur', '0811 3022 559'],
    ['Malang', 'IDP Malang', '0812 3508 0088'], ['Denpasar', 'IDP Bali', '0822 7757 4245'],
    ['Medan', 'IDP Medan', '0821 6337 7100'], ['Makassar', 'IDP Makassar', '0823 7323 6060']
  ];
  const IDPP = [
    ['Jakarta Utara', 'Specta Education, Pantai Indah Kapuk', '0811 812 0820'], ['Tangerang', 'Kaplan BSD', '021 7262335'],
    ['Surabaya', 'Widya Mandala Language Institute', ''], ['Yogyakarta', 'IONs International Education', ''],
    ['Purwokerto', 'Sekolah 3 Bahasa Putera Harapan', '0813 3445 5410'], ['Padang', 'Universitas Andalas', '0811 6699 632'],
    ['Batam', 'Yeho Academy', ''], ['Lombok Barat', 'TESLA Language Institute', '0812 3935 4110']
  ];
  /* British Council: [kota, tempat] */
  const BC = [
    ['Jakarta Selatan', 'London English School, Cyber 2 Tower Kuningan'], ['Jakarta Selatan', 'Office 8, Jl. Senopati Raya'],
    ['Jakarta Pusat', 'LBI FIB Universitas Indonesia Salemba'], ['Jakarta Barat', 'University Access Centre, Puri Indah'],
    ['Jakarta Utara', 'LSAF, Mall of Indonesia, Kelapa Gading'], ['Bekasi (Cibubur)', 'LIA Cibubur'],
    ['Bekasi', 'LSPR Transpark Bekasi'], ['Depok', 'LBI FIB Universitas Indonesia, Kampus Depok'],
    ['Depok', 'Jakarta Global University'], ['Tangerang', 'Universitas Multimedia Nusantara'],
    ['Tangerang Selatan', 'Golden Gate Education, Alam Sutera'], ['Bogor', 'ILA IPB, Taman Kencana'],
    ['Bandung', 'BETA Bridging Borders, Setrasari'], ['Semarang', 'SEU Universitas Diponegoro'],
    ['Solo (Boyolali)', 'SMA Pradita Dirgantara'], ['Yogyakarta', 'CILACS Universitas Islam Indonesia'],
    ['Surabaya', 'Lembaga Bahasa LIA Surabaya'], ['Denpasar', 'Golden Gate Education'],
    ['Medan', 'SYNERGI International Academy'], ['Medan', 'UPT Bahasa UNIMED'],
    ['Padang', 'UPT Bahasa Universitas Negeri Padang'], ['Makassar', 'Golden Gate Education Makassar'],
    ['Manado', 'Golden Gate Education Manado']
  ];
  /* IALF: [kota, tempat, hari tes (ID), hari tes (EN), WhatsApp] */
  const IALF = [
    ['Jakarta Pusat', 'IALF Jakarta, Sudirman Park', 'Selasa sampai Minggu', 'Tuesday to Sunday', '0877 0533 9599'],
    ['Tangerang', 'IALF Gading Serpong', 'Selasa sampai Minggu', 'Tuesday to Sunday', '0878 3740 1638'],
    ['Denpasar', 'IALF Bali, Sesetan', 'Rabu, Kamis, Sabtu', 'Wednesday, Thursday, Saturday', '0815 2959 3290'],
    ['Malang', 'Universitas Negeri Malang', 'Kamis, Sabtu', 'Thursday, Saturday', '0815 2959 3290'],
    ['Pontianak', 'BANSA Foundation', 'Rabu, Sabtu', 'Wednesday, Saturday', ''],
    ['Jakarta Barat', 'SUN Plaza Meruya', 'Sabtu tertentu', 'Selected Saturdays', '0821 3334 3536'],
    ['Banda Aceh', 'LingGo English', 'Sabtu tertentu', 'Selected Saturdays', '0877 0533 9599'],
    ['Batam', 'Politeknik Negeri Batam', 'Sabtu tertentu', 'Selected Saturdays', '0877 0533 9599'],
    ['Kupang', 'Universitas Nusa Cendana', 'Sabtu tertentu', 'Selected Saturdays', ''],
    ['Makassar', 'UIN Alauddin', 'Sabtu, tanggal belum diumumkan', 'Saturdays, date to be announced', '0815 2959 3290'],
    ['Mataram', 'Universitas Mataram', 'Daftar lewat IALF Bali', 'Book through IALF Bali', '0812 8344 4011'],
    ['Pekanbaru', 'SUN Pekanbaru', 'Hubungi SUN', 'Contact SUN', '0811 755 136'],
    ['Banjarmasin', 'Universitas Lambung Mangkurat', 'Sesuai permintaan', 'On request', '0812 8344 4011']
  ];
  /* Tanggal tes yang sudah diumumkan IALF */
  const DATES = [
    ['SUN Plaza Meruya, Jakarta Barat', 'WIB', ['2027-01-23', '2027-02-13', '2027-03-20', '2027-04-10', '2027-05-15', '2027-06-12']],
    ['Universitas Nusa Cendana, Kupang', 'WITA', ['2027-01-09', '2027-02-13', '2027-03-13', '2027-04-10']],
    ['LingGo English, Banda Aceh', 'WIB', ['2027-02-27', '2027-03-27', '2027-04-24', '2027-05-29', '2027-06-26']],
    ['Politeknik Negeri Batam', 'WIB', ['2027-03-20', '2027-04-17', '2027-05-22', '2027-06-19']]
  ];
  const fmt = d => d.toLocaleDateString(en() ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const day = s => new Date(s + 'T00:00:00');
  const link = (u, t) => `<a class="it-btn" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  const map = (name, city) => `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ', ' + city)}" target="_blank" rel="noopener noreferrer">${name}</a>`;
  const table = (head, rows) => `<div class="it-scroll"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const tr = (cells, cls) => `<tr${cls ? ` class="${cls}"` : ''}>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
  const places = list => table([T('Kota', 'City'), T('Tempat tes', 'Test venue'), 'WhatsApp / ' + T('telepon', 'phone')], list.map(x => tr([x[0], map(x[1], x[0]), x[2] || '-'])));

  const PAGES = {
    biaya: { icon: '<path d="M4 7h16v11H4z"/><path d="M4 10h16M7 15h4"/>', name: ['Jenis dan biaya', 'Types and fees'], body: () =>
      `<p>${T('IELTS dimiliki bersama oleh British Council, IDP, dan Cambridge. Di Indonesia, pendaftaran tes lewat British Council atau IDP, termasuk pusat tes mitra seperti IALF.', 'IELTS is jointly owned by the British Council, IDP and Cambridge. In Indonesia you book through the British Council or IDP, including partner centres such as IALF.')}</p>
      ${table([T('Jenis tes', 'Test type'), T('Untuk apa', 'Used for'), T('Biaya', 'Fee')], [
        tr(['IELTS Academic', T('Kuliah dan beasiswa', 'Study and scholarships'), 'Rp3.600.000']),
        tr(['IELTS General Training', T('Kerja dan migrasi', 'Work and migration'), 'Rp3.600.000']),
        tr(['IELTS for UKVI (Academic / General)', T('Visa Inggris', 'UK visas'), 'Rp4.060.000']),
        tr(['IELTS Life Skills (A1, A2, B1)', T('Visa Inggris tertentu', 'Certain UK visas'), 'Rp3.021.000']),
        tr(['One Skill Retake (IDP)', T('Ulang satu bagian saja', 'Retake one skill'), T('Rp2.200.000, UKVI Rp2.500.000', 'Rp2,200,000, UKVI Rp2,500,000')]),
        tr(['IELTS Online (IDP)', T('Tes dari rumah. Cek dulu apakah instansi tujuan menerima', 'Test from home. Check that your institution accepts it'), 'USD 215'])])}
      <p>${T('Sejak pertengahan 2026 tes memakai komputer, kecuali Life Skills. IALF tidak menyediakan UKVI, Life Skills, dan Online. British Council tidak menyediakan IELTS Online di Indonesia. Biaya bisa berubah sewaktu-waktu.', 'Since mid-2026 the test is taken on computer, except Life Skills. IALF does not offer UKVI, Life Skills or Online. The British Council does not offer IELTS Online in Indonesia. Fees can change at any time.')}</p>
      <p>${T('Di situs IALF ada potongan Rp500.000 dengan kode AKUSIAP di lokasi tertentu (syarat berlaku, batas waktu tidak disebutkan). Di luar Jabodetabek dan Denpasar, IALF bisa mengenakan biaya tambahan.', 'IALF advertises Rp500,000 off with the code AKUSIAP at selected venues (terms apply, no end date given). IALF may charge extra outside Greater Jakarta and Denpasar.')}</p>
      <p>${T('Hasil tes komputer umumnya keluar dalam 1 sampai 5 hari.', 'Computer test results are usually ready in 1 to 5 days.')}</p>
      <div class="it-links">${link(U.idpFee, T('Biaya di IDP', 'IDP fees'))}${link(U.bcFee, T('Biaya di British Council', 'British Council fees'))}${link(U.idpOsr, 'One Skill Retake')}${link(U.ialf, 'IALF')}</div>` },
    jadwal: { icon: '<path d="M4 6h16v14H4z"/><path d="M4 10h16M8 3v5M16 3v5"/>', name: ['Jadwal', 'Test dates'], body: () => {
      const now = new Date(); now.setHours(0, 0, 0, 0);
      const rows = []; DATES.forEach(([v, z, ds]) => ds.forEach(s => rows.push({ d: day(s), v, z })));
      rows.sort((a, b) => a.d - b.d);
      const up = rows.map(r => Object.assign(r, { close: new Date(r.d.getTime() - 4 * 864e5) })).filter(r => r.d >= now);
      const first = up.find(r => r.close >= now);
      return `<p>${T('Di kota besar, tes komputer IDP dan British Council tersedia hampir sepanjang minggu. Tanggal dan kursi berubah tiap hari, jadi pilih langsung di situs pendaftaran.', 'In major cities, IDP and British Council computer tests run through most of the week. Dates and seats change daily, so choose on the booking site.')}</p>
      <div class="it-links">${link(U.idpBook, T('Jadwal dan daftar IDP', 'IDP dates and booking'))}${link(U.bcBook, T('Jadwal dan daftar British Council', 'British Council dates and booking'))}${link(U.ialf, T('Jadwal IALF', 'IALF dates'))}</div>
      <h3>${T('Tanggal yang sudah diumumkan (lokasi IALF)', 'Announced dates (IALF venues)')}</h3>
      ${up.length ? table([T('Tanggal tes', 'Test date'), T('Tempat', 'Venue'), T('Daftar paling lambat', 'Book by')], up.map(r => tr([fmt(r.d) + ' (' + r.z + ')', r.v, r.close >= now ? fmt(r.close) : T('Sudah ditutup', 'Closed')], r === first ? 'it-next' : ''))) : `<p>${T('Semua tanggal yang tersimpan sudah lewat. Cek situs IALF.', 'All saved dates have passed. Check the IALF site.')}</p>`}
      <p class="it-small">${T('Baris berwarna adalah tanggal terdekat yang masih bisa didaftar. Situs IALF hanya menulis bulan dan tanggal; tahun 2027 cocok dengan jadwal hari Sabtu. Yang dipakai halaman IALF berbahasa Inggris (lebih baru). Halaman bahasa Indonesianya juga menulis 16 Jan (SUN Plaza, Batam), 30 Jan (Banda Aceh), dan 20 Feb (Batam), jadi tanyakan ke IALF bila perlu tanggal itu.', 'The highlighted row is the nearest date you can still book. The IALF site gives only month and day; 2027 matches the Saturday schedule. The newer English IALF page is used here. The Indonesian page also lists 16 Jan (SUN Plaza, Batam), 30 Jan (Banda Aceh) and 20 Feb (Batam), so ask IALF if you want those.')}</p>`; } },
    idp: { icon: '<path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.700-6 11-6 11z"/><circle cx="12" cy="10" r="2.200"/>', name: ['IDP', 'IDP'], body: () =>
      `<p>${T('Pusat tes milik IDP. Nama tempat bisa diklik untuk membuka peta.', 'IDP’s own test centres. Click a venue to open the map.')}</p>${places(IDP)}<h3>${T('Pusat tes mitra IDP lainnya', 'Other IDP partner centres')}</h3>${places(IDPP)}
      <p class="it-small">${T('Daftar mitra diambil dari halaman lokasi IDP yang mungkin belum diperbarui. Pastikan lokasinya masih muncul saat mendaftar.', 'The partner list comes from an IDP page that may be out of date. Make sure the venue still appears when you book.')}</p>
      <div class="it-links">${link(U.idpBook, T('Daftar', 'Book'))}${link(U.idpLoc, T('Semua lokasi IDP', 'All IDP locations'))}</div>` },
    bc: { icon: '<path d="M3 9l9-5 9 5H3z"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>', name: ['British Council', 'British Council'], body: () =>
      `<p>${T('Lokasi tes komputer British Council. Nama tempat bisa diklik untuk membuka peta. Pendaftaran dan pembayaran dilakukan online.', 'British Council computer test venues. Click a venue to open the map. Booking and payment are online.')}</p>
      ${table([T('Kota', 'City'), T('Tempat tes', 'Test venue')], BC.map(x => tr([x[0], map(x[1], x[0])])))}
      <div class="it-links">${link(U.bcBook, T('Daftar', 'Book'))}${link(U.bcLoc, T('Halaman lokasi', 'Locations page'))}${link(U.bcFee, T('Situs resmi', 'Official site'))}</div>` },
    ialf: { icon: '<path d="M12 4 3 8l9 4 9-4-9-4z"/><path d="M7 10.500V15c3 2.500 7 2.500 10 0v-4.500M21 8v6"/>', name: ['IALF', 'IALF'], body: () =>
      `<p>${T('IALF adalah pusat tes resmi mitra IDP. Pendaftaran lewat situs IDP dengan memilih lokasi IALF. Pendaftaran ditutup 4 hari sebelum tes.', 'IALF is an official IDP partner centre. Book on the IDP site and choose an IALF venue. Booking closes 4 days before the test.')}</p>
      ${table([T('Kota', 'City'), T('Tempat tes', 'Test venue'), T('Hari tes', 'Test days'), 'WhatsApp'], IALF.map(x => tr([x[0], map(x[1], x[0]), en() ? x[3] : x[2], x[4] || '-'])))}
      <div class="it-links">${link(U.ialf, T('Jadwal dan lokasi', 'Dates and venues'))}${link(U.ialfEn, 'English')}${link(U.org, 'ielts.org')}</div>` }
  };

  function stamp() {
    const old = (Date.now() - day(CHECKED)) / 864e5 > 45;
    return `<p class="it-small">${T('Data dicek', 'Data checked')}: ${fmt(day(CHECKED))}. ${old ? T('Sudah lebih dari 45 hari, cek lagi di situs resmi.', 'More than 45 days old, check the official sites.') : T('Jadwal dan biaya bisa berubah, cek lagi sebelum membayar.', 'Dates and fees can change, check again before you pay.')}</p>`;
  }
  let page = '';
  window.infoTes = function (key) {
    stopTimer(); session = null; setNav('info');
    page = PAGES[key] ? key : '';
    document.getElementById('hdr-title').textContent = T('Info Tes', 'Test Info');
    document.getElementById('hdr-sub').textContent = T('Tes IELTS di Indonesia', 'IELTS tests in Indonesia');
    if (!page) {
      show(`<section id="it-root" class="menu-wrap" data-notr><h2 class="menu-title">${T('Info Tes', 'Test Info')}</h2>
        <div class="lnch-grid">${Object.keys(PAGES).map(k => `<div class="lnch-cell"><button type="button" class="lnch" onclick="infoTes('${k}')"><span class="orb"><svg viewBox="0 0 24 24" aria-hidden="true">${PAGES[k].icon}</svg></span><span>${T(...PAGES[k].name)}</span></button></div>`).join('')}</div>${stamp()}</section>`);
      return;
    }
    const p = PAGES[page];
    show(`<section id="it-root" class="it-wrap" data-notr><button type="button" class="it-back" onclick="infoTes()" aria-label="${T('Kembali', 'Back')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
      <div class="it-card"><h2>${T(...p.name)}</h2>${p.body()}</div>${stamp()}</section>`);
    window.scrollTo(0, 0);
  };
  const setLang0 = window.setLang;
  if (typeof setLang0 === 'function') window.setLang = function () { const r = setLang0.apply(this, arguments); if (document.getElementById('it-root')) window.infoTes(page); return r; };
  new MutationObserver(() => { const r = document.getElementById('it-root'); if (r && r.dataset.lang !== String(window.LANG)) { window.infoTes(page); } const n = document.getElementById('it-root'); if (n) n.dataset.lang = String(window.LANG); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const s = document.createElement('style');
  s.textContent = `.it-wrap{max-width:900px;margin:0 auto}
.it-back{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #DCDFE8;border-radius:10px;background:#fff;color:#004D99;margin-bottom:12px}
.it-back:hover{border-color:#004D99}.it-back svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.it-card{background:#fff;border:1px solid #DCDFE8;border-radius:16px;padding:22px 26px}
.it-card h2{font-family:"Jost","Segoe UI",sans-serif!important;font-weight:600;font-size:28px;margin-bottom:8px}
.it-card h3{font-weight:600;font-size:16px;margin:20px 0 6px}
.it-card p{font-size:15px;line-height:1.7;margin:0 0 12px}
.it-scroll{overflow-x:auto;margin:0 0 14px}
.it-card table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.5}
.it-card th{text-align:left;font-weight:600;border-bottom:1px solid #DCDFE8;padding:8px 10px}
.it-card td{border-bottom:1px solid #EEF0F4;padding:8px 10px;vertical-align:top}
.it-card td a{color:#004D99;text-decoration:underline}
.it-card tr.it-next td{background:#E3EEFA;font-weight:600}
.it-links{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 6px}
.it-btn{display:inline-block;border:1px solid #DCDFE8;border-radius:999px;padding:8px 16px;font-size:14px;font-weight:600;color:#004D99;background:#fff}
.it-btn:hover{border-color:#004D99}
#it-root .it-small{font-size:12.5px;line-height:1.6;text-align:center;color:#5B616E;margin-top:12px}
html[data-theme=dark] .it-card,html[data-theme=dark] .it-back,html[data-theme=dark] .it-btn{background:#191C21;border-color:#2E323D;color:#E1E2EA}
html[data-theme=dark] .it-card td,html[data-theme=dark] .it-card th{border-color:#2E323D}
html[data-theme=dark] .it-card td a,html[data-theme=dark] .it-btn,html[data-theme=dark] .it-back{color:#A9C7FF}
html[data-theme=dark] .it-card tr.it-next td{background:#1F2D47}
html[data-theme=dark] #it-root .it-small{color:#A8ADBA}
@media(max-width:700px){.it-card{padding:16px}.it-card table{font-size:13px}.it-card th,.it-card td{padding:7px 6px}}`;
  document.head.appendChild(s);
})();
