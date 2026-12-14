// Shared by astro.config.mjs (sitemap) and the gallery pages, so URLs and sitemap entries always agree.
// URL policy (2026-12-14): every wallpaper/App UI item has /blog/wallpapers/<id>/ (id from src/data/*.json, never renamed),
// categories with >= CATEGORY_MIN items get /blog/wallpapers/c/<slug>/[n/], every 3D model has /blog/3d/<id>/.
export const WALL_PER_PAGE = 60;
export const MODEL_PER_PAGE = 96;
export const CATEGORY_MIN = 6;

export function catSlug(name) {
  return String(name ?? '').normalize('NFKC').trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'etc';
}

// Newest first; for the same date, the row appended later comes first. Stable for a given data file.
export function sortWallpapers(rows) {
  return rows.map((r, i) => ({ r, i })).sort((a, b) => String(b.r.date).localeCompare(String(a.r.date)) || b.i - a.i).map(x => x.r);
}

// Category groups keyed by slug (names that normalize to the same slug are merged; the most common spelling labels it).
export function categoryGroups(items) {
  const bySlug = new Map();
  for (const it of items) {
    const slug = catSlug(it.category);
    const g = bySlug.get(slug) ?? { slug, names: new Map(), items: [] };
    g.names.set(it.category, (g.names.get(it.category) ?? 0) + 1);
    g.items.push(it);
    bySlug.set(slug, g);
  }
  return [...bySlug.values()]
    .filter(g => g.items.length >= CATEGORY_MIN)
    .map(g => ({ slug: g.slug, name: [...g.names].sort((a, b) => b[1] - a[1])[0][0], items: g.items }))
    .sort((a, b) => (b.slug === 'app-ui') - (a.slug === 'app-ui') || b.items.length - a.items.length || a.slug.localeCompare(b.slug));
}

export function pageCount(n, per) { return Math.max(1, Math.ceil(n / per)); }

export function fileOfVariant(v) {
  if (v.source?.type === 'demo') return v.source.file.replace(/\.svg$/, '.png');
  if (v.source?.type === 'local') return v.source.file;
  return undefined;
}

// Newest model first (models.json is append-only).
export function sortModels(models) { return [...models].reverse(); }
