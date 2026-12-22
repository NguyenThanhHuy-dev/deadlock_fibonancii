// Pure parsing for the player tracker (asserted in scripts/check.mjs). API values are untrusted.
const STEAM64_BASE = 76561197960265728n;

/** Account id from an account id, SteamID64 or profile URL; null means "search by name". */
export function accountId(input) {
  const s = String(input ?? '').trim();
  const digits = s.match(/^(?:https?:\/\/steamcommunity\.com\/profiles\/)?(\d{1,17})\/?$/)?.[1];
  if (!digits) return null;
  const n = BigInt(digits);
  const id = n >= STEAM64_BASE ? n - STEAM64_BASE : n;
  return id > 0n && id < 2n ** 32n ? Number(id) : null;
}

export function httpsUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password ? u.href : '';
  } catch {
    return '';
  }
}

/** 'win', 'loss' or 'unscored'. Outcome is 0 on many older matches. */
export function outcome(m) {
  if (m.player_match_outcome === 1) return 'win';
  if (m.player_match_outcome === 2) return 'loss';
  if (m.player_match_outcome) return 'unscored';
  return m.match_result === m.player_team ? 'win' : 'loss';
}

export const topHeroes = (stats, n = 5) => [...stats].sort((a, b) => b.matches_played - a.matches_played).slice(0, n);
export const lastMatches = (matches, n = 20) => [...matches].sort((a, b) => b.start_time - a.start_time).slice(0, n);
export const kda = (k, d, a) => (k + a) / Math.max(d, 1);

/** Ids of items still held at the end, in buy order, limited to `known` (shop items, not ability upgrades). */
export const finalItems = (items, known) =>
  [...new Set((items ?? []).filter((i) => !i.sold_time_s && known[i.item_id]).map((i) => i.item_id))];

/** Recently viewed list: newest first, unique, capped. Tolerates a corrupted store. */
export const addRecent = (list, entry, max = 8) =>
  [entry, ...(Array.isArray(list) ? list : []).filter((e) => e && e.id !== entry.id)].slice(0, max);

/** Playstyle petals: hero-stats rows (checked against the metrics endpoint on one account) and the matching metric. */
export const PETALS = [
  { key: 'kills', metric: 'kills', total: 'kills' },
  { key: 'assists', metric: 'assists', total: 'assists' },
  { key: 'survival', metric: 'deaths', total: 'deaths', inverted: true },
  { key: 'souls', metric: 'net_worth_per_min', rate: 'networth_per_min' },
  { key: 'damage', metric: 'player_damage_per_min', rate: 'damage_per_min' },
  { key: 'objective', metric: 'boss_damage_per_min', rate: 'obj_damage_per_min' },
  { key: 'accuracy', metric: 'accuracy', rate: 'accuracy' },
  { key: 'denies', metric: 'denies', rate: 'denies_per_match' },
];
export const MIN_MATCHES = 10;

/** Estimated percentile (1-99) of `value`, interpolated between the `percentileN` points; null if unknown. */
export function percentile(value, dist) {
  const points = [1, 5, 10, 25, 50, 75, 90, 95, 99]
    .map((p) => [p, dist?.[`percentile${p}`]])
    .filter(([, v]) => Number.isFinite(v));
  if (points.length < 2 || !Number.isFinite(value)) return null;
  const tied = points.filter(([, v]) => v === value);
  if (tied.length) return (tied[0][0] + tied.at(-1)[0]) / 2;
  const i = points.findIndex(([, v]) => v > value);
  if (i === 0) return points[0][0];
  if (i < 0) return points.at(-1)[0];
  const [[p0, v0], [p1, v1]] = [points[i - 1], points[i]];
  return p0 + ((value - v0) / (v1 - v0)) * (p1 - p0);
}

export const matchCount = (stats) => stats.reduce((n, s) => n + (Number(s.matches_played) || 0), 0);

/** Match-weighted average per petal against `metrics`. Petals without comparable data are dropped. */
export function playstyle(stats, metrics) {
  const matches = matchCount(stats);
  return PETALS.flatMap(({ key, metric, total, rate, inverted }) => {
    const value = stats.reduce((sum, s) => sum + (total ? s[total] : s[rate] * s.matches_played), 0) / matches;
    const p = percentile(value, metrics?.[metric]);
    return p === null ? [] : [{ key, value, pct: Math.round(inverted ? 100 - p : p) }];
  });
}

export const band = (pct) => (pct >= 65 ? 'high' : pct >= 40 ? 'mid' : 'low');

/** Hero-stats rows from several modes, one row per hero. Souls per minute is weighted by match count. */
export function mergeStats(rows) {
  const by = new Map();
  for (const r of rows) {
    const sum = by.get(r.hero_id) ?? { hero_id: r.hero_id, matches_played: 0, wins: 0, kills: 0, deaths: 0, assists: 0, networth_per_min: 0 };
    const n = Number(r.matches_played) || 0;
    const total = sum.matches_played + n;
    if (total) sum.networth_per_min = (sum.networth_per_min * sum.matches_played + (Number(r.networth_per_min) || 0) * n) / total;
    sum.matches_played = total;
    for (const k of ['wins', 'kills', 'deaths', 'assists']) sum[k] += Number(r[k]) || 0;
    by.set(r.hero_id, sum);
  }
  return [...by.values()];
}

/** Totals over hero-stats rows. */
export function totals(rows) {
  const t = { matches: 0, wins: 0, kills: 0, deaths: 0, assists: 0 };
  for (const r of rows) {
    t.matches += Number(r.matches_played) || 0;
    for (const k of ['wins', 'kills', 'deaths', 'assists']) t[k] += Number(r[k]) || 0;
  }
  return t;
}
