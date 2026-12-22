# Phase 1b data contract

`scripts/fetch-data.mjs` writes these files. Pages only read them. All game text stays English.
All text fields are plain text: no HTML, no SVG.

`src/data/meta.json`
```json
{ "fetched": "2026-12-22", "source": "https://api.deadlock-api.com",
  "game": { "version": 6916, "date": "2026-12-20" },
  "patch": { "title": "...", "date": "2026-12-20", "link": "https://store.steampowered.com/..." } }
```

`src/data/heroes.json` (playable heroes only, sorted by name)
```json
[{ "slug": "infernus", "name": "Infernus", "image": "https://...webp", "complexity": 1,
   "gunTag": "Rapid Fire", "tags": ["Arsonist"], "summary": "role/playstyle text or empty",
   "abilities": [{ "name": "Catalyst", "image": "https://...", "ultimate": false,
                   "description": "text", "stats": [{ "label": "Cooldown", "value": "30s" }] }] }]
```
`abilities` holds the 4 signature abilities in in-game order; the fourth is the ultimate.

`src/data/items.json` (shopable items only, sorted by cost then name)
```json
[{ "slug": "extra-health", "name": "Extra Health", "slot": "vitality", "tier": 1, "cost": 800,
   "active": false, "image": "https://...", "description": "text or empty",
   "stats": [{ "label": "Bonus Health", "value": "+175" }], "components": ["slug"] }]
```
`slot` is `weapon`, `vitality` or `spirit`.
