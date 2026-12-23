// Checks that nothing private or copyrighted slips into the published folder.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const textExt = new Set(['.js', '.html', '.css', '.md', '.json', '.yml']);
const skip = new Set(['node_modules', '.git', 'test-results', 'tests']);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// Use the files git tracks, so private local files (data.local.js, your own audio)
// that are ignored on purpose do not trip the checks. Without git, scan the folder.
function tracked() {
  try {
    const out = require('child_process').execSync('git ls-files', { cwd: root, encoding: 'utf8' });
    return out.split('\n').filter(Boolean).map(f => path.join(root, f));
  } catch (_) { return null; }
}
const files = ((fs.existsSync(path.join(root, '.git')) && tracked()) || walk(root)).filter(f => !f.includes(path.sep + 'tests' + path.sep));

test('no personal data in text files', () => {
  const bad = [];
  for (const f of files) {
    if (!textExt.has(path.extname(f))) continue;
    if (path.basename(f) === 'fonts.css') continue; // base64 font data
    const s = fs.readFileSync(f, 'utf8');
    if (/@gmail\.com|@[\w.-]+\.ac\.id|[A-Z]:\\(Users|Pelatihan)/i.test(s)) bad.push(path.relative(root, f));
  }
  expect(bad).toEqual([]);
});

test('only the two demo audio files and demo page images are published', () => {
  const audio = files.filter(f => f.includes(path.sep + 'audio' + path.sep)).map(f => path.basename(f)).sort();
  expect(audio).toEqual(['demo1 section1.mp3', 'demo1 section2.mp3']);
  const pages = files.filter(f => f.includes(path.sep + 'pages' + path.sep)).map(f => path.basename(f));
  expect(pages.every(n => n.startsWith('demo-'))).toBe(true);
});

test('private data files are absent and ignored by git', () => {
  expect(files.map(f => path.basename(f))).not.toContain('data.local.js');
  const ignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  expect(ignore).toContain('data.local.js');
  expect(ignore).toContain('node_modules');
});

test('demo data carries no exam-board material', () => {
  const s = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
  expect(s).not.toMatch(/Cambridge IELTS \d|"set":\s*"C\d/);
});

test('file names have no underscores', () => {
  const bad = files.filter(f => path.basename(f).includes('_') && !/\.github/.test(f));
  expect(bad.map(f => path.relative(root, f))).toEqual([]);
});
