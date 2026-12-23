/* Your own question bank (optional, not published by git).
   Define window.IELTS_DATA_LOCAL here, above the merge code, using the same record shape as data.js:
   window.IELTS_DATA_LOCAL = { audioRoot: 'audio/', audioFiles: [], listening: [], reading: [], writing: [], speaking: [] };
   Papers added here are merged into the demo bank when the page loads. */
(function () {
  const L = window.IELTS_DATA_LOCAL, D = window.IELTS_DATA;
  if (!L || !D) return;
  ['listening', 'reading', 'writing', 'speaking', 'audioFiles'].forEach(k => { if (Array.isArray(L[k])) D[k] = (D[k] || []).concat(L[k]); });
  if (L.audioRoot && !(D.audioFiles || []).length) D.audioRoot = L.audioRoot;
})();
