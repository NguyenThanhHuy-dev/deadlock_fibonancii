// Run after `npm run build`: en/vi have the same pages, and internal links resolve.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { search } from '../src/components/search.mjs';
import { accountId, addRecent, finalItems, httpsUrl, kda, lastMatches, outcome, topHeroes } from '../src/components/tracker.mjs';

const found = (q) => search([{ n: 'Cơ bản', k: 'Đường' }, { n: 'Abrams', k: 'Siphon Life' }], q).map((e) => e.n);
assert.deepStrictEqual(found('co ban'), ['Cơ bản']); // no diacritics needed
assert.deepStrictEqual(found('duong'), ['Cơ bản']);
assert.deepStrictEqual(found('siphon'), ['Abrams']);
assert.deepStrictEqual(found(' '), []);

assert.strictEqual(accountId('385814004'), 385814004);
assert.strictEqual(accountId('76561198346079732'), 385814004);
assert.strictEqual(accountId('https://steamcommunity.com/profiles/76561198346079732/'), 385814004);
for (const s of ['MikaelS', '', '0', '99999999999', '12a', 'https://evil.example/profiles/1']) assert.strictEqual(accountId(s), null);
assert.strictEqual(httpsUrl('https://a.example/x.jpg'), 'https://a.example/x.jpg');
for (const s of ['http://a.example/x', 'javascript:alert(1)', 'https://u:p@a.example/', '', undefined]) assert.strictEqual(httpsUrl(s), '');
assert.deepStrictEqual([1, 2, 4].map((o) => outcome({ player_match_outcome: o })), ['win', 'loss', 'unscored']);
assert.strictEqual(outcome({ player_match_outcome: 0, match_result: 1, player_team: 1 }), 'win');
assert.strictEqual(outcome({ player_match_outcome: 0, match_result: 1, player_team: 0 }), 'loss');
assert.deepStrictEqual(topHeroes([{ matches_played: 1 }, { matches_played: 3 }], 1), [{ matches_played: 3 }]);
assert.deepStrictEqual(lastMatches([{ start_time: 1 }, { start_time: 2 }], 1), [{ start_time: 2 }]);
assert.strictEqual(kda(2, 0, 3), 5);
assert.deepStrictEqual(finalItems([{ item_id: 1 }, { item_id: 1 }, { item_id: 2, sold_time_s: 9 }, { item_id: 3 }], { 1: 1, 2: 1 }), [1]);
assert.deepStrictEqual(addRecent([{ id: 1 }, { id: 2 }], { id: 2 }, 2), [{ id: 2 }, { id: 1 }]);
assert.deepStrictEqual(addRecent('junk', { id: 1 }), [{ id: 1 }]);

const list = (l) => readdirSync(`src/content/${l}`).sort();
assert.deepStrictEqual(list('vi'), list('en'), 'en and vi pages differ');

// A key icon stripped from game text leaves a hole such as "press or Ability 3" or ". to target".
for (const f of ['heroes', 'items'])
  assert.doesNotMatch(readFileSync(`src/data/${f}.json`, 'utf8'), /[.>] (to|for) |\b[Pp]ress (or|to) |\bor to |charging, to |\.: |Move:|Draw:|\(\s*\)|a b i l i t y/, `${f}: a key hint is missing`);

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
