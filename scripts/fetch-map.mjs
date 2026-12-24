// Snapshots map image URL and marker positions (fractions of the minimap) into src/data/map.json. API content is untrusted.
import assert from 'node:assert/strict';
import { rename, writeFile } from 'node:fs/promises';

const SOURCE = 'https://api.deadlock-api.com';
const OUT = new URL('../src/data/map.json', import.meta.url);

function imageUrl(value) {
  try {
    const u = new URL(value);
    const ok = u.protocol === 'https:' && !u.username && !u.password &&
      (u.hostname === 'deadlock-api.com' || u.hostname.endsWith('.deadlock-api.com'));
    return ok ? u.href : '';
  } catch {
    return '';
  }
}

const res = await fetch(`${SOURCE}/v1/assets/map`, { signal: AbortSignal.timeout(60_000) });
if (!res.ok) throw new Error(`/v1/assets/map: HTTP ${res.status}`);
const map = await res.json();

const round = (n) => Math.round(n * 1000) / 1000;
const xy = (e) => [round(e.left_relative), round(e.top_relative)];
const centre = (list) => {
  assert.ok(list.length, 'empty group');
  return [0, 1].map((i) => round(list.reduce((sum, e) => sum + xy(e)[i], 0) / list.length));
};
// objective_positions are the top-left corner of a 10% icon, unlike every other list.
const obj = (key) => xy(map.objective_positions[key]).map((n) => round(n + 0.05));
const both = (name) => [obj(`team0_${name}`), obj(`team1_${name}`)];
const lane = (n) => [0, 1].map((i) => round((obj(`team0_tier1_${n}`)[i] + obj(`team0_tier2_${n}`)[i]) / 2));
const camps = (re) => map.neutral_camps.filter((c) => re.test(c.name));
const kind = (k) => map.neutral_camps.filter((c) => c.kind === k).map(xy);
const { entities } = map;
const bell = centre(entities.bells);
const pit = centre(camps(/^plaza_pit/));

const theater = centre(camps(/theater/));
const plaza = centre(camps(/^plaza_(?!pit)/));

// Team 0 (Hidden King) is at the bottom, so York is left and Greenwich is right.
const points = {
  york: [lane(1)],
  broadway: [lane(3)],
  greenwich: [lane(4)],
  theater: [[theater[0], round(theater[1] - 0.07)]], // nudged up by hand off a Sinner's Sacrifice pin
  chinatown: [centre(camps(/^chinatown/))],
  haunted: [centre(camps(/^slums|^basketball/))],
  plaza: [[plaza[0], round(plaza[1] - 0.03)]], // nudged up by hand off a Sinner's Sacrifice pin
  base: both('titan'),
  guardian: [1, 3, 4].flatMap((n) => both(`tier1_${n}`)),
  walker: [1, 3, 4].flatMap((n) => both(`tier2_${n}`)),
  sideShop: entities.shops.filter((s) => s.kind === 'lane').map(xy),
  secretShop: entities.shops.filter((s) => s.kind === 'secret').map(xy),
  teleporter: entities.teleporters.map(xy),
  midboss: [[0.5, 0.5]], // hand-placed: the API has no Mid-Boss position
  easyCamp: kind('weak'),
  mediumCamp: kind('medium'),
  hardCamp: kind('strong'),
  sinner: kind('vault'),
  bridgeBuff: entities.bridge_buffs.map(xy),
  soulUrn: entities.soul_urn_pads.map(xy),
  rift: entities.unstable_rifts.map(xy),
  // Nudged up by hand so the Sinner's Sacrifice pins underneath stay clickable.
  bellTower: [[bell[0], round(bell[1] - 0.03)]],
  sunkenPlaza: [[round(pit[0] + 0.035), pit[1]]],
};

// Lane ziplines as SVG paths in a 1000x1000 minimap box: cubic Beziers, P2 = outgoing and P1 = incoming handle offsets.
const lanes = map.zipline_paths.map((z) => {
  const at = (i, handle) => {
    const [x, y] = [0, 1].map((a) => z.origin[a] + z.P0_points[i][a] + (handle?.[i][a] ?? 0));
    return [x + map.radius, map.radius - y].map((n) => Math.round((n / (2 * map.radius)) * 10000) / 10).join(' ');
  };
  const curves = z.P0_points.slice(1).map((_, i) => `C${at(i, z.P2_points)} ${at(i + 1, z.P1_points)} ${at(i + 1)}`);
  return { color: z.color, d: `M${at(0)}${curves.join('')}` };
});
assert.equal(lanes.length, 3, 'lane count');
for (const l of lanes) {
  assert.match(l.color, /^#[0-9a-f]{6}$/i, 'bad lane color');
  assert.match(l.d, /^M[-\d. ]+(C[-\d. ]+)+$/, 'bad lane path');
}

// Refuse to replace good data with a broken response.
const image = imageUrl(map.images?.minimap);
assert.ok(image, 'bad map image URL');
for (const [key, list] of Object.entries(points)) {
  assert.ok(list.length, `no points for ${key}`);
  assert.ok(list.flat().every((n) => n >= 0 && n <= 1), `bad position in ${key}`);
}
for (const [key, min] of Object.entries({ sideShop: 6, secretShop: 2, teleporter: 4, easyCamp: 2, mediumCamp: 10, hardCamp: 5, sinner: 5, bridgeBuff: 2, soulUrn: 2, rift: 2 }))
  assert.ok(points[key].length >= min, `only ${points[key].length} ${key}`);

const data = { fetched: new Date().toISOString().slice(0, 10), source: `${SOURCE}/v1/assets/map`, image, points, lanes };
await writeFile(new URL('map.json.tmp', OUT), JSON.stringify(data) + '\n');
await rename(new URL('map.json.tmp', OUT), OUT);
console.log(`${Object.keys(points).length} entries, ${Object.values(points).flat().length} pins`);
