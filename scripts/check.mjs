// Run after `npm run build`: en/vi have the same pages, and internal links resolve.
import assert from 'node:assert';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { search } from '../src/components/search.mjs';
import { accountId, addRecent, band, finalItems, httpsUrl, kda, lastMatches, outcome, percentile, playstyle, topHeroes, mergeStats, totals } from '../src/components/tracker.mjs';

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

const dist = { percentile1: 0, percentile10: 0, percentile50: 10, percentile90: 20, percentile99: 30 };
assert.deepStrictEqual([-1, 0, 5, 10, 15, 99].map((v) => percentile(v, dist)), [1, 5.5, 30, 50, 70, 99]); // clamped, tied, interpolated
for (const [v, d] of [[NaN, dist], [1, undefined], [1, { percentile50: 1 }], [1, { percentile1: null, percentile99: null }]]) assert.strictEqual(percentile(v, d), null);
const rows = [{ matches_played: 1, kills: 5, deaths: 15, accuracy: 9 }, { matches_played: 3, kills: 35, deaths: 45, accuracy: 17 }];
assert.deepStrictEqual(playstyle(rows, { kills: dist, deaths: dist, accuracy: dist }), [
  { key: 'kills', value: 10, pct: 50 },
  { key: 'survival', value: 15, pct: 30 }, // deaths inverted
  { key: 'accuracy', value: 15, pct: 70 }, // match-weighted
]);
assert.deepStrictEqual([65, 64, 40, 39].map(band), ['high', 'mid', 'mid', 'low']);

const list = (l) => readdirSync(`src/content/${l}`).sort();
assert.deepStrictEqual(list('vi'), list('en'), 'en and vi pages differ');

// A key icon stripped from game text leaves a hole such as "press or Ability 3" or ". to target".
// Every ability has three tiers, and an upgrade order (when present) unlocks and maxes all four.
const read = (f) => JSON.parse(readFileSync(new URL(`../src/data/${f}.json`, import.meta.url)));
assert.ok(read('heroes').every((h) => h.abilities.every((a) => a.upgrades.length === 3)), 'ability without 3 upgrades');
for (const { order } of Object.values(read('hero-meta')))
  if (order) assert.deepStrictEqual([...order.steps].sort(), [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4]);

for (const f of ['heroes', 'items'])
  assert.doesNotMatch(readFileSync(`src/data/${f}.json`, 'utf8'), /[.>] (to|for) |\b[Pp]ress (or|to) |\bor to |charging, to |\.: |Move:|Draw:|\(\s*\)|a b i l i t y/, `${f}: a key hint is missing`);

const base = '/';
for (const f of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  for (const [, href] of readFileSync(`dist/${f}`, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    assert.ok(href.startsWith(base), `${f}: link outside base: ${href}`);
    const p = `dist/${href.slice(base.length)}`;
    assert.ok(existsSync(p.endsWith('/') || p === 'dist/' ? `${p}index.html` : p), `${f}: broken link ${href}`);
  }
}

assert.ok(existsSync('dist/og.jpg'), 'preview image missing');
assert.match(readFileSync('dist/index.html', 'utf8'), /og:image" content="https:\/\/deadlock\.nguyenthanhhuy\.online\/og\.jpg"/, 'root preview tag');
const locs = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/[^/]+\/([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.ok(locs.length > 100, 'sitemap too small');
const seen = new Set();
for (const p of locs) {
  const html = readFileSync(`dist/${p}index.html`, 'utf8');
  assert.ok(html.includes(`<link rel="canonical" href="https://deadlock.nguyenthanhhuy.online/${p}">`), `${p}: canonical`);
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
  assert.ok(description, `${p}: description`);
  for (const text of [`title ${p.slice(0, 2)} ${title}`, `description ${p.slice(0, 2)} ${description}`]) {
    assert.ok(!seen.has(text), `${p}: duplicate ${text}`);
    seen.add(text);
  }
  JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  for (const [, alt] of html.matchAll(/<link rel="alternate" hreflang="\w+" href="https:\/\/[^/]+\/([^"]+)">/g))
    assert.ok(locs.includes(alt), `${p}: hreflang to a missing page ${alt}`);
}

for (const lang of ['en', 'vi'])
  for (const { u } of JSON.parse(readFileSync(`dist/${lang}/search.json`, 'utf8')))
    assert.ok(existsSync(`dist/${u.slice(base.length).split('#')[0]}index.html`), `search: broken link ${u}`);
console.log('ok');

// Posts can arrive by pull request: raw HTML and script links must come out harmless.
const { default: safeMarkdown } = await import('./safe-markdown.mjs');
const tree = { children: [{ type: 'html', value: '<img onerror=x>' }, { type: 'html', value: '<!--a--><script>x</script><!--b-->' },
  { type: 'link', url: ' java\tscript:x' }, { type: 'link', url: 'https://a.b' }, { type: 'link', url: '../x' }] };
safeMarkdown()(tree);
if (JSON.stringify(tree.children.map((n) => n.url ?? n.type)) !== '["text","text","#","https://a.b","../x"]') throw new Error('safe-markdown let something through');

const merged = mergeStats([{ hero_id: 1, matches_played: 3, wins: 2, kills: 6, deaths: 3, assists: 9, networth_per_min: 1000 },
  { hero_id: 1, matches_played: 1, wins: 0, kills: 2, deaths: 1, assists: 1, networth_per_min: 2000 }]);
assert.deepStrictEqual(merged, [{ hero_id: 1, matches_played: 4, wins: 2, kills: 8, deaths: 4, assists: 10, networth_per_min: 1250 }]);
assert.deepStrictEqual(totals(merged), { matches: 4, wins: 2, kills: 8, deaths: 4, assists: 10 });
