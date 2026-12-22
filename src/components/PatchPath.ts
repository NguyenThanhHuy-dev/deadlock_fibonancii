export const patchPath = (p: { title: string; date: string }) =>
  `patches/${p.date}-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/`;
