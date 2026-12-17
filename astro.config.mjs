// @ts-check
import { defineConfig } from 'astro/config';
import { parse as parseYaml } from 'yaml';
import { isPublishableStatus, postImageStatus } from './src/lib/post-image-gate.mjs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { categoryGroups, catSlug, fileOfVariant, sortModels, sortWallpapers } from './src/lib/gallery-shared.mjs';
import { fileURLToPath } from 'node:url';

// Sitemap policy (2026-12-03): thin tag pages (<= THIN_TAG_MAX posts) are noindex + left out of the sitemap
// (keep THIN_TAG_MAX in sync with src/lib/posts.ts), /blog/music/ is canonical to /music/ so it is left out,
// and every URL gets a lastmod (post dates for content pages, build date for the rest).
const THIN_TAG_MAX = 2;
const postsDir = fileURLToPath(new URL('./src/content/posts/', import.meta.url));
const posts = [];
for (const f of readdirSync(postsDir)) {
  if (!/\.mdx?$/.test(f)) continue;
  const raw = readFileSync(postsDir + f, 'utf8');
  const meta = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!meta) continue;
  const fm = meta[1];
  const attrs = parseYaml(fm);
  if (!attrs || typeof attrs !== 'object' || attrs.draft === true) continue;
  const slug = f.replace(/\.mdx?$/, '');
  const status = postImageStatus({ id: slug, body: raw.slice(meta[0].length),
                                  thumbnail: attrs.thumbnail || null });
  if (!isPublishableStatus(status)) {
    if (process.argv.includes('build')) console.warn('[post-image-gate] Held ' + slug + ': ' + status);
    continue;
  }
  const get = (k) => (fm.match(new RegExp('^' + k + ':\\s*"?([^"\\r\\n]+?)"?\\s*$', 'm')) || [])[1];
  const date = new Date(get('updatedDate') || get('pubDate') || 0);
  const t = (fm.match(/^tags:\s*\[(.*)\]\s*$/m) || [])[1] || '';
  let tags = [];
  try { tags = JSON.parse('[' + t + ']'); } catch { tags = t.split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean); }
  posts.push({ slug: f.replace(/\.mdx?$/, ''), date: isNaN(+date) ? null : date, tags, category: get('category') });
}
const iso = (d) => d.toISOString();
const newest = (list) => list.reduce((m, p) => (p.date && (!m || p.date > m) ? p.date : m), null);
const tagPosts = new Map();
for (const p of posts) for (const t of p.tags) tagPosts.set(t, [...(tagPosts.get(t) || []), p]);
const thinTags = new Set([...tagPosts].filter(([, v]) => v.length <= THIN_TAG_MAX).map(([k]) => k));
const buildDate = new Date();

// Gallery sitemap policy (2026-12-14): per-work wallpaper/App UI pages and per-model 3D pages carry image:image entries
// (full-size wallpaper files, 3D preview PNGs) and their own lastmod; design previews (/blog/wallpapers-preview/,
// /blog/3d/preview-a|b/) are noindex and left out. Data is read from the same files the pages are built from.
const readJson = (rel) => JSON.parse(readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8'));
const walls = sortWallpapers([...readJson('./src/data/wallpapers.json'), ...readJson('./src/data/app-ui-wallpapers.json')]);
const wallById = new Map(walls.map((w) => [w.id, w]));
const wallGroups = new Map(categoryGroups(walls).map((g) => [g.slug, g]));
const newestWall = walls[0] ? new Date(walls[0].date) : null;
let models = [];
try { models = sortModels(readJson('./public/3d/models.json').models); } catch { models = []; }
const publicDir = fileURLToPath(new URL('./public/', import.meta.url));
const modelDate = (m) => { try { return statSync(publicDir + m.preview.replace(/^\/blog\//, '')).mtime; } catch { return null; } };
const modelById = new Map(models.map((m) => [m.id, m]));
const newestModel = models.reduce((d, m) => { const x = modelDate(m); return x && (!d || x > d) ? x : d; }, null);
const absUrl = (path) => new URL(path, process.env.SITE_URL || 'https://dustfactory.dev').href;
const pilot = readJson('./src/data/noindex-pilot-20261215.json');
const pilotNoindex = new Set([
  ...pilot.wallpapers.map((id) => '/blog/wallpapers/' + id),
  ...pilot.models.map((id) => '/blog/3d/' + id),
]);
const noSitemap = new Set(['/blog/wallpapers-preview', '/blog/3d/preview-a', '/blog/3d/preview-b', '/blog/wallpapers/index.json']);
const allNewest = newest(posts) || buildDate;

export default defineConfig({
  site: process.env.SITE_URL || 'https://dustfactory.dev',
  base: '/blog',
  trailingSlash: 'ignore',
  redirects: {
    '/wallpaper': '/blog/wallpapers/',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const path = decodeURIComponent(new URL(page).pathname);
        if (pilotNoindex.has(path.replace(/\/$/, ''))) return false;
        if (noSitemap.has(path.replace(/\/$/, ''))) return false;
        if (path === '/blog/music' || path === '/blog/music/') return false;
        if (path === '/blog/music/preview' || path === '/blog/music/preview/') return false;
        const m = path.match(/^\/blog\/tags\/([^/]+)\/?$/);
        if (m && thinTags.has(m[1])) return false;
        return true;
      },
      serialize: (item) => {
        const path = decodeURIComponent(new URL(item.url).pathname);
        let d = null;
        let m;
        if ((m = path.match(/^\/blog\/posts\/([^/]+)\/?$/))) d = (posts.find((p) => p.slug.toLowerCase() === m[1].toLowerCase()) || {}).date;
        else if ((m = path.match(/^\/blog\/tags\/([^/]+)\/?$/))) d = newest(tagPosts.get(m[1]) || []);
        else if ((m = path.match(/^\/blog\/categories\/([^/]+)\/?$/))) d = newest(posts.filter((p) => p.category === m[1]));
        else if (path === '/blog' || path === '/blog/' || /^\/blog\/(tags|categories)\/?$/.test(path)) d = allNewest;
        else if ((m = path.match(/^\/blog\/wallpapers\/c\/([^/]+)\/(?:\d+\/)?$/))) { const g = wallGroups.get(m[1]); d = g && g.items[0] ? new Date(g.items[0].date) : newestWall; }
        else if (/^\/blog\/wallpapers\/(?:page\/\d+\/)?$/.test(path)) d = newestWall;
        else if ((m = path.match(/^\/blog\/wallpapers\/([^/]+)\/$/)) && wallById.has(m[1])) {
          const w = wallById.get(m[1]);
          d = new Date(w.date);
          item.img = w.variants.map((v) => ({ url: absUrl('/blog' + (fileOfVariant(v) || v.preview)), title: w.title + (w.variants.length > 1 ? ' (' + v.label + ')' : ''), caption: w.alt }));
        }
        else if (/^\/blog\/3d\/(?:page\/\d+\/)?$/.test(path)) d = newestModel;
        else if ((m = path.match(/^\/blog\/3d\/([^/]+)\/$/)) && modelById.has(m[1])) {
          const md = modelById.get(m[1]);
          d = modelDate(md);
          item.img = [{ url: absUrl(md.preview), title: md.name + ' 3D 모델', caption: md.description || md.name }];
        }
        item.lastmod = iso(d || buildDate);
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
  },
});
