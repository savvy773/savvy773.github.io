// Headless check of the whole site on a local server that applies _headers, before publishing.
//   NODE_PATH=<dir>/node_modules node scripts/check.mjs           (dir: any project with playwright installed)
//   SITE=https://juns.win … node scripts/check.mjs                the live site, after a deploy (Cloudflare adds a script there)
//   … node scripts/check.mjs --shots                              also re-takes the README preview and the link-preview picture
// Fails on: page errors, missing files, layout shift, sideways overflow, and the bugs fixed on 2026-12-28.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.vtt': 'text/vtt', '.woff2': 'font/woff2' };
const everyPage = Object.fromEntries(readFileSync(join(root, '_headers'), 'utf8').split(/^\/\*\n/m)[1].split(/^[^ ]/m)[0]
  .trim().split('\n').map((line) => line.trim().split(/: (.*)/)));
delete everyPage['Strict-Transport-Security'];

const server = createServer((req, res) => {
  let file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (file.endsWith('/')) file += 'index.html';
  const found = file.startsWith(root) && existsSync(file) && statSync(file).isFile();
  if (!found) file = join(root, '404.html');
  res.writeHead(found ? 200 : 404, { ...everyPage, 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = process.env.SITE ?? `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const problems = [];
const expect = (ok, what) => { if (!ok) problems.push(what); };
const wait = (page, ms) => page.waitForTimeout(ms);

const pages = ['/', '/work/', '/projects/', '/projects/prism/', '/visual/', '/resume/resume.html', '/404.html',
  '/journey/hw-ssh-security.html', '/journey/hw-handover-report.html', '/journey/hw-heis-tool-guide.html', '/journey/hw-opc-isl-guide.html'];
// The former employer's documents describe methods only (content.md): no server numbers, addresses or login accounts.
for (const path of pages.filter((p) => p.startsWith('/journey/hw-'))) {
  const told = readFileSync(join(root, path), 'utf8').match(/Node (\d{2,}|\d+ \(\d+\))|\b(10|172|192)\.\d{1,3}\.[\dx]{1,3}\.[\dx]{1,3}\b|ec2-user/);
  expect(!told, `${path}: names a server (${told?.[0]})`);
}
const views = [['desktop', 1085, 1270, 'light'], ['dark', 1085, 1270, 'dark'], ['wide', 2560, 1300, 'light'], ['phone', 390, 844, 'light']];
for (const [name, width, height, colorScheme] of views) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme, isMobile: name === 'phone', hasTouch: name === 'phone' });
  await context.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ contentType: 'text/css', body: '' })); // no waiting on the network
  await context.addInitScript(() => {
    window.shift = 0;
    new PerformanceObserver((list) => list.getEntries().forEach((e) => { if (!e.hadRecentInput) window.shift += e.value; })).observe({ type: 'layout-shift', buffered: true });
  });
  for (const path of pages) {
    const page = await context.newPage();
    const at = `${name} ${path}`;
    page.on('pageerror', (e) => problems.push(`${at}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`${at}: ${m.text()}`); });
    await page.goto(base + path);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); }
      scrollTo(0, 0);
    });
    await wait(page, 300);
    const seen = await page.evaluate(() => ({ shift: window.shift, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
    expect(seen.shift < 0.001 || path.startsWith('/journey/'), `${at}: layout shift ${seen.shift.toFixed(4)}`);
    expect(seen.over <= 1 || path.startsWith('/journey/'), `${at}: ${seen.over}px wider than the screen`);
    await page.close();
  }
  await context.close();
}

const context = await browser.newContext({ viewport: { width: 1085, height: 1270 }, colorScheme: 'light' });
{
  const page = await context.newPage();
  await page.goto(`${base}/projects/`);
  await page.goto(`${base}/`);
  const before = await page.evaluate(() => history.length);
  const shown = () => page.evaluate(() => document.getElementById('modalIframe').contentWindow.location.pathname);
  await page.click('.nav-cta');
  await wait(page, 600);
  await page.click('.modal-close');
  await wait(page, 60);
  await page.click('.nav-cta');
  await wait(page, 700);
  expect((await shown()).startsWith('/resume/'), 'resume window is blank when reopened at once');
  await page.click('.modal-close');
  await wait(page, 400);
  expect(await page.evaluate(() => history.length) === before, 'the resume window adds browser history');
  await page.goBack({ timeout: 5000 }).catch(() => {});
  expect(page.url().endsWith('/projects/'), 'Back after the resume window does not leave the page');

  const other = await context.newPage();
  await other.goto(`${base}/work/`);
  await page.click('.theme-toggle');
  await wait(other, 300);
  expect(await other.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'theme change does not reach the other open tab');
  await page.click('.theme-toggle');

  await page.goto(`${base}/visual/`);
  const wrong = await page.evaluate(() => Promise.all([...document.querySelectorAll('a[data-film]')].map((card) => new Promise((done) => {
    const film = Object.assign(document.createElement('video'), { preload: 'metadata', src: card.href });
    const said = card.querySelector('.vcard-dur').textContent;
    film.onerror = () => done(`${card.href} does not play`);
    film.onloadedmetadata = () => {
      const [m, s] = said.split(':').map(Number);
      done(Math.abs(film.duration - m * 60 - s) > 1 ? `${card.href} is ${Math.round(film.duration)} s, the card says ${said}: replaced? renew its poster too` : '');
    };
  }))));
  problems.push(...wrong.filter(Boolean));
  await page.click('a[data-film]');
  await wait(page, 1500);
  expect(await page.evaluate(() => document.getElementById('filmDialog').open && document.querySelector('.film-chapters').children.length > 0), 'a film card does not open the player');
  await page.keyboard.press('Escape');
  await wait(page, 200);
  expect(await page.evaluate(() => !document.querySelector('#filmDialog video').hasAttribute('src')), 'the film goes on after its window is closed');

  await page.goto(`${base}/projects/`);
  const badges = await page.evaluate(() => [...document.querySelectorAll('.repo-card')].filter((card) => {
    const map = document.querySelector(`.project-map [data-filter="${card.dataset.category}"] .map-label`)?.firstChild.textContent.trim();
    return !['::before', '::after'].some((p) => [card, card.querySelector('.repo-body')].some((el) => getComputedStyle(el, p).content === `"${map}"`));
  }).map((card) => card.dataset.project));
  expect(!badges.length, `project badge differs from its group name: ${badges}`);

  const missing = await page.goto(`${base}/no-such-page/`);
  expect(missing.status() === 404 && await page.locator('.not-found').count() === 1, 'unknown address has no 404 page');

  const loaded = [];
  page.on('request', (r) => { if (r.url().includes('/assets/shots/')) loaded.push(r.url()); });
  await page.goto(`${base}/projects/prism/`);
  await wait(page, 600);
  expect(loaded.length <= 5 && loaded.every((u) => u.includes('-light')), `PRISM page loads ${loaded.length} screenshots at once`);
}

if (process.argv.includes('--shots') && !problems.length) {
  for (const [file, width, height] of [['assets/og.jpg', 1200, 630], ['.github/preview.jpg', 1440, 900]]) {
    const page = await browser.newPage({ viewport: { width, height }, colorScheme: 'light', deviceScaleFactor: 1 });
    await page.goto(`${base}/`);
    await wait(page, 800);
    await page.screenshot({ path: join(root, file), type: 'jpeg', quality: 86 });
  }
}
await browser.close();
server.close();
console.log(problems.length ? problems.join('\n') : `OK: ${pages.length} pages × ${views.length} screens, 9 behaviours`);
process.exitCode = problems.length ? 1 : 0;
