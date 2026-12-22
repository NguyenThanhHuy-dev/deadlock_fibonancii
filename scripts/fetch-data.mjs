// Snapshots heroes and items into src/data/ (shape: docs/DATA_CONTRACT.md). API content is untrusted.
import assert from 'node:assert/strict';
import { mkdir, rename, writeFile } from 'node:fs/promises';

const SOURCE = 'https://api.deadlock-api.com';
const OUT = new URL('../src/data/', import.meta.url);

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

// Key hints are mouse icons with the pressed button filled solid; each is told apart by where that path starts.
const MOUSE = { 'M59 12.5478': 'Left Click', 'M69 12.9755': 'Right Click', 'M63.6125 17.008': 'Middle Click' };
const mouse = (svg) => {
  const pressed = svg.includes('fill-opacity') && svg.match(/<path\b[^>]*>/g)?.find((p) => !p.includes('fill-opacity') && p.includes('fill="black"'));
  return pressed ? Object.entries(MOUSE).find(([start]) => pressed.includes(`d="${start}`))?.[1] : undefined;
};

function clean(value) {
  // Decode first so that encoded markup is stripped too.
  let s = String(value ?? '')
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
      if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
      const code = Number('0' + e.slice(1));
      return code <= 0x10ffff ? String.fromCodePoint(code) : '';
    })
    .replace(/<(svg|script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi, (m) => ` ${mouse(m) || ''} `)
    .replace(/<br\s*\/?>|<\/(p|li|div)>|<img\b[^<>]*>/gi, ' ');
  for (let prev; prev !== s; ) {
    prev = s;
    s = s.replace(/<[a-z/!][^<>]*>?/gi, '');
  }
  // Parentheses left empty by a removed icon; "a b i l i t y1" is a spaced-out key token in the source.
  return s.replace(/a b i l i t y(\d)/g, 'Ability $1').replace(/\(\s*\)/g, '').replace(/\s+/g, ' ').replace(/ ([.,;:!?)])/g, '$1').replace(/\( /g, '(').trim();
}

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

assert.equal(clean('Deals <svg a="1"><path/></svg>\n<span class="x">spirit damage</span>, <img src="y"/> now.'), 'Deals spirit damage, now.');
const icon = '<svg><path d="M69 12.9755Z" fill="black" fill-opacity="0.6"/><path d="M63.6125 17.008Z" fill="black"/></svg>';
assert.equal(clean(`Move (${icon}\n): go ( a b i l i t y1 )`), 'Move (Middle Click): go (Ability 1)');
assert.equal(clean('&lt;script&gt;alert(1)&lt;/script&gt;ok <<b>i>'), 'ok');
assert.equal(clean('<img src=x onerror=alert(1)'), '');
assert.equal(clean('HP < 30% &amp; falling'), 'HP < 30% & falling');
assert.equal(imageUrl('https://assets-bucket.deadlock-api.com/a.webp'), 'https://assets-bucket.deadlock-api.com/a.webp');
for (const bad of ['http://deadlock-api.com/a', 'https://evildeadlock-api.com/a', 'https://deadlock-api.com.evil.io/a', 'javascript:alert(1)', undefined])
  assert.equal(imageUrl(bad), '');

const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// One display stat, or null when the property is unlabeled, zero or disabled.
function stat(p) {
  if (!p?.label || p.value == null) return null;
  const raw = String(p.value);
  const n = parseFloat(raw);
  if (raw === '' || n === 0 || raw === String(p.disable_value)) return null;
  const unit = clean(p.postfix);
  const sign = p.prefix === '{s:sign}' ? (n > 0 ? '+' : '') : raw.startsWith('-') ? '' : clean(p.prefix);
  return { label: clean(p.label), value: sign + (unit && raw.endsWith(unit) ? raw : raw + unit) };
}

const stats = (properties, keys) => [...new Set(keys)].map((k) => stat(properties?.[k])).filter(Boolean);

// Tooltip property lists hold either names or { important_property: name } objects.
const names = (list) => (list ?? []).map((e) => (typeof e === 'string' ? e : e.important_property)).filter(Boolean);

function ability(a, ultimate) {
  const sections = a.tooltip_details?.info_sections ?? [];
  const keys = ['AbilityCooldown', 'AbilityCharges', 'AbilityCooldownBetweenCharge', 'AbilityCastRange', 'AbilityDuration'];
  for (const s of sections) {
    for (const b of s.properties_block ?? []) keys.push(...names(b.properties));
    keys.push(...names(s.basic_properties));
  }
  // A charge delay or a single charge means nothing for abilities without charges.
  const properties = { ...a.properties };
  if (!(Number(properties.AbilityCharges?.value) > 1)) delete properties.AbilityCharges;
  if (!(Number(a.properties?.AbilityCharges?.value) > 0)) delete properties.AbilityCooldownBetweenCharge;
  return {
    name: clean(a.name),
    image: imageUrl(a.image_webp ?? a.image),
    ultimate,
    // Some abilities only carry tooltip text; "#..." entries are untranslated tokens.
    description: clean(a.description?.desc) || sections
      .flatMap((s) => [s.loc_string, ...(s.properties_block ?? []).map((b) => b.loc_string)])
      .map(clean).filter((t) => t && !t.startsWith('#') && !t.endsWith(':')).join(' '),
    stats: stats(properties, keys),
  };
}

