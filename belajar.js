// Study notes in simple Indonesian: general facts about the IELTS format and scoring, written in our own words.
window.LEARN = {
  root: '',
  subtests: [
    {
      id: 'dasar', name: 'Mulai di sini', icon: 'check_circle', tagline: 'Format tes, cara band dihitung, dan rencana belajar',
      sources: [],
      topics: [
        {
          id: 'format', title: 'Format tes IELTS',
          teori: [
            'IELTS punya <b>4 subtes</b>. Listening, Reading, dan Writing dikerjakan di satu hari. Speaking berupa wawancara dengan penguji, bisa di hari yang sama atau beda hari.',
            '<b>Listening</b>: sekitar 30 menit rekaman, 40 soal, 4 bagian. Di tes kertas ada tambahan 10 menit memindahkan jawaban.<br><b>Reading</b>: 60 menit, 40 soal, 3 teks. Tidak ada waktu tambahan untuk menyalin jawaban.<br><b>Writing</b>: 60 menit. Task 1 (20 menit, minimal 150 kata) dan Task 2 (40 menit, minimal 250 kata). Task 2 bobotnya lebih besar.<br><b>Speaking</b>: 11 sampai 14 menit, 3 bagian.',
            'Ada dua jalur: <b>Academic</b> (untuk kuliah, S2, S3) dan <b>General Training</b> (untuk migrasi dan kerja). Listening dan Speaking sama untuk keduanya. Reading dan Writing berbeda.'
          ],
          contoh: 'Perbedaan Writing Task 1: di Academic Anda mendeskripsikan grafik, tabel, peta, atau proses. Di General Training Anda menulis surat (formal, semi formal, atau informal).',
          quiz: [
            { q: 'Berapa lama waktu untuk subtes Reading?', o: ['40 menit', '60 menit', '30 menit plus 10 menit menyalin', '90 menit'], a: 1, why: 'Reading 60 menit untuk 3 teks dan 40 soal, tanpa waktu tambahan.' },
            { q: 'Bagian mana yang bobotnya lebih besar di Writing?', o: ['Task 1', 'Task 2', 'Sama besar', 'Tergantung penguji'], a: 1, why: 'Task 2 (esai) bobotnya sekitar dua kali Task 1.' },
            { q: 'Subtes mana yang sama untuk Academic dan General Training?', o: ['Reading dan Writing', 'Listening dan Speaking', 'Hanya Speaking', 'Semuanya berbeda'], a: 1, why: 'Listening dan Speaking identik. Reading dan Writing yang berbeda.' }
          ]
        },
        {
          id: 'band', title: 'Cara skor dan band dihitung',
          teori: [
            'Skor IELTS dinyatakan dalam <b>band 0 sampai 9</b>, boleh kelipatan 0,5. Setiap subtes dapat band sendiri, lalu <b>band keseluruhan</b> adalah rata-rata empat subtes yang dibulatkan ke 0,5 terdekat.',
            'Listening dan Reading dihitung dari <b>jumlah jawaban benar</b> (dari 40). Perkiraan Academic: Listening 30 benar kira-kira band 7, 23 benar kira-kira band 6. Reading 30 benar kira-kira band 7, 23 benar kira-kira band 6. Tabel resmi bisa sedikit berbeda antar tes.',
            'Writing dan Speaking dinilai penguji memakai <b>4 kriteria</b>, masing-masing bobot sama. Writing: Task Achievement atau Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy. Speaking: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation.'
          ],
          contoh: 'Contoh: Listening 7,0 + Reading 6,5 + Writing 6,0 + Speaking 6,5 = 26,0. Dibagi 4 = 6,5. Band keseluruhan 6,5. Aturan pembulatan: rata-rata 6,25 naik ke 6,5. Rata-rata 6,75 naik ke 7,0. Rata-rata 6,125 turun ke 6,0.',
          quiz: [
            { q: 'Rata-rata empat subtes adalah 6,25. Band keseluruhannya?', o: ['6,0', '6,5', '6,25', '7,0'], a: 1, why: 'Pembulatan IELTS: 0,25 naik ke 0,5 terdekat sehingga 6,5.' },
            { q: 'Writing dinilai dengan berapa kriteria?', o: ['2', '3', '4', '5'], a: 2, why: 'Empat kriteria dengan bobot sama.' }
          ]
        },
        {
          id: 'rencana', title: 'Rencana belajar 4 minggu',
          teori: [
            '<b>Minggu 1, kenali tes.</b> Kerjakan satu tes penuh di simulator ini tanpa persiapan. Tujuannya mencari subtes yang paling lemah, bukan mencari skor bagus.',
            '<b>Minggu 2, perbaiki fondasi.</b> Pelajari tipe soal Listening dan Reading satu per satu (menu di sini). Latih satu tipe soal per hari. Tulis kesalahan di buku catatan.',
            '<b>Minggu 3, produksi.</b> Writing: tulis satu Task 1 dan satu Task 2 per dua hari. Speaking: rekam suara sendiri 10 menit per hari, lalu dengarkan ulang.',
            '<b>Minggu 4, simulasi.</b> Kerjakan 2 sampai 3 simulasi penuh. Setelah tiap tes, review semua jawaban salah dan cari penyebabnya (kosakata, jebakan, atau waktu).'
          ],
          contoh: 'Kebiasaan paling efektif: setelah tiap latihan, tulis 3 kalimat tentang kenapa Anda salah. Pola kesalahan biasanya berulang, jadi mudah diperbaiki setelah terlihat.',
          quiz: [
            { q: 'Apa tujuan tes pertama di Minggu 1?', o: ['Mendapat skor tertinggi', 'Mencari subtes terlemah', 'Menghafal soal', 'Menghitung biaya tes'], a: 1, why: 'Tes pertama adalah diagnosis. Hasilnya menentukan fokus belajar.' }
          ]
        }
      ]
    }
  ]
};
