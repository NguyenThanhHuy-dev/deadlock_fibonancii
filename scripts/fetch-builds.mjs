// Snapshots the most favorited recent builds per hero into src/data/builds.json. Run after fetch-data.mjs.
// Build names, category names and author names are untrusted user text.
// A build ID can be republished for another hero; the game then shows only that newest version.
import assert from 'node:assert/strict';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const SOURCE = 'https://api.deadlock-api.com';
const OUT = new URL('../src/data/', import.meta.url);
const DAYS = 180;
const TOP = 3;
const PRESETS = { '#Citadel_HeroBuilds_EarlyGame': 'early', '#Citadel_HeroBuilds_MidGame': 'mid', '#Citadel_HeroBuilds_LateGame': 'late' };

const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const text = (value) => String(value ?? '').replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim().slice(0, 80);
const day = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 10); // throws on a bad date
const count = (n) => (Number.isInteger(n) && n > 0 ? n : 0);

// One API row to our shape, or null when it lists no shop item or has no favorites.
function parse(row, items) {
  const b = row.hero_build;
  const categories = (b.details?.mod_categories ?? []).map((c) => ({
    name: PRESETS[c.name] ? '' : text(c.name),
    ...(PRESETS[c.name] && { preset: PRESETS[c.name] }),
    optional: Boolean(c.optional),
    items: (c.mods ?? []).filter((m) => items.has(m.ability_id))
      .map((m) => ({ slug: items.get(m.ability_id), ...(m.sell_priority != null && { sell: true }) })),
  })).filter((c) => c.items.length);
  const favorites = count(row.num_favorites);
  const weekly = count(row.num_weekly_favorites);
  if (!categories.length || !(favorites || weekly)) return null;
  return {
    id: b.hero_build_id, name: text(b.name), authorId: b.author_account_id, author: '',
    favorites, weekly, updated: day(b.last_updated_timestamp), english: b.language === 0, categories,
  };
}

const sample = parse({
  num_favorites: 5,
  hero_build: { hero_build_id: 1, author_account_id: 2, name: ' a\u202e\n<b> ', language: 0, last_updated_timestamp: 86_400, details: { mod_categories: [
    { name: '#Citadel_HeroBuilds_EarlyGame', optional: null, mods: [{ ability_id: 10, sell_priority: 1 }, { ability_id: 99 }] },
    { name: 'empty', mods: null },
  ] } },
}, new Map([[10, 'x']]));
assert.deepEqual(sample, { id: 1, name: 'a <b>', authorId: 2, author: '', favorites: 5, weekly: 0, updated: '1970-01-02', english: true,
  categories: [{ name: '', preset: 'early', optional: false, items: [{ slug: 'x', sell: true }] }] });
assert.equal(parse({ hero_build: { details: { mod_categories: [] } } }, new Map()), null);

const newestHero = (rows) => rows.reduce((a, b) => (b.hero_build.version > a.hero_build.version ? b : a)).hero_build.hero_id;
assert.equal(newestHero([{ hero_build: { hero_id: 1, version: 2 } }, { hero_build: { hero_id: 9, version: 5 } }]), 9);

async function get(path, params = {}) {
  const url = new URL(path, SOURCE);
  url.search = new URLSearchParams(params);
  for (let attempt = 1; ; attempt++) {
    await sleep(250);
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (res.ok) return res.json();
    if (res.status !== 429 || attempt === 4) throw new Error(`${path}: HTTP ${res.status}`);
    await sleep(Math.min(Number(res.headers.get('retry-after')) || 60, 300) * 1000);
  }
}

const load = async (file) => JSON.parse(await readFile(new URL(file, OUT), 'utf8'));
const previous = await load('builds.json').catch(() => ({ heroes: {} }));

// Map API ids to the slugs the site already has.
async function slugsById(assets, file) {
  const known = new Set((await load(file)).map((x) => x.slug));
  return new Map(assets.filter((a) => a.name && known.has(slugify(a.name))).map((a) => [a.id, slugify(a.name)]));
}
const heroes = await slugsById(await get('/v1/assets/heroes', { only_active: true }), 'heroes.json');
const items = await slugsById((await get('/v1/assets/items')).filter((i) => i.type === 'upgrade' && i.shopable && !i.disabled), 'items.json');

const since = Math.floor(Date.now() / 1000) - DAYS * 86_400;
const out = {};
let failed = 0;
for (const [id, slug] of [...heroes].sort((a, b) => a[1].localeCompare(b[1]))) {
  try {
    const query = { hero_id: id, only_latest: true, sort_by: 'favorites', sort_direction: 'desc', min_unix_timestamp: since, limit: 30 };
    const search = async (extra) => (await get('/v1/builds', { ...query, ...extra })).map((r) => parse(r, items)).filter(Boolean);
    let builds = await search({ build_language: 'English' });
    if (builds.length < TOP) builds = [...builds, ...(await search()).filter((b) => !builds.some((x) => x.id === b.id))];
    const top = [];
    for (const b of builds) {
      if (top.length === TOP) break;
      if (newestHero(await get('/v1/builds', { build_id: b.id, only_latest: true })) === id) top.push(b);
    }
    // An empty answer must not wipe what we had, as long as it is still inside the window.
    const kept = top.length ? top : previous.heroes[slug]?.filter((b) => b.updated >= day(since)) ?? [];
    if (kept.length) out[slug] = kept;
  } catch (error) {
    failed++;
    console.warn(`${slug}: ${error.message}, keeping previous builds`);
    if (previous.heroes[slug]) out[slug] = previous.heroes[slug];
  }
}
assert.ok(failed < heroes.size && Object.keys(out).length >= 20, `only ${Object.keys(out).length} heroes with builds, ${failed} failed`);

// Author names are optional: keep the old ones if the lookup fails.
const all = Object.values(out).flat();
const names = new Map(Object.values(previous.heroes).flat().map((b) => [b.authorId, b.author]));
try {
  const profiles = await get('/v1/players/steam', { account_ids: [...new Set(all.map((b) => b.authorId))].join(',') });
  for (const p of profiles) names.set(p.account_id, text(p.personaname));
} catch (error) {
  console.warn(`authors: ${error.message}`);
}
for (const b of all) b.author = names.get(b.authorId) ?? '';

const file = new URL('builds.json', OUT);
await writeFile(new URL('builds.json.tmp', OUT), JSON.stringify({ days: DAYS, heroes: out }) + '\n');
await rename(new URL('builds.json.tmp', OUT), file);
console.log(`${Object.keys(out).length} heroes, ${all.length} builds, ${failed} failed`);
