// Snapshots match statistics and patch notes into src/data/ (shape: docs/DATA_CONTRACT.md).
// Run after fetch-data.mjs: heroes.json and items.json decide what is listed. API content is untrusted.
import assert from 'node:assert/strict';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const SOURCE = 'https://api.deadlock-api.com';
const OUT = new URL('../src/data/', import.meta.url);
const DAYS = 14;
const MIN_MATCHES = 200;
const LINK_HOSTS = ['store.steampowered.com', 'forums.playdeadlock.com'];
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const tierOf = (rate) => (rate >= 0.53 ? 'S' : rate >= 0.51 ? 'A' : rate >= 0.49 ? 'B' : rate >= 0.47 ? 'C' : 'D');
const round = (n) => Math.round(n * 1000) / 1000;
const day = (value) => new Date(value).toISOString().slice(0, 10); // throws on a bad date
const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// HTML to plain text, one entry per block or line break.
function lines(html) {
  // Decode first so that encoded markup is stripped too.
  let s = String(html ?? '')
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
      if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
      const code = Number('0' + e.slice(1));
      return code <= 0x10ffff ? String.fromCodePoint(code) : '';
    })
    .replace(/<(svg|script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi, ' ')
    .replace(/<br\b[^<>]*>|<\/?(p|li|ul|ol|div|h[1-6]|tr|blockquote)\b[^<>]*>/gi, '\n');
  for (let prev; prev !== s; ) {
    prev = s;
    s = s.replace(/<[a-z/!][^<>]*>?/gi, '');
  }
  // Steam leaves BBCode escapes such as "\\[ General ]".
  return s.replace(/\\(?=[\[\]])/g, '').split('\n').map((l) => l.replace(/\s+/g, ' ').trim().replace(/^[-•]\s+/, '')).filter(Boolean);
}

function patchLink(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && LINK_HOSTS.includes(u.hostname) ? u.href : '';
  } catch {
    return '';
  }
}

assert.deepEqual([0.53, 0.5299, 0.51, 0.49, 0.47, 0.4699].map(tierOf), ['S', 'A', 'A', 'B', 'C', 'D']);
assert.deepEqual(lines('<p class="x">- A &amp; B</p><p></p><ul><li>C <b>d</b></li></ul>e<br />f'), ['A & B', 'C d', 'e', 'f']);
assert.deepEqual(lines('&lt;script&gt;alert(1)&lt;/script&gt;ok <<b>i>\n<img src=x onerror=alert(1)'), ['ok']);
assert.deepEqual(lines('HP < 30%'), ['HP < 30%']);
assert.deepEqual(lines('\\[ General ]'), ['[ General ]']);
assert.ok(patchLink('https://forums.playdeadlock.com/threads/a.1/'));
for (const bad of ['http://store.steampowered.com/a', 'https://store.steampowered.com.evil.io/a', 'https://a@store.steampowered.com/', 'javascript:alert(1)', undefined])
  assert.equal(patchLink(bad), '');

async function get(path, params = {}) {
  const url = new URL(path, SOURCE);
  url.search = new URLSearchParams(params);
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (res.ok) return res.json();
    // 5xx: a cold query timing out at the gateway; a later try usually hits the cached answer.
    if ((res.status !== 429 && res.status < 500) || attempt === 4) throw new Error(`${path}${url.search}: HTTP ${res.status}`);
    const wait = Number(res.headers.get('retry-after')) || 60;
    await sleep(Math.min(wait, 300) * 1000);
  }
}

// Map API ids to the slugs the site already has.
async function slugsById(assets, file) {
  const known = new Set(JSON.parse(await readFile(new URL(file, OUT), 'utf8')).map((x) => x.slug));
  return new Map(assets.filter((a) => a.name && known.has(slugify(a.name))).map((a) => [a.id, slugify(a.name)]));
}

