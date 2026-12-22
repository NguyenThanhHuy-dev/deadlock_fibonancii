// Run after `npm run build`: en/vi have the same pages, and internal links resolve.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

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
console.log('ok');
