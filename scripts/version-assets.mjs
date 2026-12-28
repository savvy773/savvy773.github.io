// Run before deploying after CSS/JS, font or shared-markup changes.
// 1. Copies the shared blocks (<!-- shared:NAME --> … <!-- /shared:NAME -->) from index.html into every other page,
//    so the head, topbar, footer and dialog stay identical without a build step.
// 2. Stamps each font/CSS/JS reference with a content hash (?v=…), so year-long caching never serves a stale file.
// 3. Warns when a page uses a character the subset font lacks (then run scripts/subset-font.sh).
// `--chars` only prints the characters in use, for subset-font.sh.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pages = ['index.html', '404.html', 'projects/index.html', 'projects/prism/index.html', 'visual/index.html', 'work/index.html', 'resume/resume.html'];
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
const entities = { '&middot;': '·', '&copy;': '©', '&larr;': '←', '&rarr;': '→' };
const text = [...pages, 'css/site.css', 'js/app.js'].map(read).join('').replace(/&[a-z]+;/g, (e) => entities[e] ?? '');
const chars = [...new Set([...ascii, ...text])].filter((c) => c >= ' ').sort();
if (process.argv.includes('--chars')) {
  process.stdout.write(chars.join(''));
  process.exit();
}

const blockRe = /<!-- shared:([a-z-]+) -->[\s\S]*?<!-- \/shared:\1 -->/g;
const shared = new Map([...read('index.html').matchAll(blockRe)].map((m) => [m[1], m[0]]));
const save = (page, html) => writeFileSync(new URL(page, root), html.replaceAll('\r\n', '\n'));
const stamp = (source, asset) => {
  const hash = createHash('sha256').update(readFileSync(new URL(asset, root))).digest('hex').slice(0, 12);
  const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return source.replace(new RegExp(`(["'])/?${escaped}(?:\\?[^"']*)?(["'])`, 'g'), `$1/${asset}?v=${hash}$2`);
};

const font = 'assets/fonts/pretendard.woff2';
save('css/site.css', stamp(read('css/site.css'), font)); // before the CSS itself is hashed
const assets = [font, 'css/site.css', 'js/app.js'];
for (const page of pages) save(page, assets.reduce(stamp, read(page).replace(blockRe, (block, name) => shared.get(name) ?? block)));
console.log(`Synced shared blocks and stamped ${assets.length} assets in ${pages.length} pages`);

const list = new URL('scripts/font-chars.txt', root);
const have = new Set(existsSync(list) ? readFileSync(list, 'utf8') : '');
const missing = chars.filter((c) => !have.has(c));
if (missing.length) {
  console.error(`Font lacks ${missing.length} characters (${missing.join('')}): run scripts/subset-font.sh`);
  process.exitCode = 1;
}
