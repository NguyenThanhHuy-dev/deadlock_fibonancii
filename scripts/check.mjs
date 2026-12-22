// Run after `npm run build`: en/vi have the same pages, and internal links resolve.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { search } from '../src/components/search.mjs';

const found = (q) => search([{ n: 'Cơ bản', k: 'Đường' }, { n: 'Abrams', k: 'Siphon Life' }], q).map((e) => e.n);
assert.deepStrictEqual(found('co ban'), ['Cơ bản']); // no diacritics needed
assert.deepStrictEqual(found('duong'), ['Cơ bản']);
assert.deepStrictEqual(found('siphon'), ['Abrams']);
assert.deepStrictEqual(found(' '), []);

const list = (l) => readdirSync(`src/content/${l}`).sort();
assert.deepStrictEqual(list('vi'), list('en'), 'en and vi pages differ');

const base = '/deadlock_fibonancii/';
for (const f of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  for (const [, href] of readFileSync(`dist/${f}`, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    assert.ok(href.startsWith(base), `${f}: link outside base: ${href}`);
    const p = `dist/${href.slice(base.length)}`;
    assert.ok(existsSync(p.endsWith('/') || p === 'dist/' ? `${p}index.html` : p), `${f}: broken link ${href}`);
  }
}

for (const lang of ['en', 'vi'])
  for (const { u } of JSON.parse(readFileSync(`dist/${lang}/search.json`, 'utf8')))
    assert.ok(existsSync(`dist/${u.slice(base.length).split('#')[0]}index.html`), `search: broken link ${u}`);
console.log('ok');
