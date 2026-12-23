// Small helpers shared by the checks.
const IGNORED = /data\.local\.js|ERR_FILE_NOT_FOUND|404 \(File not found\)|Failed to load resource/;

function watch(page) {
  const problems = [];
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !IGNORED.test(m.text())) problems.push('console: ' + m.text());
  });
  page.on('dialog', d => d.accept());
  return problems;
}

async function open(page, url = '/index.html') {
  await page.goto(url);
  await page.evaluate(() => localStorage.setItem('ieltsName', 'Tester'));
  await page.evaluate(() => home());
}

async function start(page, kind) {
  await page.evaluate(k => startModule(k), kind);
  await page.click('#exGo');
  await page.waitForTimeout(800);
}

async function fill(page, answers) {
  await page.evaluate(list => {
    list.forEach((v, i) => {
      const n = i + 1;
      const e = document.querySelector('[name=a' + n + ']');
      if (!e) return;
      if (e.type === 'radio') {
        const r = document.querySelector('[name=a' + n + '][value="' + v + '"]');
        if (r) r.checked = true;
      } else e.value = v;
      e.dispatchEvent(new Event('input', { bubbles: true }));
      e.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }, answers);
}

async function finish(page) {
  await page.evaluate(() => exEnd());
  await page.waitForTimeout(900);
  return page.innerText('body');
}

module.exports = { watch, open, start, fill, finish };
