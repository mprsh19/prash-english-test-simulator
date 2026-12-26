const { test, expect } = require('@playwright/test');
const { watch, open, start, fill, finish } = require('./helpers');

const READING = ['false', 'wrong on purpose', 'true', 'not given', 'ten', '120', 'one-day', 'B', 'C', 'D'];
const LISTENING = ['Foster', 'Thursday', 'Maple Room', '14', 'projector', '£35', 'B', 'C', 'A', '4.30', 'Sunday', '45'];

test('home page loads with the new brand and no errors', async ({ page }) => {
  const problems = watch(page);
  await open(page);
  await expect(page).toHaveTitle('Prash English Test Simulator');
  const text = await page.innerText('body');
  expect(text).toContain('Pusat Simulasi Tes');
  expect(text).toContain('Tidak berafiliasi dengan IELTS');
  expect(problems).toEqual([]);
});

test('demo data has the expected size', async ({ page }) => {
  await open(page);
  const n = await page.evaluate(() => [IELTS_DATA.listening.length, IELTS_DATA.reading.length, IELTS_DATA.writing.length, IELTS_DATA.speaking.length]);
  expect(n).toEqual([1, 1, 1, 1]);
});

test('reading: one wrong answer gives 9 of 10', async ({ page }) => {
  const problems = watch(page);
  await open(page);
  await start(page, 'reading');
  await fill(page, READING);
  const text = await finish(page);
  expect(text).toContain('9 / 10');
  expect(text.toLowerCase()).toContain('band');
  expect(problems).toEqual([]);
});

test('listening: all correct gives 12 of 12 and the audio files exist', async ({ page, request }) => {
  const problems = watch(page);
  await open(page);
  const files = await page.evaluate(() => IELTS_DATA.audioFiles);
  for (const f of files) {
    const res = await request.get('/audio/' + encodeURIComponent(f));
    expect(res.status(), f).toBe(200);
    expect((await res.body()).length).toBeGreaterThan(10000);
  }
  await start(page, 'listening');
  await expect(page.locator('audio')).toHaveCount(2);
  await fill(page, LISTENING);
  const text = await finish(page);
  expect(text).toContain('12 / 12');
  expect(problems).toEqual([]);
});

test('writing: short essay is saved with a word count', async ({ page }) => {
  const problems = watch(page);
  await open(page);
  await start(page, 'writing');
  await page.locator('textarea').first().fill('Cities should build more parks because green space helps people. '.repeat(15));
  const text = await finish(page);
  expect(text).toContain('Writing selesai');
  expect(text).toMatch(/\d+ kata/);
  expect(problems).toEqual([]);
});

test('speaking: script mode asks follow-up questions and ends', async ({ page }) => {
  const problems = watch(page);
  await open(page);
  await page.evaluate(() => startModule('speaking'));
  await page.click('#exGo');
  await page.evaluate(() => startSpeaking(false));
  await expect(page.locator('body')).toContainText('your examiner today');
  const box = page.locator('textarea, input[type=text]').first();
  await box.fill('My name is Tester and I live in Depok.');
  await page.getByRole('button', { name: 'Kirim' }).click();
  await expect(page.locator('body')).toContainText('daily routine');
  const text = await finish(page);
  expect(text).toContain('Jumlah giliran bicara Anda: 1');
  expect(problems).toEqual([]);
});

test('study section opens', async ({ page }) => {
  await open(page);
  await page.evaluate(() => learn());
  await expect(page.locator('#learn-root')).toContainText('Mulai di sini');
  await page.getByRole('button', { name: 'Mulai di sini' }).click();
  await expect(page.locator('body')).toContainText('Format tes');
});

test('english switch translates the new strings', async ({ page }) => {
  await open(page);
  await page.evaluate(() => setLang('en'));
  await page.waitForTimeout(400);
  const text = await page.innerText('body');
  expect(text).toContain('Test Simulation Centre');
  expect(text).not.toContain('Pusat Simulasi Tes');
});

test('a name with html is shown as plain text', async ({ page }) => {
  let alerted = false;
  page.on('dialog', d => { alerted = true; d.dismiss(); });
  await page.goto('/index.html');
  await page.evaluate(() => localStorage.setItem('ieltsName', '<img src=x onerror=alert(1)>'));
  await page.evaluate(() => home());
  await page.evaluate(() => startModule('reading'));
  await page.waitForTimeout(800);
  expect(alerted).toBe(false);
  expect(await page.locator('img[src="x"]').count()).toBe(0);
});

test('github.io host: api key is ignored and the key field is locked', async ({ page }) => {
  await page.goto('http://mprsh19.github.io:4173/index.html');
  await page.evaluate(() => sessionStorage.setItem('ieltsKey', 'sk-ant-should-be-ignored'));
  await page.evaluate(() => home());
  expect(await page.evaluate(() => cfg().key)).toBe('');
  expect(await page.evaluate(() => apiOn('eval'))).toBe(false);
  await page.evaluate(() => settings());
  await expect(page.locator('#k')).toBeDisabled();
});

test('localhost: api key from the session is used', async ({ page }) => {
  await page.goto('/index.html');
  await page.evaluate(() => sessionStorage.setItem('ieltsKey', 'sk-ant-local-test'));
  expect(await page.evaluate(() => cfg().key)).toBe('sk-ant-local-test');
});

test('test info opens from the home page', async ({ page }) => {
  const problems = watch(page);
  await page.goto('/index.html');
  await page.getByRole('button', { name: 'Info Tes' }).click();
  await expect(page.locator('#it-root')).toContainText('British Council');
  expect(problems).toEqual([]);
});

test('phone width: no sideways scroll on the home page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page);
  const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(wide).toBe(false);
});

test('github.io host: speaking says AI is off in the online version', async ({ page }) => {
  await page.goto('http://mprsh19.github.io:4173/index.html');
  await page.evaluate(() => localStorage.setItem('ieltsName', 'Tester'));
  await page.evaluate(() => home());
  await page.evaluate(() => startModule('speaking'));
  await page.click('#exGo');
  const claude = page.getByRole('button', { name: /Mode Claude API/ });
  await expect(claude).toBeDisabled();
  await expect(page.locator('.lnch-note')).toContainText('Dimatikan di versi online.');
});
