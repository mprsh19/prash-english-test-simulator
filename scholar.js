/* Kesimpulan singkat hasil band terhadap standar beasiswa luar negeri. Angka acuan umum (cek panduan resmi tiap beasiswa dan kampus):
   LPDP S2 luar negeri 6,5; LPDP S3 luar negeri 7,0; Australia Awards 6,5 dengan tiap subtes minimal 6,0; banyak kampus Inggris dan Australia 6,5 (tiap subtes 6,0), program kompetitif 7,0 atau lebih. */
(function () {
  const NAMES = { listening: ['Listening', 'Listening'], reading: ['Reading', 'Reading'], writing: ['Writing', 'Writing'], speaking: ['Speaking', 'Speaking'] };
  const TIPS = {
    listening: {
      id: 'Latih Listening dengan dictation (menulis ulang kalimat yang didengar), perhatikan ejaan, angka, dan jebakan koreksi ("eh, maksud saya..."). Kerjakan Section 3 dan 4 lebih sering karena paling padat.',
      en: 'Train Listening with dictation (write down what you hear), watch spelling, numbers and self-corrections. Practise Sections 3 and 4 more often because they are the densest.'
    },
    reading: {
      id: 'Latih skimming dan scanning dengan batas waktu 20 menit per teks. Fokus pada True/False/Not Given dan Matching Headings, lalu catat kata kunci dan padanan katanya (paraphrase).',
      en: 'Practise skimming and scanning with a 20-minute limit per passage. Focus on True/False/Not Given and Matching Headings, and note keywords and their paraphrases.'
    },
    writing: {
      id: 'Tulis Task 2 minimal dua kali seminggu dan minta koreksi. Perbaiki Coherence and Cohesion (satu ide utama per paragraf, penghubung yang bervariasi) dan Lexical Resource (kolokasi, bukan kata sulit yang dipaksakan). Cek juga Task 1: tulis gambaran umum (overview) yang jelas.',
      en: 'Write Task 2 at least twice a week and get feedback. Improve Coherence and Cohesion (one main idea per paragraph, varied linking) and Lexical Resource (collocations, not forced rare words). For Task 1, always write a clear overview.'
    },
    speaking: {
      id: 'Rekam jawaban Anda 10 menit per hari. Perpanjang jawaban Part 1 dengan alasan dan contoh, latih Part 2 sampai bisa bicara 2 menit penuh, dan pakai ungkapan idiomatik secukupnya agar terdengar alami.',
      en: 'Record yourself for 10 minutes a day. Extend Part 1 answers with reasons and examples, practise Part 2 until you can speak the full 2 minutes, and use a few natural idioms.'
    }
  };
  const f1 = v => v.toFixed(1);
  window.scholarNarrative = function (bands, lang) {
    const en = lang === 'en';
    const ks = Object.keys(NAMES).filter(k => bands[k] != null && !isNaN(bands[k]));
    if (!ks.length) return '';
    const vals = ks.map(k => bands[k]);
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const rnd = x => { const f = Math.floor(x), d = x - f; return d < 0.25 ? f : (d < 0.75 ? f + 0.5 : f + 1); };
    const overall = rnd(avg), mx = Math.max(...vals), mn = Math.min(...vals);
    const nm = k => NAMES[k][en ? 1 : 0];
    const strong = ks.filter(k => bands[k] >= mx - 0.01 && (mx - mn >= 0.5 || ks.length === 1 || true));
    const weak = ks.filter(k => bands[k] <= mn + 0.01);
    const below60 = ks.filter(k => bands[k] < 6);
    const below65 = ks.filter(k => bands[k] < 6.5);
    const list = a => a.map(k => nm(k) + ' (' + f1(bands[k]) + ')').join(en ? ', ' : ', ');
    const partial = ks.length < 4;
    let p1, p2, p3 = '';
    // paragraf 1: kekuatan dan kelemahan
    if (mx - mn < 0.5 && ks.length > 1) {
      p1 = en ? `Your scores are fairly even across the subtests (${list(ks)}), so there is no single weak spot. To go higher, raise all skills together, with extra attention to Writing and Speaking because they are marked by humans and are usually the hardest to lift.`
              : `Skor Anda cukup merata di semua subtes (${list(ks)}), jadi tidak ada satu titik lemah yang menonjol. Untuk naik, tingkatkan semua keterampilan sekaligus, dengan perhatian ekstra pada Writing dan Speaking karena dinilai penguji dan biasanya paling sulit dinaikkan.`;
    } else if (ks.length === 1) {
      p1 = en ? `You completed only ${nm(ks[0])} (${f1(bands[ks[0]])}). Complete the other subtests for a full picture.` : `Anda baru menyelesaikan ${nm(ks[0])} (${f1(bands[ks[0]])}). Selesaikan subtes lain agar gambaran kemampuan Anda utuh.`;
    } else {
      p1 = en ? `Strongest: ${list(strong)}. Needs the most improvement: ${list(weak)}. The gap between them is ${f1(mx - mn)} band, so balancing your skills will lift your overall score faster than polishing your best subtest.`
              : `Paling kuat: ${list(strong)}. Paling perlu ditingkatkan: ${list(weak)}. Selisihnya ${f1(mx - mn)} band, jadi menyeimbangkan kemampuan akan menaikkan skor keseluruhan lebih cepat daripada memoles subtes yang sudah bagus.`;
    }
    // paragraf 2: standar beasiswa
    const pre = partial ? (en ? 'Based on the subtests completed so far (indicative only), ' : 'Berdasarkan subtes yang sudah dikerjakan (hanya gambaran awal), ') : '';
    let lvl;
    if (overall >= 7.5 && mn >= 7) lvl = 5; else if (overall >= 7 && mn >= 6.5) lvl = 4; else if (overall >= 6.5 && mn >= 6) lvl = 3; else if (overall >= 6.5) lvl = 2; else if (overall >= 6) lvl = 1; else lvl = 0;
    const T = {
      5: [`${pre}your overall ${f1(overall)} with no subtest below 7.0 is very competitive. It meets or exceeds the usual English requirements of most overseas scholarships and universities, including doctoral programmes and the more selective ones (some ask for 7.5 overall).`,
          `${pre}overall ${f1(overall)} dengan semua subtes minimal 7,0 sangat kompetitif. Skor ini memenuhi atau melampaui syarat bahasa Inggris hampir semua beasiswa dan kampus luar negeri, termasuk program doktoral dan kampus yang selektif (sebagian meminta 7,5).`],
      4: [`${pre}your overall ${f1(overall)} is above the typical master's requirement (6.5) and reaches the usual doctoral level (7.0) for programmes such as LPDP abroad doctoral. Check whether your target university asks for a higher minimum in Writing or Speaking.`,
          `${pre}overall ${f1(overall)} sudah di atas syarat umum S2 (6,5) dan mencapai tingkat S3 (7,0) seperti beasiswa LPDP doktoral luar negeri. Tetap cek apakah kampus tujuan meminta minimal lebih tinggi untuk Writing atau Speaking.`],
      3: [`${pre}your overall ${f1(overall)} with no subtest below 6.0 meets the common master's standard: LPDP master's abroad (6.5) and Australia Awards (6.5 with at least 6.0 in each part). For doctoral study (usually 7.0) or competitive courses you still need about ${f1(Math.max(0.5, 7 - overall))} more band.`,
          `${pre}overall ${f1(overall)} dengan semua subtes minimal 6,0 memenuhi standar umum S2: LPDP magister luar negeri (6,5) dan Australia Awards (6,5 dengan tiap subtes minimal 6,0). Untuk S3 (umumnya 7,0) atau jurusan kompetitif, Anda masih perlu naik sekitar ${f1(Math.max(0.5, 7 - overall))} band.`],
      2: [`${pre}your overall ${f1(overall)} reaches 6.5, but ${list(below60.length ? below60 : below65)} ${below60.length ? 'is below 6.0, which is the usual minimum per subtest (Australia Awards and most universities), so the certificate could still be rejected' : 'is under 6.5, which some programmes still count against you'}. Raise ${below60.length ? 'it' : 'those subtests'} first.`,
          `${pre}overall ${f1(overall)} sudah 6,5, tetapi ${list(below60.length ? below60 : below65)} ${below60.length ? 'di bawah 6,0, padahal itu batas minimal per subtes (Australia Awards dan kebanyakan kampus), sehingga sertifikat masih bisa ditolak' : 'masih di bawah 6,5, yang pada sebagian program tetap menjadi catatan'}. Naikkan ${below60.length ? 'subtes itu' : 'subtes tersebut'} lebih dulu.`],
      1: [`${pre}your overall ${f1(overall)} is enough for domestic master's programmes (LPDP domestic usually asks for 6.0), but not yet for most overseas scholarships, which usually ask for 6.5 overall with 6.0 in each subtest. You need about ${f1(6.5 - overall)} more band overall.`,
          `${pre}overall ${f1(overall)} cukup untuk S2 dalam negeri (LPDP dalam negeri umumnya 6,0), tetapi belum untuk kebanyakan beasiswa luar negeri yang biasanya meminta 6,5 dengan tiap subtes minimal 6,0. Anda perlu naik sekitar ${f1(6.5 - overall)} band lagi.`],
      0: [`${pre}your overall ${f1(overall)} is still below the usual requirement for overseas scholarships (6.5 overall, 6.0 per subtest). Treat this as a baseline: with a focused plan of 6 to 12 weeks on the weakest subtests, a gain of 0.5 to 1.0 band is realistic for many learners.`,
          `${pre}overall ${f1(overall)} masih di bawah syarat umum beasiswa luar negeri (6,5 keseluruhan, 6,0 per subtes). Anggap ini titik awal: dengan rencana fokus 6 sampai 12 minggu pada subtes terlemah, kenaikan 0,5 sampai 1,0 band realistis bagi banyak pelajar.`]
    };
    p2 = T[lvl][en ? 0 : 1];
    p2 = p2.charAt(0).toUpperCase() + p2.slice(1);
    // paragraf 3: saran
    const need = ks.filter(k => bands[k] < Math.max(6.5, overall)).sort((a, b) => bands[a] - bands[b]).slice(0, 2);
    const use = need.length ? need : weak.slice(0, 1);
    p3 = (en ? '<b>Next steps:</b> ' : '<b>Langkah berikutnya:</b> ') + use.map(k => '<b>' + nm(k) + '</b>: ' + TIPS[k][en ? 'en' : 'id']).join(' ');
    const foot = en ? 'Reference levels (general, check the official guide of your scholarship and university): LPDP master\'s abroad 6.5, doctoral abroad 7.0; Australia Awards 6.5 with no band below 6.0; many UK and Australian universities 6.5 (6.0 per band), competitive courses 7.0 or more. Writing and Speaking bands here are estimates, so treat this as guidance, not an official result.'
                    : 'Acuan umum (cek panduan resmi beasiswa dan kampus Anda): LPDP S2 luar negeri 6,5, S3 luar negeri 7,0; Australia Awards 6,5 dengan tiap subtes minimal 6,0; banyak kampus Inggris dan Australia 6,5 (6,0 per subtes), jurusan kompetitif 7,0 atau lebih. Band Writing dan Speaking di sini hanya perkiraan, jadi anggap ini arahan, bukan hasil resmi.';
    return `<h3 class="font-headline text-headline-md">${en ? 'Conclusion for overseas scholarships' : 'Kesimpulan untuk beasiswa luar negeri'}</h3><p class="font-body text-body-lg">${p1}</p><p class="font-body text-body-lg">${p2}</p><p class="font-body text-body-lg">${p3}</p><p class="font-body text-label-sm text-light-on-surface-variant">${foot}</p>`;
  };
  window.scholarFromBands = function (res, el) {
    const b = {}; ['listening', 'reading', 'writing', 'speaking'].forEach(k => { const r = res[k]; if (r != null) b[k] = (typeof r === 'object') ? r.band : r; });
    el.innerHTML = window.scholarNarrative(b, window.LANG || 'id');
    el.hidden = !el.innerHTML;
  };
})();