async function get(path) {
  const res = await fetch(SOURCE + path, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

const [rawHeroes, rawItems, steam, feed] = await Promise.all(
  ['/v1/assets/heroes?only_active=true', '/v1/assets/items', '/v1/assets/steam-info', '/v2/patches'].map(get),
);
const byClass = new Map(rawItems.map((i) => [i.class_name, i]));

const heroes = rawHeroes
  .filter((h) => h.player_selectable && !h.disabled)
  .map((h) => ({
    slug: slugify(h.name),
    id: h.id,
    name: clean(h.name),
    image: imageUrl(h.images?.icon_hero_card_webp ?? h.images?.icon_hero_card),
    icon: imageUrl(h.images?.icon_image_small_webp ?? h.images?.icon_image_small),
    complexity: Number(h.complexity) || 0,
    gunTag: clean(h.gun_tag),
    tags: (h.tags ?? []).map(clean),
    summary: clean([h.description?.role, h.description?.playstyle].filter(Boolean).map((t) => t.replace(/([^.!?])$/, '$1.')).join(' ')),
    abilities: [1, 2, 3, 4].map((n) => {
      const a = byClass.get(h.items?.[`signature${n}`]);
      if (!a) throw new Error(`${h.name}: signature${n} not found in items`);
      return ability(a, n === 4);
    }),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'));

const shop = rawItems.filter((i) => i.type === 'upgrade' && i.shopable && !i.disabled);
const shopSlugs = new Map(shop.map((i) => [i.class_name, slugify(i.name)]));
const items = shop
  .map((i) => {
    const attrs = (i.tooltip_sections ?? []).flatMap((s) => s.section_attributes ?? []);
    const keys = attrs.flatMap((a) => [...names(a.elevated_properties), ...names(a.important_properties), ...names(a.properties)]);
    return {
      slug: shopSlugs.get(i.class_name),
      id: i.id,
      name: clean(i.name),
      slot: i.item_slot_type,
      tier: i.item_tier,
      cost: i.cost,
      active: Boolean(i.is_active_item),
      image: imageUrl(i.shop_image_webp ?? i.image_webp ?? i.image),
      description: clean(i.description?.desc) || [...new Set(attrs.map((a) => clean(a.loc_string)).filter(Boolean))].join(' '),
      stats: stats(i.properties, keys),
      components: (i.component_items ?? []).map((c) => shopSlugs.get(c)).filter(Boolean),
    };
  })
  .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name, 'en'));

// Refuse to replace good data with a broken response.
assert.ok(heroes.length >= 30, `only ${heroes.length} heroes`);
assert.ok(items.length >= 100, `only ${items.length} items`);
for (const list of [heroes, items]) {
  assert.equal(new Set(list.map((x) => x.slug)).size, list.length, 'duplicate slug');
  assert.ok(list.every((x) => x.slug && x.name), 'empty name');
}
assert.ok([...heroes, ...items].every((x) => Number.isInteger(x.id)), 'missing id');
assert.ok(items.every((i) => ['weapon', 'vitality', 'spirit'].includes(i.slot) && Number.isFinite(i.cost) && Number.isFinite(i.tier)), 'bad item slot, cost or tier');

// A moved image host or renamed property would otherwise blank the site silently.
assert.ok(heroes.every((h) => h.image && h.icon && h.abilities.every((a) => a.image)), 'hero or ability without image');
assert.ok(items.every((i) => i.image), 'item without image');
assert.ok(items.filter((i) => i.stats.length).length >= items.length * 0.9, 'items lost their stats');

const [latest] = [...feed].sort((a, b) => Date.parse(b.pub_date) - Date.parse(a.pub_date));
const link = new URL(latest.link);
assert.ok(link.protocol === 'https:' && ['store.steampowered.com', 'forums.playdeadlock.com'].includes(link.hostname), 'unexpected patch link');
const day = (value) => new Date(value).toISOString().slice(0, 10); // throws on a bad date
assert.ok(Number.isInteger(steam.client_version), 'bad client version');
const meta = {
  fetched: day(Date.now()),
  source: SOURCE,
  game: { version: steam.client_version, date: day(`${steam.version_datetime}Z`) },
  patch: { title: clean(latest.title), date: day(latest.pub_date), link: link.href },
};
await mkdir(OUT, { recursive: true });
const files = Object.entries({ meta, heroes, items });
for (const [name, data] of files) await writeFile(new URL(`${name}.json.tmp`, OUT), JSON.stringify(data, null, 2) + '\n');
for (const [name] of files) await rename(new URL(`${name}.json.tmp`, OUT), new URL(`${name}.json`, OUT));
console.log(`${heroes.length} heroes, ${items.length} items`);
