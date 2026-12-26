# Prash English Test Simulator

[![Tests](https://github.com/mprsh19/prash-english-test-simulator/actions/workflows/test.yml/badge.svg)](https://github.com/mprsh19/prash-english-test-simulator/actions/workflows/test.yml)

A practice simulator for English proficiency tests such as IELTS. It runs in the browser, needs no server, no build step and no account. The interface is in Indonesian with an English switch.

Live version: https://mprsh19.github.io/prash-english-test-simulator/

This is an independent self-study project. It is **not** an official product of, and is not affiliated with, IELTS, the British Council, IDP: IELTS Australia, or Cambridge University Press and Assessment. "IELTS" is a trademark of its owners and is used here only to say which test the tool helps you prepare for.

![How to use the simulator](docs/preview-en.gif)

## Why this exists

I started preparing for an English test and found that paid courses and mock tests add up quickly. I wanted a place to practise seriously at home that felt like the real thing: timed modules, an answer sheet next to the passage, and honest feedback. So I built one, first for myself, then cleaned it up so others can use or adapt it.

## What it does

- Four modules: Listening, Reading, Writing and Speaking, one by one or as a full test.
- Page images on the left and an answer sheet on the right, like a paper test. Timer, question navigator, flags for review, zoom.
- Automatic answer checking and a band estimate for Listening and Reading, with review and saved explanations.
- Writing and Speaking: editor with word count and timer, plus optional AI marking and a text-chat Speaking practice (needs your own Claude API key, see below).
- Study notes with mini quizzes, history and statistics, light and dark theme, resizable panels, Indonesian and English interface.
- Test Info page: IELTS test types, fees, dates, venues and official websites in Indonesia. The data is typed into `infotes.js` with the date it was checked, it does not update by itself, so confirm on the organiser's website before you pay.
- A faint moving background of United Kingdom landmarks that follows the British season. It hides during tests and can be turned off in Settings.

| Reading paper | Result and review |
|---|---|
| ![Reading](docs/03-reading.png) | ![Result](docs/04-hasil.png) |

It also works on a phone:

<img src="docs/05-hp.png" alt="Phone view" width="260">

## Run it

Open `index.html` in Chrome or Edge, or use the live version above. For the audio, serving the folder with any static server also works, for example `python -m http.server`.

## What is included

Only a small demo: Listening (12 questions), Reading (10 questions), one Writing paper and one Speaking paper. All demo texts, page images and audio were written or generated for this project. No official or published exam material is included.

Because the demo papers are short, the band shown for them is only an illustration. The tool scales the score to 40 questions, so a few questions move the band a lot.

## Add your own questions

1. Copy `data.local.example.js` to `data.local.js` and define `window.IELTS_DATA_LOCAL` at the top of it. Papers use the same shape as the records in `data.js`. If `data.local.js` is missing, the browser console shows one harmless 404.
2. Put page images in `pages/` and audio in `audio/` (or set `audioRoot` to a folder on your computer).
3. `data.local.js`, `audio/` and `pages/` are ignored by git on purpose. Do not publish copyrighted exam material.

## About the AI features and your API key

Writing marking, Speaking chat and "ask Claude" in the study section call the Anthropic API directly from your browser, with your own key. API usage is billed to you separately.

- The key is kept only for the life of the browser tab (session storage) and is never sent anywhere except to Anthropic.
- On the public `github.io` version the AI features are **switched off on purpose**, so nobody types a real key into a shared web origin. To use them, download the repository and open `index.html` from your computer.
- Scores for Writing and Speaking from the AI are rough estimates, not human marking. Band numbers for Listening and Reading come from a general conversion table and are unofficial.

## How it was built

Written in plain HTML, CSS and JavaScript, with no framework. I designed the tool and tested it in a browser. Reviews and issues are welcome.

## Known limits

- The automated checks cover the demo flows and a few safety rules (see Tests). They do not cover every screen, and the mobile test screen was checked by eye only.
- The main script is long and uses global functions. Splitting it into modules is on the to-do list.
- The mobile layout of the test screen is usable but crowded.

## Tests

`npm install`, then `npx playwright install chromium` once, then `npm test`. The checks open the app in a real browser and run a Reading test (9 of 10), a Listening test with audio (12 of 12), a Writing paper and a Speaking chat, then check the English switch, that a name with HTML stays plain text, that the API key is ignored on `github.io`, and that no private files or exam material are tracked. GitHub Actions runs the same checks on every push.

## Legal

The code is licensed under the MIT License, see `LICENSE`. The background silhouettes in `latar.js` are derived from Wikimedia Commons photos and keep the licences of those photos (several are CC BY-SA), see `PHOTO CREDITS.md`. Other third party material is listed in `THIRD PARTY.md`.

---

# Prash English Test Simulator (Bahasa Indonesia)

Simulator latihan tes bahasa Inggris, misalnya IELTS, yang jalan di browser tanpa server, tanpa akun, dan tanpa proses build. Ini proyek belajar mandiri dan **bukan** produk resmi atau berafiliasi dengan IELTS, British Council, IDP, maupun Cambridge. Kata "IELTS" hanya dipakai untuk menyebut tes yang dilatih.

Versi online: https://mprsh19.github.io/prash-english-test-simulator/

![Cara pakai simulator](docs/preview-id.gif)

**Kenapa dibuat.** Saya mulai menyiapkan diri untuk tes bahasa Inggris, dan kursus serta tes percobaan berbayar ternyata tidak murah. Jadi saya membuat ruang latihan sendiri yang terasa seperti tes asli: modul dengan timer, lembar jawaban di samping bacaan, dan umpan balik yang jujur.

**Isi.** Hanya tes demo buatan sendiri (Listening 12 soal, Reading 10 soal, satu paket Writing, satu paket Speaking). Band pada tes demo hanya ilustrasi karena soalnya sedikit.

**Info Tes.** Jenis tes, biaya, jadwal, lokasi, dan situs resmi IELTS di Indonesia. Datanya tidak diperbarui otomatis, jadi cek situs penyelenggara sebelum membayar.

**Soal sendiri.** Salin `data.local.example.js` menjadi `data.local.js` (langkah lengkap di bagian "Add your own questions") dan jangan unggah materi berhak cipta.

**Fitur AI.** Penilaian Writing, percakapan Speaking, dan "tanya Claude" memakai API key Anda sendiri dan hanya aktif jika Anda membuka `index.html` di komputer. Di versi `github.io` fitur ini sengaja dimatikan demi keamanan kunci.

**Cara pembuatan.** Dibuat dengan HTML, CSS, dan JavaScript biasa. Saya merancang dan mengujinya di browser.

**Tes otomatis.** Jalankan `npm install`, lalu sekali `npx playwright install chromium`, lalu `npm test`. GitHub Actions menjalankan tes yang sama di setiap push.
