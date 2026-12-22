// Shared by the search dialog and scripts/check.mjs.
export const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();

/** Entries are { n: name, k: extra keywords }. Name matches rank above keyword matches. */
export function search(entries, query, limit = 12) {
  const q = fold(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  return entries
    .map((e) => {
      const name = fold(e.n);
      const all = `${name} ${fold(e.k)}`;
      const rank = name.startsWith(q) ? 0 : name.includes(q) ? 1 : words.every((w) => all.includes(w)) ? 2 : 3;
      return { e, rank };
    })
    .filter((r) => r.rank < 3)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map((r) => r.e);
}
