import list from '../data/wallpapers.json';
import appUi from '../data/app-ui-wallpapers.json';
import { url } from './url';
import { openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';
import { WALL_PER_PAGE, categoryGroups, catSlug, fileOfVariant, pageCount, sortWallpapers } from './gallery-shared.mjs';

export type Variant = { key: string; label: string; width: number; height: number; format?: string; preview: string; source: { type: 'demo' | 'local'; file: string } | { type: 'drive'; key: string } };
export type Wall = { id: string; title: string; category: string; tags: string[]; style: string; date: string; alt: string; description?: string; variants: Variant[] };
export type Group = { slug: string; name: string; items: Wall[] };

export const walls: Wall[] = sortWallpapers([...(list as Wall[]), ...(appUi as Wall[])]);
export const groups: Group[] = categoryGroups(walls);
const groupMap = new Map(groups.map(g => [g.slug, g]));
const indexOf = new Map(walls.map((w, i) => [w.id, i]));
const titleCount = walls.reduce((m, w) => m.set(w.title, (m.get(w.title) ?? 0) + 1), new Map<string, number>());
const titleStyleCount = walls.reduce((m, w) => m.set(w.title + '\u0000' + w.style, (m.get(w.title + '\u0000' + w.style) ?? 0) + 1), new Map<string, number>());

export const galleryPages = pageCount(walls.length, WALL_PER_PAGE);
export const PER_PAGE = WALL_PER_PAGE;
export const isAppUi = (w: Wall) => w.category === 'App UI';
export const groupOf = (w: Wall) => groupMap.get(catSlug(w.category));
export const wallUrl = (id: string) => url('/wallpapers/' + id + '/');
export const catUrl = (slug: string, page = 1) => url('/wallpapers/c/' + slug + '/' + (page > 1 ? page + '/' : ''));
export const galleryUrl = (page = 1) => page > 1 ? url('/wallpapers/page/' + page + '/') : url('/wallpapers/');
export const fileUrl = (v: Variant) => { const f = fileOfVariant(v); return f ? url(f) : undefined; };
export const clean = (s = '') => s.replace(/\.{2,}/g, '.').replace(/\s+/g, ' ').trim();
const cut = (s: string, n: number) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';

export function displayTitle(w: Wall) {
  if ((titleCount.get(w.title) ?? 0) < 2) return w.title;
  const tail = (titleStyleCount.get(w.title + '\u0000' + w.style) ?? 0) > 1 ? ' ' + (w.id.match(/\d+$/)?.[0] ?? w.id) + '번' : '';
  return w.title + ' · ' + (w.style || w.id) + tail;
}
export function appUiName(w: Wall) { return clean(w.alt.replace(/\s*\([^)]*\)\s*$/, '')); }
export function pageTitle(w: Wall) {
  return isAppUi(w) ? appUiName(w) + ' 앱 UI 시안' : displayTitle(w) + ' 배경화면';
}
export function dims(w: Wall) { return w.variants.map(v => v.label + ' ' + v.width + '×' + v.height).join(', '); }
export function metaDescription(w: Wall) {
  const alt = clean(w.alt).replace(/[.]$/, '');
  const text = isAppUi(w)
    ? alt + '. ' + (w.style || 'HTML 시안') + '으로 만든 창작 앱 UI 시안 한 장면이에요. WebP 원본을 내려받을 수 있어요.'
    : alt + '. ' + w.category + ' · ' + w.style + ' 배경화면(' + dims(w) + ') WebP 원본 무료 다운로드.';
  return cut(text, 160);
}
export function primary(w: Wall) { return w.variants.find(v => v.key === 'desktop') ?? w.variants[0]; }
export function thumbVariant(w: Wall, i: number) { return w.variants.find(v => v.key === (i % 3 === 0 ? 'phone' : 'desktop')) ?? w.variants[0]; }
export function tagsOf(w: Wall) {
  const words = new Set(w.title.split(/\s+/));
  return [...new Set(w.tags)].filter(t => t && t !== w.category && t !== w.style && !words.has(t) && t.length > 1).slice(0, 8);
}
export function neighbors(w: Wall) {
  const i = indexOf.get(w.id) ?? 0;
  return { prev: i > 0 ? walls[i - 1] : undefined, next: i < walls.length - 1 ? walls[i + 1] : undefined };
}
export function related(w: Wall, n = 8) {
  const pool = (groupOf(w)?.items ?? walls.filter(x => x.category === w.category));
  const at = pool.findIndex(x => x.id === w.id);
  const out: Wall[] = [];
  for (let d = 1; out.length < n && (at - d >= 0 || at + d < pool.length); d++) {
    if (at + d < pool.length) out.push(pool[at + d]);
    if (out.length < n && at - d >= 0) out.push(pool[at - d]);
  }
  if (out.length < n) for (const x of walls) { if (out.length >= n) break; if (x.id !== w.id && !out.includes(x) && x.style === w.style) out.push(x); }
  return out.slice(0, n);
}
export function groupDescription(g: Group, page: number, pages: number) {
  const start = (page - 1) * PER_PAGE;
  const sample = g.items.slice(start, start + 3).map(x => isAppUi(x) ? appUiName(x) : displayTitle(x)).join(', ');
  const head = g.slug === 'app-ui'
    ? '창작 앱 UI 시안 ' + g.items.length + '점을 모았어요.'
    : g.name + ' 분류 오리지널 배경화면 ' + g.items.length + '점. 휴대폰과 데스크톱 WebP 원본을 내려받을 수 있어요.';
  return cut(head + (pages > 1 ? ' ' + page + '/' + pages + '쪽: ' : ' 예: ') + sample + '.', 160);
}

// Real pixel width of a WebP file under public/ (reads the RIFF header only), for honest srcset descriptors.
const widthCache = new Map<string, number | undefined>();
export function webpWidth(publicPath: string): number | undefined {
  if (widthCache.has(publicPath)) return widthCache.get(publicPath);
  let width: number | undefined;
  try {
    const fd = openSync(join(process.cwd(), 'public', publicPath), 'r');
    const b = Buffer.alloc(30); readSync(fd, b, 0, 30, 0); closeSync(fd);
    const kind = b.toString('ascii', 12, 16);
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      if (kind === 'VP8X') width = 1 + b.readUIntLE(24, 3);
      else if (kind === 'VP8 ') width = b.readUInt16LE(26) & 0x3fff;
      else if (kind === 'VP8L') width = 1 + (((b[22] & 0x3f) << 8) | b[21]);
    }
  } catch { width = undefined; }
  widthCache.set(publicPath, width);
  return width;
}
