# IELTS Prash

Offline IELTS practice simulator that runs in a browser, no server and no build step. Interface in Indonesian, with an English switch. This is a personal practice tool. It is not an official IELTS or Cambridge product.

Made by Muhammad Prasha Risfi Silitonga, a researcher and academic. License: MIT.

## Run
Open `index.html` in Chrome or Edge, or use the web version: https://mprsh19.github.io/ielts-simulator/ For the audio, serving the folder with any static server also works, for example `python -m http.server`.

## What is included
Only a small demo test (Listening 12 questions, Reading 10 questions, one Writing and one Speaking paper). All demo texts and audio were written for this project.

## Add your own questions
1. Copy `data.local.example.js` to `data.local.js` and define `window.IELTS_DATA_LOCAL` at the top of it. Papers use the same shape as the records in `data.js`. If `data.local.js` is missing, the browser console shows one harmless 404.
2. Put page images in `pages/` and audio in `audio/` (or set `audioRoot` to a folder on your computer).
3. `data.local.js`, `audio/` and `pages/` are ignored by git on purpose. Do not publish copyrighted exam material.

## Features
Timed modules, answer checking with band estimate, review with saved explanations (`explain.js`), Writing and Speaking self-assessment, optional scoring through the Claude API (your own key, stored in your browser only), music panel, light and dark theme, resizable panels, Indonesian and English interface.

## Legal
See `LICENSE` and `THIRD PARTY.md`.

# IELTS Prash (Bahasa Indonesia)

Simulator latihan IELTS offline yang jalan di browser. Versi publik hanya berisi tes demo buatan sendiri. Untuk soal Anda sendiri, salin `data.local.example.js` menjadi `data.local.js` (lihat langkah di atas) dan jangan unggah materi berhak cipta.
