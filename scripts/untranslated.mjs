// Prints game texts that have no Vietnamese entry in src/translations/vi.json (new or changed by a patch).
import { readFileSync } from 'node:fs';
const load = (f) => JSON.parse(readFileSync(f, 'utf8'));
const list = (d, k) => d[k] ?? d;
const heroes = list(load('src/data/heroes.json'), 'heroes');
const items = list(load('src/data/items.json'), 'items');
const vi = load('src/translations/vi.json');
const texts = [...heroes.flatMap((h) => [h.summary, ...h.abilities.flatMap((a) => [a.description, ...a.stats.map((s) => s.label)])]),
  ...items.flatMap((i) => [i.description, ...i.stats.map((s) => s.label)])];
console.log(JSON.stringify([...new Set(texts)].filter((t) => t && !vi[t]), null, 1));
