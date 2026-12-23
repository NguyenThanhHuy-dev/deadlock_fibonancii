// Items that do better than usual when a hero is on the enemy team, into src/data/counters.json.
// One baseline request plus one per hero. Run after fetch-data.mjs.
// lift = (win rate vs hero - overall win rate) - the same shift for all items of that price.
// The per-price shift removes the hero's strength and the late-game bias of expensive items.
// The overall figures include the games against the hero, so lift is slightly understated.
import assert from 'node:assert/strict';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const API = 'https://api.deadlock-api.com/v1/analytics/item-stats';
const OUT = new URL('../src/data/', import.meta.url);
const DAYS = 30;
const TOP = 6;
const MIN_MATCHES = 2000; // standard error about 1 point
const MIN_LIFT = 0.001; // anything smaller would print as +0.0

// base and versus are API rows; items maps item id to {slug, cost}.
function rank(base, versus, items, min = MIN_MATCHES) {
  const all = new Map(base.map((r) => [r.item_id, r]));
  const rows = [];
  const tiers = new Map();
  for (const v of versus) {
    const item = items.get(v.item_id);
    const b = all.get(v.item_id);
    if (!item || !b?.matches || !v.matches) continue;
    const delta = v.wins / v.matches - b.wins / b.matches;
    const tier = tiers.get(item.cost) ?? { sum: 0, n: 0 };
    tiers.set(item.cost, { sum: tier.sum + delta * v.matches, n: tier.n + v.matches });
    rows.push({ ...item, delta, matches: v.matches });
  }
  return rows
    .map((r) => [r.slug, +(r.delta - tiers.get(r.cost).sum / tiers.get(r.cost).n).toFixed(4), r.matches])
    .filter(([, lift, matches]) => lift >= MIN_LIFT && matches >= min)
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP);
}

const row = (item_id, wins, matches = 100) => ({ item_id, wins, matches });
const sample = new Map([[1, { slug: 'a', cost: 800 }], [2, { slug: 'b', cost: 800 }], [3, { slug: 'c', cost: 6400 }]]);
// Tier 800 shifts by -5 points on average, so a (0) is +5 and b (-10) is dropped; c alone in its tier is 0.
assert.deepEqual(rank([row(1, 50), row(2, 50), row(3, 60)], [row(1, 50), row(2, 40), row(3, 40), row(9, 99)], sample, 100), [['a', 0.05, 100]]);
assert.deepEqual(rank([row(1, 50), row(2, 50)], [row(1, 50), row(2, 40)], sample, 101), []);

async function get(params) {
  const url = `${API}?${new URLSearchParams(params)}`;
  for (let attempt = 1; ; attempt++) {
    await sleep(1500);
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (res.ok) return res.json();
    // 5xx: a cold query timing out at the gateway; a later try usually hits the cached answer.
    if ((res.status !== 429 && res.status < 500) || attempt === 4) throw new Error(`item-stats: HTTP ${res.status}`);
    await sleep(Math.min(Number(res.headers.get('retry-after')) || 60, 300) * 1000);
  }
}

const load = async (file) => JSON.parse(await readFile(new URL(file, OUT), 'utf8'));
const heroes = await load('heroes.json');
const items = new Map((await load('items.json')).filter((i) => i.cost !== 9999).map((i) => [i.id, i]));
const previous = await load('counters.json').catch(() => ({ heroes: {} }));

const today = Math.floor(Date.now() / 86_400_000) * 86_400;
const day = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 10);
const window = { from: day(today - DAYS * 86_400), to: day(today) };
const query = { game_mode: 'normal', match_mode: 'ranked,unranked', min_unix_timestamp: today - DAYS * 86_400, max_unix_timestamp: today };

const base = await get(query); // without it nothing can be computed: fail and keep the old file
const out = {};
let failed = 0;
for (const hero of heroes) {
  try {
    const versus = await get({ ...query, enemy_hero_ids: hero.id });
    assert.ok(versus.length, 'empty answer');
    out[hero.slug] = { ...window, rows: rank(base, versus, items) };
  } catch (error) {
    failed++;
    console.warn(`${hero.slug}: ${error.message}, keeping previous data`);
    if (previous.heroes[hero.slug]) out[hero.slug] = previous.heroes[hero.slug];
  }
}
assert.ok(failed < heroes.length / 2, `${failed} of ${heroes.length} heroes failed`);
// A renamed field (wins, matches) gives empty rows without any request error.
const filled = Object.values(out).filter((h) => h.rows.length).length;
assert.ok(filled > heroes.length / 2, `only ${filled} heroes have counter items`);

await writeFile(new URL('counters.json.tmp', OUT), JSON.stringify({ heroes: out }) + '\n');
await rename(new URL('counters.json.tmp', OUT), new URL('counters.json', OUT));
console.log(`${Object.keys(out).length} heroes, ${failed} failed`);
