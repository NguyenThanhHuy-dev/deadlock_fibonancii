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
