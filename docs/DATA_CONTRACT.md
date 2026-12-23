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
[{ "slug": "infernus", "id": 1, "name": "Infernus", "image": "https://...webp", "icon": "https://...small webp", "complexity": 1,
   "gunTag": "Rapid Fire", "tags": ["Arsonist"], "summary": "role/playstyle text or empty",
   "abilities": [{ "name": "Catalyst", "image": "https://...", "ultimate": false,
                   "description": "text", "stats": [{ "label": "Cooldown", "value": "30s" }],
                   "upgrades": [{ "description": "text", "stats": [] }] }] }]
```
`abilities` holds the 4 signature abilities in in-game order; the fourth is the ultimate. `upgrades` is always 3 tiers: the source text, or (when it has none) an empty `description` and the bonuses in `stats`. Items with no display name yet (name = class name) are left out.

`src/data/event-items.json`: temporary event gifts (image under `/seasonal/`), same shape as items plus `event: true` and `extra` (further paragraphs, may be `[]`), slug `event-...`, name and description from the game localization file (SteamDB GameTracking-Deadlock), else derived from the class name. May be `[]`. Not used by stats, builds or counters.

`src/data/items.json` (shopable items only, sorted by cost then name)
```json
[{ "slug": "extra-health", "id": 123, "name": "Extra Health", "slot": "vitality", "tier": 1, "cost": 800,
   "active": false, "image": "https://...", "description": "text or empty",
   "stats": [{ "label": "Bonus Health", "value": "+175" }], "components": ["slug"] }]
```
`slot` is `weapon`, `vitality` or `spirit`.

# Phase 2 data contract

`scripts/fetch-stats.mjs` writes these files. Window: the last 14 days.

`src/data/tiers.json`
```json
{ "from": "2026-12-08", "to": "2026-12-22", "minMatches": 200,
  "brackets": [{ "mode": "standard", "rank": "all", "matches": 12345,
                 "heroes": [{ "slug": "infernus", "matches": 900, "winRate": 0.512, "pickRate": 0.21, "tier": "A" }] }] }
```
`mode` is `standard` (game_mode normal, match_mode unranked), `ranked` or `street_brawl`.
`rank` is `all`, `low`, `mid` or `high` (badge ranges; street_brawl has `all` only). A bracket with no data is omitted.
`tier` is S (winRate >= 0.53), A (>= 0.51), B (>= 0.49), C (>= 0.47), D (below). Heroes under `minMatches` are omitted.

`src/data/hero-meta.json` (keyed by hero slug, standard and ranked together)
```json
{ "infernus": {
    "items": [{ "slug": "extra-health", "matches": 500, "winRate": 0.55, "phase": "early" }],
    "counters": [{ "slug": "seven", "matches": 300, "winRate": 0.45 }],
    "synergies": [{ "slug": "paige", "matches": 300, "winRate": 0.56 }],
    "order": { "matches": 900, "steps": [1, 1, 2] } } }
```
`items`: most bought items, up to 6 per phase (`early` cost <= 800, `mid` 1600-3200, `late` 6400).
`counters`: up to 5 enemy heroes this hero wins least against; `winRate` is this hero's.
`synergies`: up to 5 allies with the best win rate together.
`order` (may be missing): the most used 16-step upgrade order; each step is an ability slot 1-4, the first pick of a slot unlocks it, later picks are tiers 1-3.

`src/data/patches.json` (newest first, up to 10)
```json
[{ "title": "...", "date": "2026-12-20", "link": "https://...", "source": "steam", "lines": ["plain text"] }]
```

# Phase 3 post format

One file per language: `src/content/posts/<en|vi>/<slug>.md`. Both languages use the same slug when both exist;
a post may exist in one language only.

```yaml
---
title: "..."
summary: "one or two sentences"
topic: counter        # counter | guide | fact-check
date: 2026-12-22
updated: 2026-12-22   # optional
author: "..."
items: [healbane]     # optional item slugs from src/data/items.json
heroes: [abrams]      # optional hero slugs from src/data/heroes.json
sources:
  - name: "..."
    url: https://...
---
```
