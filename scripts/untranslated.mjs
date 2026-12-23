// Prints game texts that have no Vietnamese entry in src/translations/vi.json (new or changed by a patch).
import { readFileSync } from 'node:fs';
const load = (f) => JSON.parse(readFileSync(f, 'utf8'));
const list = (d, k) => d[k] ?? d;
const heroes = list(load('src/data/heroes.json'), 'heroes');
const items = list(load('src/data/items.json'), 'items');
const events = load('src/data/event-items.json');
const vi = load('src/translations/vi.json');
const texts = [...heroes.flatMap((h) => [h.summary, ...h.abilities.flatMap((a) => [a.description, ...a.stats.map((s) => s.label), ...a.upgrades.flatMap((u) => [u.description, ...u.stats.map((s) => s.label)])])]),
  ...[...items, ...events].flatMap((i) => [i.description, ...(i.extra ?? []), ...i.stats.map((s) => s.label)])];
const todo = [...new Set(texts)].filter((t) => t && !vi[t]);
console.log(JSON.stringify(todo, null, 1));
// Shows as a yellow annotation on the workflow run.
if (todo.length && process.env.GITHUB_ACTIONS) console.log(`::warning title=Chưa dịch::Còn ${todo.length} đoạn chưa có tiếng Việt, thêm vào src/translations/vi.json`);
