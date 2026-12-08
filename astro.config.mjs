// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Sitemap policy (2026-12-03): thin tag pages (<= THIN_TAG_MAX posts) are noindex + left out of the sitemap
// (keep THIN_TAG_MAX in sync with src/lib/posts.ts), /blog/music/ is canonical to /music/ so it is left out,
// and every URL gets a lastmod (post dates for content pages, build date for the rest).
const THIN_TAG_MAX = 2;
const postsDir = fileURLToPath(new URL('./src/content/posts/', import.meta.url));
const posts = [];
for (const f of readdirSync(postsDir)) {
  if (!/\.mdx?$/.test(f)) continue;
  const fm = (readFileSync(postsDir + f, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  if (/^draft:\s*true\s*$/m.test(fm)) continue;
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
        item.lastmod = iso(d || buildDate);
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
  },
});