const [rawHeroes, rawItems, ranks, feed] = [
  await get('/v1/assets/heroes', { only_active: true }),
  await get('/v1/assets/items'),
  await get('/v1/assets/ranks'),
  await get('/v2/patches'),
];
const heroes = await slugsById(rawHeroes, 'heroes.json');
const items = await slugsById(rawItems.filter((i) => i.type === 'upgrade' && i.shopable && !i.disabled), 'items.json');
const costs = new Map(JSON.parse(await readFile(new URL('items.json', OUT), 'utf8')).map((i) => [i.slug, i.cost]));

const to = Math.floor(Date.now() / 86_400_000) * 86_400;
const window = { min_unix_timestamp: to - DAYS * 86_400, max_unix_timestamp: to };

// Badge = rank tier * 10 + subrank (1-6). Unranked matches carry no badge, so their rank bands come back empty.
const top = Math.max(...ranks.map((r) => r.tier)) * 10 + 6;
assert.ok(top >= 96 && top <= 156, `unexpected top badge ${top}`);
const BANDS = {
  all: {},
  low: { min_average_badge: 11, max_average_badge: 46 },
  mid: { min_average_badge: 51, max_average_badge: 76 },
  high: { min_average_badge: 81, max_average_badge: top },
};
const MODES = [
  { mode: 'standard', params: { game_mode: 'normal', match_mode: 'unranked' }, players: 12, bands: Object.keys(BANDS) },
  { mode: 'ranked', params: { game_mode: 'normal', match_mode: 'ranked' }, players: 12, bands: Object.keys(BANDS) },
  { mode: 'street_brawl', params: { game_mode: 'street_brawl' }, players: 8, bands: ['all'] },
];

const brackets = [];
for (const { mode, params, players, bands } of MODES) {
  for (const rank of bands) {
    const rows = await get('/v1/analytics/hero-stats', { ...window, ...params, ...BANDS[rank] });
    // Every match contributes one row per player.
    const matches = Math.round(rows.reduce((sum, r) => sum + r.matches, 0) / players);
    const list = rows
      .filter((r) => heroes.has(r.hero_id) && r.matches >= MIN_MATCHES)
      .map((r) => {
        assert.ok(r.wins >= 0 && r.wins <= r.matches && r.matches <= matches, `bad hero stats in ${mode}/${rank}`);
        const winRate = round(r.wins / r.matches);
        return { slug: heroes.get(r.hero_id), matches: r.matches, winRate, pickRate: round(r.matches / matches), tier: tierOf(r.wins / r.matches) };
      })
      .sort((a, b) => b.winRate - a.winRate || a.slug.localeCompare(b.slug));
    if (list.length) brackets.push({ mode, rank, matches, heroes: list });
  }
}
const main = brackets.find((b) => b.mode === 'standard' && b.rank === 'all');
assert.ok(main?.heroes.length >= 30 && main.matches >= 10_000, 'implausible standard stats');

const both = { ...window, game_mode: 'normal', match_mode: 'ranked,unranked' };
// Both pair endpoints default to same-lane pairs only; we want the whole team.
const pairs = { ...both, same_lane_filter: false, min_matches: MIN_MATCHES };
const itemRows = await get('/v1/analytics/item-stats', { ...both, bucket: 'hero', min_matches: MIN_MATCHES });
const counterRows = await get('/v1/analytics/hero-counter-stats', pairs);
const synergyRows = await get('/v1/analytics/hero-synergy-stats', pairs);

const entry = (slug, matches, wins) => {
  assert.ok(matches > 0 && wins >= 0 && wins <= matches, `bad win count for ${slug}`);
  return { slug, matches, winRate: round(wins / matches) };
};
const phase = (cost) => (cost <= 800 ? 'early' : cost >= 1600 && cost <= 3200 ? 'mid' : cost === 6400 ? 'late' : null);

