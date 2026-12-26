/* Bahasa antarmuka: Indonesia (bawaan) dan English (UK).
   Cara kerja: semua teks program ditulis dalam bahasa Indonesia. Saat English dipilih, teks di layar
   diganti memakai kamus di bawah (kecocokan penuh, pola angka, lalu frasa). Pilihan tersimpan di browser. */
(function () {
  const EXACT = {
    'Info Tes': 'Test Info', 'Tes IELTS di Indonesia': 'IELTS tests in Indonesia',
    'Bahasa': 'Language', 'Indonesia atau Inggris': 'Indonesian or English', 'Terang, gelap, atau ikut sistem': 'Light, dark, or follow system', 'Ukuran tulisan': 'Text size', 'Perkecil': 'Smaller', 'Perbesar': 'Larger', 'Dipakai saat tema gelap': 'Used in dark theme', 'Latar siluet': 'Silhouette backdrop', 'Landmark Inggris dan musimnya': 'British landmarks and the season', 'Gerak latar': 'Backdrop motion', 'Bergerak atau diam': 'Moving or still', 'Sembunyi': 'Hide', 'Bergerak': 'Moving', 'Diam': 'Still', 'Layar penuh': 'Full screen', 'Agar fokus saat tes': 'To stay focused during a test', 'Tes': 'Test', 'Saat sisa 5 menit dan 1 menit': 'At 5 minutes and 1 minute left', 'Terisi otomatis saat tes': 'Filled in automatically', 'AI (opsional)': 'AI (optional)', 'Pemakaian API': 'API usage', 'Hemat, semua fitur, atau mati': 'Saver, all features, or off', 'Nilai otomatis': 'Auto grading', 'Writing dan Speaking': 'Writing and Speaking', 'Key hanya disimpan di browser ini.': 'The key is stored only in this browser.', 'Jangan bagikan file yang berisi key.': 'Do not share files that contain the key.', 'Biaya API ditagih terpisah.': 'API costs are billed separately.', 'Key hanya disimpan di browser ini. Jangan bagikan file yang berisi key. Biaya API ditagih terpisah.': 'The key is stored only in this browser. Do not share files that contain the key. API costs are billed separately.', 'Folder audio': 'Audio folder', 'Diakhiri garis miring': 'End with a slash', 'Folder induk audio': 'Audio root folder', 'Riwayat tes': 'Test history', 'Hapus semua': 'Delete all', 'Pengaturan awal': 'Default settings', 'Tampilan kembali seperti semula': 'Restore the original look',
    'Menu utama': 'Main menu', 'Buka simulator': 'Open simulator', 'Mulai belajar': 'Start learning',
    'Kembali': 'Back', 'Hapus progres': 'Delete progress', 
    'Geser untuk ubah lebar': 'Drag to resize width', 'Geser untuk ubah tinggi': 'Drag to resize height', 'Lebar daftar soal': 'Question list width', 'Lebar panel soal dan jawaban': 'Question and answer panel width', 'Tinggi bar atas': 'Top bar height', 'Tinggi bar bawah': 'Bottom bar height',
    'Ganti tema terang atau gelap': 'Switch between light and dark theme', 'Batal': 'Cancel', 'Nol-kan': 'Reset counter',
    'dibuat oleh : M.Prash': 'made by : M.Prash', 'Tutup': 'Close', 'BGM: Mati': 'BGM: Off', 'BGM: Hidup': 'BGM: On',
    'Spotify (butuh internet)': 'Spotify (needs internet)', 'Pilih playlist cepat': 'Pick a quick playlist',
    'Fokus dan belajar': 'Focus and study', 'Santai dan alam': 'Relax and nature', 'Daftar saya': 'My list',
    'Muat': 'Load', 'Simpan': 'Save', 'Hapus': 'Delete', 'Masuk Spotify': 'Sign in to Spotify', 'Muat ulang pemutar': 'Reload player',
    'Buka penuh di Spotify': 'Open in Spotify', 'Putar penuh (jendela Spotify)': 'Full play (Spotify window)', 'Masuk': 'Sign in',
    'Musik': 'Music', 'Beranda': 'Home', 'Simulator': 'Simulator', 'Belajar': 'Learn', 'Statistik': 'Statistics', 'Tentang': 'About', 'Pengaturan': 'Settings',
    'Musik latar santai (tanpa internet)': 'Relaxing background music (offline)',
    'Buka pemutar musik': 'Open music player', 'Navigasi utama': 'Main navigation', 'Lewati ke isi halaman': 'Skip to page content', 'Pemutar musik': 'Music player',
    'Tempel link playlist/album/lagu Spotify': 'Paste a Spotify playlist/album/track link', 'Nama (opsional)': 'Name (optional)',
    'Audio lengkap saja': 'Complete audio only', 'Audio kurang': 'Audio missing', 'Mode skrip': 'Script mode', 'Perlu API key': 'API key needed',
    'Pusat Simulasi Tes': 'Test Simulation Centre', 'Belajar': 'Learn', 'Simulator Tes': 'Test Simulator', 'Jalur: Academic': 'Track: Academic', 'Jalur: General Training': 'Track: General Training',
    'Simulasi penuh': 'Full simulation', 'Mulai simulasi penuh': 'Start full simulation', 'Ikut simulasi penuh': 'Include in full simulation',
    'Mulai': 'Start', 'Modul simulasi': 'Simulation modules', 'Jalur tes': 'Test track',
    'Simulasi tes lengkap, soal diacak dari beberapa set': 'Complete test simulation, questions shuffled from several sets',
    'Simulasi tes lengkap, soal diacak dari banyak set': 'Complete test simulation, questions shuffled from many sets',
    '3 part, wawancara': '3 parts, interview', 'Mulai di sini': 'Start here',
    'Ekspor': 'Export', 'Impor': 'Import', 'Tampilan': 'Display', 'Ikuti sistem': 'Follow system', 'Normal': 'Normal', 'Besar': 'Large', 'Sangat besar': 'Extra large',
    'Asli': 'Original', 'Redup': 'Dimmed', 'Balik warna': 'Inverted', 'Bunyi peringatan': 'Warning beeps', 'Hidup': 'On', 'Mati': 'Off', 'Tampil': 'Show', 'Sembunyikan': 'Hide',
    'Timer utama tetap tampil.': 'The main timer always stays visible.', 'Semua fitur': 'All features', 'Matikan API': 'Turn API off',
    'Penilaian Writing': 'Writing assessment', 'Wajib butuh AI': 'Needs AI', 'Tanpa API': 'No API', 'Dihitung otomatis di komputer': 'Calculated automatically on this computer',
    'Otomatis': 'Automatic', 'Tunggu klik': 'Wait for click', 'Nol-kan': 'Reset', 'API key Anthropic': 'Anthropic API key', 'Model utama': 'Main model',
    'Folder induk audio (diakhiri garis miring)': 'Audio root folder (end with a slash)', 'Data': 'Data', 'Hapus pilihan audio manual': 'Clear manual audio choices',
    'Kembalikan tampilan bawaan': 'Restore default display', 'Simpan pengaturan': 'Save settings', 'Nama': 'Name', 'Batal': 'Cancel',
    'Semua Soal': 'All Questions', 'Belum dibuka': 'Not opened', 'Belum dijawab': 'Unanswered', 'Sudah dijawab': 'Answered', 'Akhiri tes': 'End test',
    'Sebelumnya': 'Previous', 'Berikutnya': 'Next', 'Jawaban': 'Answer', 'Skor': 'Score', 'Berhenti di sini': 'Stop here', 'Tampilkan:': 'Show:', 'No': 'No.', 'Status': 'Status',
    '(kosong)': '(blank)', 'Salah': 'Wrong', 'Benar': 'Correct', 'Tidak dijawab.': 'Not answered.', 'Jelaskan': 'Explain', 'Task': 'Task',
    '(minimal 150)': '(minimum 150)', '(minimal 250)': '(minimum 250)', 'Penilaian oleh Claude': 'Assessment by Claude', 'Cara gratis:': 'Free way:',
    'Salin prompt': 'Copy prompt', 'Keluar': 'Exit', 'dilewati': 'skipped', 'Langkah berikutnya:': 'Next steps:', 'Overall': 'Overall', 'Detail': 'Details',
    'Salin prompt penilaian': 'Copy assessment prompt', 'Tes penuh · Academic': 'Full test · Academic', 'Tes penuh · General Training': 'Full test · General Training',
    '(dari ': '(from ', ' subtes)': ' subtests)', 'atas nama ': 'for ', 'dan ': 'and ', 'dari ': 'from ', 'kata (Task 1), ': 'words (Task 1), ', 'kata (Task 2)': 'words (Task 2)',
    '(pilih file audio)': '(choose audio file)', '(soal': '(questions', '(tidak dikerjakan)': '(not attempted)', 'tidak dinilai': 'not assessed',
    'API hanya dipakai di tempat yang memang butuh AI. Sisanya gratis dan berjalan di komputer Anda.': 'The API is only used where AI is really needed. Everything else is free and runs on your computer.',
    'API key belum diisi (menu Pengaturan). Tombol Salin menyalin pertanyaan plus materi, tinggal tempel di chat Claude biasa, gratis.': 'No API key yet (Settings menu). The Copy button copies your question plus the lesson; paste it into a normal Claude chat, for free.',
    'API key belum diisi.': 'No API key yet.', 'API key dan audio': 'API key and audio', 'API key tersimpan': 'API key saved',
    'API key dan model hanya dipakai untuk penilaian otomatis Writing dan examiner dinamis Speaking. Boleh dikosongkan; fitur gratis (salin prompt) tetap berjalan.': 'The API key and model are only used for automatic Writing assessment and the dynamic Speaking examiner. You may leave them empty; the free features (copy prompt) still work.',
    'Acak paket Listening ini': 'Shuffle this Listening set', 'Acak paket Reading ini': 'Shuffle this Reading set', 'Acak paket Speaking ini': 'Shuffle this Speaking set', 'Acak paket Writing ini': 'Shuffle this Writing set',
    'Acak ulang semua': 'Shuffle everything again', 'Daftar soal': 'Question list', 'Halaman soal': 'Question pages', 'Nama peserta': 'Participant name', 'Tandai untuk ditinjau': 'Mark for review',
    'Tulis jawaban Task 1 di sini': 'Write your Task 1 answer here', 'Tulis jawaban Task 2 di sini': 'Write your Task 2 answer here', 'Tutup/buka daftar soal': 'Close/open question list',
    'Penilaian otomatis dimatikan di versi online.': 'Automatic assessment is turned off in the online version.', 'Dimatikan di versi online.': 'Turned off in the online version.', 'Tanya langsung ke Claude dimatikan di versi online. Pakai tombol Salin, lalu tempel ke chat Claude.': 'Asking Claude directly is turned off in the online version. Use the Copy button, then paste it into a Claude chat.',
    'Aktif setelah API key diisi di Pengaturan.': 'Active once an API key is entered in Settings.',
    'Anda mengobrol dengan "examiner" lewat teks: Part 1 (pertanyaan umum), Part 2 (kartu topik, 1 menit persiapan), dan Part 3 (diskusi).': 'You chat with the "examiner" by text: Part 1 (general questions), Part 2 (topic card, 1 minute of preparation) and Part 3 (discussion).',
    'Audio terverifikasi dengan isi rekaman': 'Audio verified against the recording content', 'Band': 'Band', 'Band dari Claude': 'Band from Claude',
    'Belajar': 'Learn', 'Belum ada riwayat. Kerjakan satu tes dulu, hasilnya akan tersimpan otomatis di sini.': 'No history yet. Take a test first and the result will be saved here automatically.',
    'Beri 5 soal latihan': 'Give me 5 practice questions', 'Berlaku langsung dan diingat di browser ini.': 'Applies immediately and is remembered in this browser.',
    'Browser ini tidak bisa menyalin otomatis.': 'This browser cannot copy automatically.',
    'Catatan dan penjelasan': 'Notes and explanation', 'Cek bagian teks atau rekaman yang menjawab soal ini; jawaban harus persis seperti yang tertulis.': 'Check the part of the text or recording that answers this question; the answer must match exactly what is written.',
    'Cek gambar halaman soal': 'Check the question page images',
    'Contoh: "Jelaskan lagi dengan contoh lain", "Beri 5 soal latihan", atau "Koreksi kalimat saya: ..."': 'Example: "Explain again with another example", "Give me 5 practice questions", or "Correct my sentence: ..."',
    'Dengarkan setiap rekaman sekali saja seperti tes asli. Waktu tes sudah termasuk waktu memindahkan jawaban.': 'Listen to each recording only once, like the real test. The test time already includes time to transfer your answers.',
    'Dengarkan setiap rekaman sekali saja. Waktu tes sudah termasuk waktu memindahkan jawaban.': 'Listen to each recording only once. The test time already includes time to transfer your answers.',
    'Dibuat oleh Muhammad Prasha Risfi Silitonga, seorang peneliti dan akademisi.': 'Made by Muhammad Prasha Risfi Silitonga, a researcher and academic.', 'Lisensi: MIT. Kode ini bebas dipakai dan diubah dengan mencantumkan hak cipta penulis. Soal latihan resmi IELTS atau Cambridge tidak disertakan.': 'License: MIT. The code is free to use and modify as long as the author\'s copyright notice is kept. Official IELTS or Cambridge practice material is not included.',
    'Dijawab dan ditandai': 'Answered and marked', 'Ditandai untuk ditinjau': 'Marked for review',
    'Dua bunyi saat sisa 5 menit, tiga bunyi saat sisa 1 menit.': 'Two beeps with 5 minutes left, three beeps with 1 minute left.',
    'Editor dengan hitung kata, timer, dan prompt penilaian untuk Claude.': 'Editor with word count, timer and an assessment prompt for Claude.',
    'Examiner dan penilaian Speaking': 'Speaking examiner and assessment', 'Examiner dinamis dengan pertanyaan lanjutan alami.': 'Dynamic examiner with natural follow-up questions.',
    'File audio section ini tidak ada. Pilih manual kalau Anda punya.': 'The audio file for this section is missing. Choose one manually if you have it.',
    'File riwayat tidak valid.': 'The history file is not valid.', 'Fondasi untuk semua subtes': 'The foundation for every subtest',
    'Format tes, cara band dihitung, dan rencana belajar': 'Test format, how bands are calculated, and a study plan',
    'Gambar halaman buku berlatar putih. "Redup" mengurangi silau, "Balik warna" membuatnya gelap (grafik dan foto ikut terbalik).': 'Book page images have a white background. "Dimmed" reduces glare; "Inverted" makes them dark (graphs and photos are inverted too).',
    'Gambar halaman tidak ditemukan: ': 'Page image not found: ', 'Gelap': 'Dark', 'Terang': 'Light', 'Tema': 'Theme', 'Grammar dan Kosakata': 'Grammar and Vocabulary',
    'Gratis (salin prompt)': 'Free (copy prompt)', 'Halaman soal saat tema gelap': 'Question pages in dark theme', 'Halaman soal tidak tersedia.': 'Question pages are not available.',
    'Halaman teks asli di kiri dan lembar jawaban di kanan, seperti tes di kertas.': 'The original text pages are on the left and the answer sheet on the right, like the paper test.',
    'Hampir benar, periksa ejaan atau bentuk kata (jamak, akhiran).': 'Almost correct, check the spelling or word form (plural, ending).',
    'Hanya jalan bila API key diisi. Satu hasil dinilai sekali saja.': 'Only runs when an API key is entered. Each result is assessed only once.',
    'Hapus SEMUA riwayat percobaan? Ini tidak bisa dibatalkan. Ekspor dulu di menu Statistik bila perlu.': 'Delete ALL attempt history? This cannot be undone. Export it first in the Statistics menu if needed.',
    'Hapus percobaan ini dari riwayat?': 'Delete this attempt from the history?', 'Hapus semua riwayat tes': 'Delete all test history', 'Hasil': 'Result',
    'Hemat API': 'Save API', 'Hemat otomatis': 'Automatic saving', 'Hemat otomatis: API hanya untuk Writing dan Speaking. Fitur lain memakai tombol Salin prompt (gratis).': 'Automatic saving: the API is only used for Writing and Speaking. Other features use the Copy prompt button (free).',
    'Isi API key di Pengaturan untuk penilaian otomatis.': 'Enter an API key in Settings for automatic assessment.', 'Isi nama dulu.': 'Enter a name first.',
    'Jawab sesuai batas jumlah kata pada petunjuk. Teks bacaan ada di kiri, jawaban di kanan.': 'Answer within the word limit in the instructions. The reading text is on the left, the answers on the right.',
    'Jawaban Anda': 'Your answer', 'Jawaban tersimpan di riwayat. Setelah Claude menilai, isi band-nya di menu Statistik (Detail percobaan) agar masuk grafik.': 'Your answer is saved in the history. After Claude assesses it, enter the band in the Statistics menu (attempt details) so it appears in the chart.',
    'Jelaskan lagi dengan contoh lain': 'Explain again with another example', 'Jelaskan semua yang salah di sini': 'Explain everything wrong here',
    'Jendela diblokir browser. Izinkan pop-up untuk halaman ini, lalu coba lagi.': 'The window was blocked by the browser. Allow pop-ups for this page, then try again.',
    'Jumlah giliran bicara Anda:': 'Number of your speaking turns:', 'Keluar dari tes ini? Jawaban yang belum dinilai akan hilang.': 'Leave this test? Answers that have not been assessed will be lost.',
    'Keluar tanpa menilai': 'Exit without assessing', 'Kembali ke beranda': 'Back to home', 'Kembali ke detail percobaan': 'Back to attempt details', 'Kembali ke statistik': 'Back to statistics',
    'Kesimpulan untuk beasiswa luar negeri': 'Conclusion for overseas scholarships',
    'Key hanya disimpan selama tab ini terbuka, lalu hilang saat tab ditutup, jadi isi ulang tiap kali memakai. Di versi online (alamat github.io), sebaiknya jangan isi key milik Anda; unduh salinan ke komputer dan jalankan dari sana. Biaya API ditagih terpisah dari langganan Claude, sesuai jumlah teks yang dikirim dan diterima. Penilaian Writing dan percakapan Speaking memakai kredit paling banyak. Pasang batas pengeluaran bulanan (spend limit) di console.anthropic.com, menu Settings, bagian Limits, dan isi kredit secukupnya.': 'The key is kept only while this tab stays open and disappears when you close it, so enter it again each time. On the online version (github.io address), better not to enter your own key; download a copy and run it from your computer. API usage is billed separately from a Claude subscription, based on the amount of text sent and received. Writing marking and Speaking conversation use the most credit. Set a monthly spend limit at console.anthropic.com, under Settings, then Limits, and add only as much credit as you need.',
    'Key hanya disimpan selama tab ini terbuka, lalu hilang saat tab ditutup, jadi isi ulang tiap kali memakai. Di versi online (alamat github.io), sebaiknya jangan isi key milik Anda; unduh salinan ke komputer dan jalankan dari sana.': 'The key is kept only while this tab stays open and disappears when you close it, so enter it again each time. On the online version (github.io address), better not to enter your own key; download a copy and run it from your computer.',
    'Key disimpan di browser komputer ini saja. Pakai hanya di komputer pribadi, dan jangan bagikan file ini setelah key diisi.': 'The key is stored only in this computer\'s browser. Use it only on a personal computer, and do not share this file after entering the key.',
    'Khusus hasil tes simulasi: riwayat, grafik band, kunci dan pembahasan': 'For simulated test results only: history, band chart, answer key and explanations',
    'Kosongkan untuk memakai model utama di bawah. Penilaian Writing tetap memakai model utama.': 'Leave empty to use the main model below. Writing assessment always uses the main model.',
    'Kunci': 'Key', 'Kunci sudah ada tanpa AI': 'Answer keys are included, no AI needed', 'Lanjut ke ': 'Continue to ', 'Lembar jawaban': 'Answer sheet',
    'Lihat halaman soal': 'View question pages', 'Lihat kunci jawaban dan pembahasan': 'View answer key and explanations', 'Lihat ringkasan tes': 'View test summary',
    'Link Spotify tidak dikenali. Contoh: https://open.spotify.com/playlist/...': 'Spotify link not recognised. Example: https://open.spotify.com/playlist/...',
    'Listening hanya dari paket yang audionya lengkap': 'Listening only from sets with complete audio', 'Materi sudah tertulis': 'Lessons are written out',
    'Tips dan trik': 'Tips and tricks', 'Tanya Claude tentang topik ini': 'Ask Claude about this topic', 'Materi, kuis mini, dan tanya Claude': 'Lessons, mini quizzes and ask Claude', 'Materi, teori, contoh, dan kuis mini per subtes. Bisa bertanya langsung ke Claude tentang materi yang sedang dibaca.': 'Lessons, theory, examples and mini quizzes for each subtest. You can ask Claude directly about the lesson you are reading.',
    'Cara menjawab': 'How to answer', 'Ketik': 'Type', 'Bicara lewat mikrofon': 'Speak with the microphone', 'Mulai bicara': 'Start speaking', 'Berhenti': 'Stop',
    'Anda mengetik jawaban.': 'You type your answers.',
    'Suara Anda diubah jadi teks di kotak jawaban. Perlu internet dan izin mikrofon. Periksa teksnya, lalu tekan Kirim.': 'Your voice is turned into text in the answer box. It needs internet and microphone permission. Check the text, then press Send.',
    'Peramban ini tidak mendukung pengenal suara. Pakai Chrome atau Edge untuk mode mikrofon.': 'This browser does not support speech recognition. Use Chrome or Edge for microphone mode.',
    'Mendengarkan... bicara dalam bahasa Inggris.': 'Listening... speak in English.',
    'Izin mikrofon ditolak. Izinkan mikrofon di peramban lalu coba lagi.': 'Microphone permission was denied. Allow the microphone in the browser and try again.',
    'Pengenal suara butuh internet.': 'Speech recognition needs internet.',
    'Mode': 'Mode', 'Mode Claude API': 'Claude API mode', 'Mode skrip (gratis)': 'Script mode (free)', 'Model hemat untuk percakapan (examiner Speaking, tanya Belajar)': 'Economy model for conversation (Speaking examiner, Learn questions)',
    'Modul dikerjakan berurutan: Listening, Reading, Writing, Speaking. Jika Anda tidak puas dengan paket terpilih, tekan tombol acak di tiap kartu atau acak ulang semuanya.': 'Modules are taken in order: Listening, Reading, Writing, Speaking. If you are not happy with a chosen set, press the shuffle button on each card or shuffle everything again.',
    'Mulai satu tes lengkap (4 modul)': 'Start one complete test (4 modules)', 'Mulai tes': 'Start test',
    'Nama dipakai untuk riwayat dan statistik. Tanggal dan jam mulai dicatat otomatis begitu tes dimulai.': 'The name is used for history and statistics. The date and start time are recorded automatically when the test begins.',
    'Nama peserta bawaan': 'Default participant name', 'Nilai Listening dan Reading, band, statistik': 'Listening and Reading scores, bands, statistics',
    'Nilai Writing dan Speaking otomatis begitu tes selesai': 'Assess Writing and Speaking automatically when the test ends', 'Overall Band Score (dari 4 subtes)': 'Overall Band Score (from 4 subtests)',
    'Paket': 'Set', 'Paket soal': 'Question sets', 'Paket terpilih': 'Selected set', 'Part 2 · bicara 1 sampai 2 menit': 'Part 2 · speak for 1 to 2 minutes',
    'Pasangan audio ini dugaan dari pola penomoran file; ganti di samping jika tidak cocok.': 'This audio pairing is a guess from the file numbering; change it beside if it does not match.',
    'Pemutar kecil di atas sering hanya memutar cuplikan 30 detik jika Anda belum masuk. Untuk lagu penuh: tekan Masuk, login ke Spotify, lalu tekan Putar penuh. Jendela Spotify kecil akan terbuka dan bisa dibiarkan di samping tes. Akun gratis memutar acak dengan iklan; Premium bebas iklan.': 'The small player above often plays only a 30-second preview if you are not signed in. For full songs: press Sign in, log in to Spotify, then press Full play. A small Spotify window opens and can stay beside the test. Free accounts play shuffled with ads; Premium is ad-free.',
    'Lagu hanya cuplikan 30 detik kalau Anda belum masuk Spotify di browser ini. Tekan Masuk Spotify, login di tab baru, lalu Muat ulang pemutar. Jika masih cuplikan, browser Anda mungkin memblokir cookie pihak ketiga (mode penyamaran atau Brave); izinkan untuk halaman ini, atau pakai Buka penuh di Spotify.': 'Songs are only 30-second previews if you are not signed in to Spotify in this browser. Press Sign in to Spotify, log in in a new tab, then Reload player. If it is still a preview, your browser may block third-party cookies (incognito mode or Brave); allow them for this page, or use Open in Spotify.',
    'Setelah masuk di tab Spotify, kembali ke sini dan tekan "Muat ulang pemutar".': 'After signing in on the Spotify tab, come back here and press "Reload player".',
    'Pengaturan': 'Settings', 'Penjelasan soal Listening dan Reading': 'Explanations for Listening and Reading questions',
    'Perkiraan band Listening (tabel konversi perkiraan, bukan resmi). Waktu pengerjaan 0 menit 1 dtk.': 'Estimated Listening band (approximate conversion table, not official).',
    'Pertanyaan terstruktur dari bank soal Anda, tanpa API key.': 'Structured questions from your question bank, no API key needed.',
    'Petunjuk waktu per bagian (kotak putus-putus)': 'Time hints per section (dashed boxes)', 'Pilih dulu item dari "Daftar saya" yang mau dihapus.': 'First choose the item from "My list" to delete.',
    'Pilih playlist atau tempel link dulu.': 'Choose a playlist or paste a link first.', 'Pilih simulator atau belajar': 'Choose the simulator or learning',
    'Pilih subtes. Di dalamnya ada teori, contoh, kuis mini, dan kolom tanya jawab dengan Claude.': 'Choose a subtest. Inside you will find theory, examples, tips and tricks, mini quizzes, links to the source books in your folder, and a Q&A box with Claude.',
    'Pilihan tema dan sakelar tersimpan langsung; tombol ini untuk isian teks (key, model, folder, nama).': 'Theme choices and switches are saved at once; this button is for text fields (key, model, folder, name).',
    'Pindahkan jawaban · ': 'Transfer answers · ', 'Prompt penjelasan tersalin. Tempel ke chat Claude dan lampirkan gambar halaman soal (buka "Lihat halaman soal").': 'The explanation prompt is copied. Paste it into a Claude chat and attach the question page images (open "View question pages").',
    'Rekaman percakapan dan monolog dengan penilaian otomatis dari Answer Key.': 'Conversation and monologue recordings, marked automatically from the Answer Key.',
    'Ringkasan tes dan perkiraan band': 'Test summary and estimated band', 'Riwayat tes disimpan di browser ini. Untuk memindah ke komputer lain, pakai Ekspor dan Impor di menu Statistik.': 'Test history is stored in this browser. To move it to another computer, use Export and Import in the Statistics menu.',
    'Saat tes': 'During the test', 'Salin manual dari kotak di bawah.': 'Copy manually from the box below.', 'Salin manual dengan Ctrl+C.': 'Copy manually with Ctrl+C.',
    'Salin manual tidak tersedia di browser ini.': 'Manual copy is not available in this browser.', 'Salin manual: gagal mengakses clipboard.': 'Manual copy: could not access the clipboard.',
    'Sebagian audio tidak ada': 'Some audio is missing', 'Satu tes lengkap Listening, Reading, Writing, dan Speaking. Soal diacak dari bank soal yang Anda isi sendiri, dinilai otomatis, dengan perkiraan band.': 'One complete Listening, Reading, Writing and Speaking test. Questions are shuffled from the question bank you provide and marked automatically, with an estimated band.',
    'Satu tes, empat modul. Tiap modul diambil acak dari set soal yang berbeda, otomatis.': 'One test, four modules. Each module is drawn at random from a different question set, automatically.',
    'Selesai dan nilai': 'Finish and assess', 'Akhiri dan nilai': 'End and assess', 'Semua nama': 'All names', 'Semua soal di bagian ini sudah benar.': 'All questions in this section are correct.',
    'Alat latihan independen. Tidak berafiliasi dengan IELTS, British Council, IDP, atau Cambridge.': 'Independent practice tool. Not affiliated with IELTS, the British Council, IDP, or Cambridge.',
    'Alat latihan mandiri untuk persiapan tes IELTS. Berjalan di browser, tanpa akun, dengan soal demo buatan sendiri.': 'A self-study practice tool for IELTS preparation. Runs in the browser, no account needed, with original demo questions.',
    '1. Pilih modul.': '1. Choose a module.', 'Listening, Reading, Writing, atau Speaking, satu per satu atau satu tes penuh.': 'Listening, Reading, Writing or Speaking, one by one or as a full test.',
    '2. Kerjakan dengan timer.': '2. Work against the timer.', 'Suasananya dibuat mirip tes asli, termasuk lembar jawaban.': 'The setup resembles the real test, including the answer sheet.',
    '3. Lihat hasilnya.': '3. See the result.', 'Perkiraan band, kunci jawaban, dan pembahasan untuk soal yang salah.': 'Estimated band, answer key, and explanations for the questions you missed.',
    'Dinonaktifkan di versi web publik': 'Disabled in the public web version', 'Fitur AI tidak tersedia di versi github.io demi keamanan kunci Anda. Unduh repo ini dan buka index.html di komputer untuk memakainya.': 'AI features are not available on github.io to keep your key safe. Download this repository and open index.html on your computer to use them.',
    'Siapa yang mengerjakan?': 'Who is taking the test?', 'Simulasi baru, soal diacak ulang': 'New simulation, questions reshuffled', 'Simulator Tes': 'Test Simulator',
    'Simulator ini lahir dari kegelisahan Prasha saat mulai menyiapkan diri untuk tes IELTS. Kursus dan tes percobaan berbayar tidak murah, sementara ia ingin tetap berlatih serius dan hemat. Maka ia mencoba berlatih sendiri di rumah dan merakit ruang latihan yang terasa seperti tes sungguhan, lengkap dengan soal, audio, pengatur waktu, dan perkiraan nilai.': 'This simulator was born from Prasha\'s worries when he started preparing for the IELTS test. Paid courses and mock tests are not cheap, while he wanted to practise seriously and economically. So he practised on his own at home and built a practice room that feels like the real test, complete with questions, audio, a timer and estimated scores.',
    'Tujuannya sederhana: untuk belajar. Simulator ini membantu Anda membiasakan diri dengan bentuk tes, melihat bagian mana yang masih lemah, dan mengukur kemajuan dari waktu ke waktu. Hasilnya tidak resmi, karena band Listening dan Reading dihitung dari tabel konversi umum dan penilaian Writing serta Speaking oleh AI hanya perkiraan. Untuk skor resmi, tetap ikuti tes di penyelenggara IELTS.': 'The purpose is simple: to learn. This simulator helps you get used to the test format, see which parts are still weak, and track your progress over time. The results are unofficial: Listening and Reading bands come from a general conversion table, and the AI assessment of Writing and Speaking is only an estimate. For an official score, take the test with an official IELTS provider.',
    'Speaking 11 sampai 14 menit': 'Speaking 11 to 14 minutes', 'Speaking sekitar 11 sampai 14 menit. Part 2: 1 menit persiapan lalu bicara 1 sampai 2 menit.': 'Speaking takes about 11 to 14 minutes. Part 2: 1 minute of preparation, then speak for 1 to 2 minutes.',
    'Speaking selesai': 'Speaking finished', 'Writing selesai': 'Writing finished', 'Statistik dan riwayat': 'Statistics and history', 'Subtes': 'Subtest', 'Sumber di folder Anda': 'Sources in your folder',
    'Tanya Claude di Belajar': 'Ask Claude in Learn', 'Tanya Claude tentang topik ini': 'Ask Claude about this topic',
    'Tanya jawab Part 1, kartu topik Part 2, dan diskusi Part 3 lewat chat teks.': 'Part 1 Q&A, Part 2 topic card and Part 3 discussion through a text chat.',
    'Tanya langsung ke Claude tidak aktif (API key kosong atau mode hemat). Pakai tombol Salin, atau isi API key di Pengaturan.': 'Asking Claude directly is off (no API key or saving mode). Use the Copy button, or enter an API key in Settings.',
    'Tanpa nama': 'No name', 'Task 1 (grafik atau surat) dan Task 2 (esai)': 'Task 1 (graph or letter) and Task 2 (essay)',
    'Tema, tes, hemat API, dan data': 'Theme, test, API saving and data', 'Tempel dulu link Spotify yang valid (playlist, album, lagu, atau podcast).': 'First paste a valid Spotify link (playlist, album, track or podcast).',
    'Tentang Simulasi': 'About the Simulation', 'Terhubung ke API Anda. Tiap pertanyaan memakai sedikit kredit.': 'Connected to your API. Each question uses a little credit.',
    'Tujuan simulator dan pembuatnya': 'Purpose of the simulator and its maker', 'Tulis pertanyaan Anda...': 'Write your question...',
    'Alamat folder induk file audio Anda.': 'Parent folder address of your audio files.', 'Ukuran huruf dan tampilan': 'Font size and display',
    'Untuk Task 1 bergrafik, lampirkan gambar soalnya ke chat Claude:': 'For a Task 1 with a graph, attach the question image to the Claude chat:',
    'Task 1 sekitar sepertiga waktu, Task 2 sisanya (bobot Task 2 dua kali lipat).': 'Task 1 takes about a third of the time, Task 2 the rest (Task 2 counts double).', 'Sesuai paket soal': 'Depends on the paper',
    'berada satu folder dengan file ini.': 'is in the same folder as this file.', 'dari': 'from', 'file': 'file', 'kata': 'words', 'kata)': 'words)', 'soal': 'questions',
    'klik Salin prompt, lalu tempel ke chat Claude. Claude akan menilai dan menjelaskan dalam bahasa Indonesia.': 'click Copy prompt, then paste it into a Claude chat. Claude will assess and explain.',
    'menit, minimal': 'minutes, at least', 'prompt sudah disalin. ': 'the prompt is copied. ', 'sekitar 20 menit, minimal 150 kata': 'about 20 minutes, at least 150 words', 'sekitar 40 menit, minimal 250 kata': 'about 40 minutes, at least 250 words',
    'tidak ditemukan. Letakkan di folder yang sama.': 'was not found. Put it in the same folder.', 'tidak ditemukan. Pastikan': 'was not found. Make sure', 'tidak ada di data.js saat ini.': 'is not in data.js at the moment.',
    'Akhiri speaking dan lanjut ke penilaian?': 'End speaking and continue to assessment?', 'Selesaikan sekarang?': 'Finish now?',
    'Tersimpan di Daftar saya.': 'Saved in My list.', 'Tersalin. Tempel di chat Claude.': 'Copied. Paste it into a Claude chat.', 'Prompt tersalin. Tempel ke chat Claude.': 'Prompt copied. Paste it into a Claude chat.',
    'Tidak bisa menyalin.': 'Could not copy.', 'Pilih minimal satu modul.': 'Choose at least one module.', 'Gagal: ': 'Failed: ', 'Menilai...': 'Assessing...',
    'Kamu': 'You', 'Nilai otomatis (API)': 'Assess automatically (API)', 'Kirim': 'Send', 'Salin': 'Copy', 'Semua subtes': 'All subtests', 'Contoh': 'Example', 'Cek pemahaman': 'Check your understanding',
    'Topik': 'Topics', 'Mulai simulasi': 'Start simulation', 'Acak': 'Shuffle', 'Mulai tes ini': 'Start this test', 'Aktif': 'Active', 'Tidak aktif': 'Off', 'Lanjutkan': 'Continue',
    'Sementara': 'Provisional', 'Waktu habis': 'Time is up', 'Sisa waktu': 'Time left', 'Selesai': 'Finished', 'Tutup panel': 'Close panel'
  };
  const RX = [
    [/^(\d+) paket$/, '$1 sets'], [/^(\d+) topik, (\d+) sumber$/, '$1 topics, $2 sources'], [/^(\d+) topik$/, '$1 topics'],
    [/^(\d+) kata$/, '$1 words'], [/^Task (\d) \((\d+) kata\)$/, 'Task $1 ($2 words)'],
    [/^(\d+) percobaan\. (.*)$/, '$1 attempts. Writing and Speaking bands also appear after you enter them in Details.'],
    [/^\(dari (\d+) subtes\)$/, '(from $1 subtests)'], [/^(.*?) \(dari (\d+) subtes\)$/, '$1 (from $2 subtests)'],
    [/^Sementara, baru (\d+) subtes terisi$/, 'Provisional, only $1 subtests filled in'],
    [/^Belum dijawab: (\d+)\. Ditandai untuk ditinjau: (\d+)\.$/, 'Unanswered: $1. Marked for review: $2.'],
    [/^Akhiri dan kirim jawaban\?\nBelum dijawab: (\d+)\. Ditandai untuk ditinjau: (\d+)\.$/, 'End and submit your answers?\nUnanswered: $1. Marked for review: $2.'],
    [/^(Semua|Salah|Kosong) \((\d+)\)$/, (m, a, n) => ({ Semua: 'All', Salah: 'Wrong', Kosong: 'Blank' }[a]) + ' (' + n + ')'],
    [/^(Section|Passage) (\d+) \(soal (\d+)-(\d+)\)$/, '$1 $2 (questions $3-$4)'], [/^(Section|Passage) (\d+) \(soal (\d+)-(\d+)\)/, '$1 $2 (questions $3-$4)'],
    [/^soal (\d+)-(\d+)$/, 'questions $1-$2'], [/^(.*) soal (\d+)-(\d+)$/, '$1 questions $2-$3'],
    [/^(Passage \d+) · saran (.*)$/, '$1 · suggested $2'], [/^(Task \d+) · saran (.*)$/, '$1 · suggested $2'], [/^Dengar rekaman · sisa (.*)$/, 'Listen to the recording · $1 left'],
    [/^rata-rata · terbaik (.*) · (\d+)x$/, 'average · best $1 · $2x'],
    [/^urutan bebas dg no (\d+)$/, 'any order, with no. $1'], [/^(.+) \(urutan bebas\)$/, '$1 (any order)'], [/^(.+) \(urutan bebas\)/, '$1 (any order)'],
    [/^Lanjut ke (.+)$/, 'Continue to $1'], [/^Mulai satu tes lengkap \((.*)$/, 'Start one complete test ($1'],
    [/^Acak paket (.+) ini$/, 'Shuffle this $1 set'],
    [/^(.*): Hasil dan pembahasan$/, '$1: Results and explanations'],
    [/^Pemakaian tercatat:$/, 'Recorded usage:'], [/^panggilan, (\d+) token masuk, (\d+) token keluar\.$/, 'calls, $1 input tokens, $2 output tokens.']
  ];
  const DAY = { Sen: 'Mon', Sel: 'Tue', Rab: 'Wed', Kam: 'Thu', Jum: 'Fri', Sab: 'Sat', Min: 'Sun' };
  const MON = { Jan: 'Jan', Feb: 'Feb', Mar: 'Mar', Apr: 'Apr', Mei: 'May', Jun: 'Jun', Jul: 'Jul', Agu: 'Aug', Ags: 'Aug', Sep: 'Sep', Okt: 'Oct', Nov: 'Nov', Des: 'Dec' };
  const PHR = [
    [/\bmenit\b/g, 'min'], [/\bdtk\b/g, 'sec'], [/\bdetik\b/g, 'seconds'], [/\bpercobaan\b/g, 'attempts'],
    [/^Benar\. /, 'Correct. '], [/^Belum tepat\. /, 'Not quite. '], [/^Hasil dan pembahasan/, 'Results and explanations'],
    [/\b(\d+) bagian\b/g, '$1 sections'], [/^Gambar halaman tidak ditemukan: (.+?)\. Salin folder "pages" lengkap (?:atau|or) file (\S+?\.js) ke folder simulator ini\.$/, 'Page image not found: $1. Copy the complete "pages" folder or the file $2 into this simulator folder.'], [/\bMulai (Sen|Sel|Rab|Kam|Jum|Sab|Min)\b/g, 'Started $1'], [/\bTes penuh\b/g, 'Full test'], [/\bTes sebagian\b/g, 'Partial test'], [/\bTes tunggal\b/g, 'Single test'],
    [/\bperkiraan\b/gi, 'estimated'], [/\bsubtes\b/g, 'subtests'], [/\bsoal\b/g, 'questions'], [/\bkata\b/g, 'words'], [/\bdari\b/g, 'from'], [/\bdan\b/g, 'and'], [/\batau\b/g, 'or'],
    [/\bsaran\b/g, 'suggested'], [/\bsisa\b/g, 'left'], [/ · terbaik /g, ' · best '], [/\brata-rata\b/g, 'average'], [/\bKembali\b/g, 'Back'], [/\bBatal\b/g, 'Cancel']
  ];
  function dateFix(s) {
    return s.replace(/\b(Sen|Sel|Rab|Kam|Jum|Sab|Min)(, \d)/g, (m, d, r) => DAY[d] + r).replace(/(\d) (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Ags|Sep|Okt|Nov|Des)\b/g, (m, n, mo) => n + ' ' + MON[mo])
            .replace(/(\d)\.(\d\d)\b(?=$|\D)/g, (m, h, mi) => m);
  }
  const ID_HINT = /[A-Za-z]/;
  function tr(str) {
    if (!str || !ID_HINT.test(str)) return str;
    const lead = str.match(/^\s*/)[0], trail = str.match(/\s*$/)[0]; let core = str.trim(); if (!core) return str;
    const flat = core.replace(/[ \t]+/g, ' ');
    if (EXACT[flat] !== undefined) return lead + EXACT[flat] + trail;
    if (EXACT[str] !== undefined) return EXACT[str];
    for (const [re, rep] of RX) { if (re.test(flat)) { const out = flat.replace(re, rep); return lead + dateFix(out) + trail; } }
    // frasa per kalimat
    let out = flat; let changed = false;
    // pecah menurut kalimat dan cek kamus
    out = out.replace(/[^.!?\n]+[.!?]?\s*/g, seg => { const k = seg.trim(); if (EXACT[k] !== undefined) { changed = true; return EXACT[k] + ' '; } return seg; });
    for (const [re, rep] of PHR) { const o = out.replace(re, rep); if (o !== out) { out = o; changed = true; } }
    out = dateFix(out);
    return changed || out !== flat ? lead + out.trim() + trail : str;
  }
  window.trUI = tr;

  const store = { get() { try { return localStorage.getItem('ieltsLang'); } catch (_) { return null; } }, set(v) { try { localStorage.setItem('ieltsLang', v); } catch (_) {} } };
  window.LANG = store.get() === 'en' ? 'en' : 'id';
  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt', 'data-tip'];
  const origT = new WeakMap(), origA = new WeakMap();
  let busy = false;
  function skip(el) { return !el || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(el.tagName) || (el.closest && el.closest('[data-notr]')); }
  function doText(n) {
    const p = n.parentElement; if (skip(p)) return;
    const cur = n.nodeValue; const o = origT.get(n);
    if (window.LANG === 'en') {
      if (o && cur === o.t) return; // sudah diterjemahkan
      const t = tr(cur); if (t !== cur) { origT.set(n, { o: cur, t }); n.nodeValue = t; } else origT.delete(n);
    } else if (o && cur === o.t) { n.nodeValue = o.o; origT.delete(n); }
  }
  function doAttrs(el) {
    if (!el || /^(SCRIPT|STYLE)$/.test(el.tagName) || (el.closest && el.closest('[data-notr]'))) return; let rec = origA.get(el);
    ATTRS.forEach(a => {
      const v = el.getAttribute && el.getAttribute(a); if (v == null) return; rec = rec || {}; const r = rec[a];
      if (window.LANG === 'en') { if (r && v === r.t) return; const t = tr(v); if (t !== v) { rec[a] = { o: v, t }; el.setAttribute(a, t); } else delete rec[a]; }
      else if (r && v === r.t) { el.setAttribute(a, r.o); delete rec[a]; }
    });
    if (rec) origA.set(el, rec);
  }
  function walk(root) {
    if (!root) return; busy = true;
    try {
      if (root.nodeType === 3) doText(root);
      else if (root.nodeType === 1) {
        doAttrs(root); const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
      }
    } finally { busy = false; }
  }
  let pending = new Set(), timer = null;
  function flush() { timer = null; const items = [...pending]; pending.clear(); window.LANG === 'en' ? items.forEach(walk) : null; }
  const mo = new MutationObserver(ms => {
    if (busy) return; if (window.LANG !== 'en') return;
    ms.forEach(m => { if (m.type === 'childList') m.addedNodes.forEach(n => pending.add(n)); else if (m.type === 'characterData') pending.add(m.target); else if (m.type === 'attributes') pending.add(m.target); });
    if (!timer) timer = setTimeout(flush, 15);
  });
  function refreshAll() { walk(document.body); document.title = window.LANG === 'en' ? 'Prash English Test Simulator' : (document.__t0 || document.title); }
  window.setLang = function (l) {
    window.LANG = l === 'en' ? 'en' : 'id'; store.set(window.LANG); document.documentElement.lang = window.LANG === 'en' ? 'en-GB' : 'id';
    ['id', 'en'].forEach(x => { const b = document.getElementById('lang-' + x); if (b) { b.classList.toggle('on', x === window.LANG); b.setAttribute('aria-pressed', x === window.LANG); } });
    if (window.LANG === 'id') { walk(document.body); }
    // halaman Belajar dan kesimpulan dibuat ulang dengan bahasa baru
    try { if (typeof LS !== 'undefined' && LS && document.getElementById('learn-root') && typeof learn === 'function') learn(LS.sub, LS.topic); } catch (_) {}
    if (window._narrRefresh) { try { window._narrRefresh(); } catch (_) {} }
    refreshAll();
  };
  // terjemahkan alert, confirm, prompt
  ['alert', 'confirm', 'prompt'].forEach(f => { const o = window[f].bind(window); window[f] = function (m, d) { return f === 'prompt' ? o(window.LANG === 'en' ? tr(String(m)) : m, d) : o(window.LANG === 'en' ? tr(String(m)) : m); }; });
  function init() {
    document.__t0 = document.title;
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    window.setLang(window.LANG);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
