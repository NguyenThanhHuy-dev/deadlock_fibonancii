// Build only: game data points at full-size images on a third-party host. Download each one,
// resize it to what the pages show and serve it from /_astro/img/. Source JSON stays unchanged.
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const DATA = /src\/data\/(heroes|items|event-items|map)\.json$/;
const PARALLEL = 8;

const files = new Map(); // output name -> bytes
const jobs = new Map(); // "width url" -> promise of the new URL
let running = 0;
const queue = [];
const slot = async (task) => {
  while (running >= PARALLEL) await new Promise((r) => queue.push(r));
  running++;
  try { return await task(); } finally { running--; queue.shift()?.(); }
};

const local = (url, width) => {
  const key = `${width} ${url}`;
  if (!jobs.has(key)) jobs.set(key, slot(async () => {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      let image = sharp(Buffer.from(await res.arrayBuffer()));
      if (width) image = image.resize({ width, withoutEnlargement: true });
      const bytes = await image.webp({ quality: width === 280 ? 72 : 82 }).toBuffer();
      // Named by content, so the files can be cached forever.
      const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}.webp`;
      files.set(name, bytes);
      return `/_astro/img/${name}`;
    } catch (error) {
      console.warn(`image kept remote: ${url} (${error.message})`);
      return url;
    }
  }));
  return jobs.get(key);
};

// The portrait's strongest colour as a hue (0-359): its page and poster are tinted with it.
async function hue(url) {
  const bytes = files.get(url.split('/').pop());
  if (!bytes) return undefined; // download failed, the page falls back to blue
  const { data } = await sharp(bytes).resize(60).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = Array(24).fill(0);
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = data.subarray(i, i + 4);
    const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    if (a < 40 || d < 25) continue; // transparent or grey
    const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    bins[Math.floor(h * 4) % 24] += d * max;
  }
  return bins.indexOf(Math.max(...bins)) * 15 + 7;
}

// Widths are about twice the largest size shown. 0 keeps the size: the map can be zoomed.
async function rewrite(value, width, hero = false) {
  if (typeof value === 'string') return value.startsWith('https://assets-bucket.deadlock-api.com/') ? local(value, width) : value;
  if (Array.isArray(value)) return Promise.all(value.map((v) => rewrite(v, width, hero)));
  if (!value || typeof value !== 'object') return value;
  const isHero = hero || 'abilities' in value;
  const result = Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => {
    const size = width === 0 ? 0 : k === 'icon' ? 128 : k === 'image' && 'abilities' in value ? 280 : 112;
    return [k, await rewrite(v, size, isHero && k !== 'abilities')];
  })));
  if ('abilities' in value && width !== 0) result.hue = await hue(result.image);
  return result;
}

export const localImagesPlugin = {
  name: 'local-images',
  apply: 'build',
  enforce: 'pre',
  async transform(code, id) {
    const file = id.split('?')[0].match(DATA)?.[1];
    if (!file) return;
    return { code: JSON.stringify(await rewrite(JSON.parse(code), file === 'map' ? 0 : 112)), map: null };
  },
};

export const localImages = {
  name: 'local-images',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      await mkdir(new URL('_astro/img/', dir), { recursive: true });
      await Promise.all([...files].map(([name, bytes]) => writeFile(new URL(`_astro/img/${name}`, dir), bytes)));
      logger.info(`${files.size} game images served locally`);
    },
  },
};