// Most-used full upgrade order, as ability slots 1-4; the first pick of a slot unlocks it.
const byClass = new Map(rawItems.map((i) => [i.class_name, i.id]));
async function upgradeOrder(id) {
  const signatures = rawHeroes.find((h) => h.id === id)?.items ?? {};
  const slots = new Map([1, 2, 3, 4].map((n) => [byClass.get(signatures[`signature${n}`]), n]));
  const rows = await get('/v1/analytics/ability-order-stats', { ...both, hero_id: id, min_ability_upgrades: 16, min_matches: 20 });
  const best = rows
    .filter((r) => r.abilities.length === 16 && [1, 2, 3, 4].every((n) => r.abilities.filter((a) => slots.get(a) === n).length === 4))
    .sort((a, b) => b.matches - a.matches)[0];
  return best && { matches: best.matches, steps: best.abilities.map((a) => slots.get(a)) };
}

const heroMeta = {};
for (const [id, slug] of [...heroes].sort((a, b) => a[1].localeCompare(b[1]))) {
  const bought = itemRows
    .filter((r) => r.bucket === id && items.has(r.item_id))
    .sort((a, b) => b.matches - a.matches)
    .map((r) => ({ ...entry(items.get(r.item_id), r.matches, r.wins), phase: phase(costs.get(items.get(r.item_id))) }));
  // wins belongs to hero_id, the other side is the enemy.
  const counters = counterRows
    .filter((r) => r.hero_id === id && heroes.has(r.enemy_hero_id))
    .map((r) => entry(heroes.get(r.enemy_hero_id), r.matches_played, r.wins))
    .sort((a, b) => a.winRate - b.winRate)
    .slice(0, 5);
  // Each pair is listed once, in either order.
  const synergies = synergyRows
    .filter((r) => r.hero_id1 === id || r.hero_id2 === id)
    .map((r) => ({ other: r.hero_id1 === id ? r.hero_id2 : r.hero_id1, r }))
    .filter(({ other }) => heroes.has(other))
    .map(({ other, r }) => entry(heroes.get(other), r.matches_played, r.wins))
    .sort((a, b) => b.winRate - a.winRate)
    .slice(0, 5);
  const top6 = ['early', 'mid', 'late'].flatMap((p) => bought.filter((i) => i.phase === p).slice(0, 6));
  if (top6.length) heroMeta[slug] = { items: top6, counters, synergies, order: await upgradeOrder(id) };
}
const complete = Object.values(heroMeta).filter((h) => h.items.length >= 10 && h.counters.length && h.synergies.length);
assert.ok(complete.length >= 30, `only ${complete.length} heroes with full meta`);

const patches = feed
  .map((p) => ({ title: lines(p.title).join(' '), date: day(p.pub_date), at: Date.parse(p.pub_date), link: patchLink(p.link), source: p.source === 'forum' ? 'forum' : 'steam', lines: lines(p.content) }))
  .filter((p) => p.title && p.link && p.lines.length)
  .sort((a, b) => b.at - a.at)
  .slice(0, 10)
  .map(({ at, ...p }) => p);
assert.ok(patches.length >= 3, `only ${patches.length} patches`);

assert.ok(Object.values(heroMeta).filter((h) => h.order).length >= 30, 'upgrade orders missing');

const files = Object.entries({
  tiers: { from: day(window.min_unix_timestamp * 1000), to: day(to * 1000), minMatches: MIN_MATCHES, brackets },
  'hero-meta': heroMeta,
  patches,
});
for (const [name, data] of files) await writeFile(new URL(`${name}.json.tmp`, OUT), JSON.stringify(data, null, 2) + '\n');
for (const [name] of files) await rename(new URL(`${name}.json.tmp`, OUT), new URL(`${name}.json`, OUT));
for (const b of brackets) console.log(`${b.mode}/${b.rank}: ${b.matches} matches, ${b.heroes.length} heroes`);
console.log(`${Object.keys(heroMeta).length} heroes with meta, ${patches.length} patches`);
