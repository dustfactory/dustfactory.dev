// Image-less posts already present on the live site at activation retain their URLs.
// Newly visible articles must have a real thumbnail and two distinct, described figures.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const inventoryCache = new Map();
const fileCache = new Map();
const checked = new Map();
const slugs = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const placeholder = /(?:placeholder|place-holder|fallback|dummy|default-thumbnail|coming-soon|임시|준비 중|이미지 없음)/i;

function knownPublished(root) {
  if (!inventoryCache.has(root)) {
    const data = JSON.parse(readFileSync(join(root, 'src/data/post-image-legacy-20261217.json'), 'utf8'));
    if (!Array.isArray(data.slugs) || !data.slugs.length ||
        data.slugs.some((s) => typeof s !== 'string' || !slugs.test(s)) ||
        new Set(data.slugs).size !== data.slugs.length) throw new Error('Invalid publication image-gate legacy baseline');
    inventoryCache.set(root, new Set(data.slugs));
  }
  return inventoryCache.get(root);
}

const cleanAlt = (value) => typeof value === 'string' ? value.trim().replace(/\s+/gu, ' ') : '';
const described = (value) => {
  const alt = cleanAlt(value);
  return [...alt.replace(/\s/gu, '')].length >= 8 && !placeholder.test(alt);
};

function identifyImage(root, id, src) {
  if (typeof src !== 'string') return null;
  const clean = src.replace(/^\/blog\//, '/');
  const own = '/images/' + id + '/';
  if (!clean.startsWith(own)) return null;
  const filename = clean.slice(own.length);
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:webp|png|jpe?g|avif)$/iu.test(filename) ||
      filename.includes('..') || placeholder.test(filename)) return null;
  const key = root + '\0' + clean;
  if (fileCache.has(key)) return fileCache.get(key);
  let result = null;
  try {
    const base = realpathSync(join(root, 'public'));
    const path = join(base, clean);
    if (realpathSync(path) !== path || !path.startsWith(base + sep)) throw new Error('Asset outside expected image path');
    const stat = statSync(path);
    if (!stat.isFile() || stat.size < 64 || stat.size > 20 * 1024 * 1024) throw new Error('Unexpected media size');
    const dims = execFileSync('magick', ['identify', '-ping', '-format', '%m %w %h\n', path],
      { stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', timeout: 5000, maxBuffer: 4096 }).trim();
    const m = dims.match(/^(WEBP|PNG|JPEG|AVIF|HEIC) ([0-9]+) ([0-9]+)$/);
    if (!m || +m[2] < 160 || +m[3] < 100) throw new Error('Image too small or not a static raster');
    result = { hash: createHash('sha256').update(readFileSync(path)).digest('hex'), width: +m[2], height: +m[3] };
  } catch { /* no file, broken content, unsafe path or unknown format: hold */ }
  fileCache.set(key, result);
  return result;
}

// Accept concrete Markdown / raw HTML figures; don't count fenced/indented code,
// inline examples, comments, hidden elements, remote URLs, generic placeholders or SVG tracking pixels.
const hidden = (attrs) =>
  /(?:^|\s)hidden(?=\s|=|$)|\baria-hidden\s*=\s*["']true|display\s*:\s*none|visibility\s*:\s*hidden|\bopacity\s*:\s*0\b|\b(?:width|height)\s*=\s*["']?0(?:["'\s/]|$)/iu.test(attrs) ||
  [...attrs.matchAll(/\bclass\s*=\s*["']([^"']*)["']/giu)].some((x) =>
    x[1].split(/\s+/u).some((v) => /^(?:hidden|sr-only|visually-hidden|is-hidden|d-none|invisible)$/iu.test(v)));
function bodyFigures(raw) {
  const figs = [];
  const parents = [];
  const tags = /<\/?(article|aside|details|div|figure|fieldset|section|span|script|style|template)\b[^>]*>/giu;
  let fence;
  const body = raw.replace(/<!--[\s\S]*?(?:-->|$)/gu, '');
  for (let line of body.split(/\r?\n/u)) {
    if (/^(?: {4}|\t)/.test(line)) continue;
    line = line.replace(/^ {0,3}/, '');
    const open = line.match(/^(`{3,}|~{3,})/);
    if (open) {
      const mark = open[1];
      if (!fence) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length && !line.slice(mark.length).trim()) fence = null;
      continue;
    }
    if (fence) continue;
    // Raw containers may conceal both HTML figures and Markdown images.
    for (const token of line.matchAll(tags)) {
      const name = token[1].toLowerCase();
      if (token[0][1] === '/') {
        const index = parents.findLastIndex((v) => v.name === name);
        if (index >= 0) parents.splice(index);
      } else if (!token[0].endsWith('/>')) {
        parents.push({ name, hidden: /^(details|script|style|template)$/.test(name) || hidden(token[0].slice(name.length+1,-1)) });
      }
    }
    if (parents.some((v) => v.hidden)) continue;
    const md = line.match(/^!\[([^\]\n]+)\]\((\/[^\s)]+)\)\s*$/u);
    if (md) { figs.push({ src: md[2], alt: md[1] }); continue; }
    const html = line.match(/^<img\b([^>]+)\/?>(?:<\/img>)?\s*$/iu);
    if (!html || hidden(html[1])) continue;
    const fields = new Map();
    for (const a of html[1].matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gu)) {
      const name = a[1].toLowerCase();
      if (fields.has(name)) { fields.clear(); break; }
      fields.set(name, a[2] ?? a[3]);
    }
    figs.push({ src: fields.get('src'), alt: fields.get('alt') });
  }
  return figs;
}

export function postImageStatus({ id, body, thumbnail, draft = false, root = process.cwd() }) {
  root = resolve(root);
  if (draft) return 'draft';
  if (knownPublished(root).has(id)) return 'already-public';
  if (!id || !slugs.test(id) || typeof body !== 'string' || !body.trim()) return 'body-missing';
  const key = root + '\0' + id + '\0' + createHash('sha256')
    .update(JSON.stringify([body, thumbnail])).digest('hex');
  if (checked.has(key)) return checked.get(key);
  const finish = (reason) => (checked.set(key, reason), reason);
  const cover = described(thumbnail?.alt) && identifyImage(root, id, thumbnail.src);
  if (!cover || thumbnail.width !== cover.width || thumbnail.height !== cover.height) return finish('thumbnail-missing-or-invalid');
  const altTexts = new Set([cleanAlt(thumbnail.alt)]);
  const hashes = new Set([cover.hash]);
  for (const img of bodyFigures(body)) {
    if (!described(img.alt) || altTexts.has(cleanAlt(img.alt))) continue;
    // Body HTML/Markdown routes are rendered verbatim. /images is valid for
    // thumbnail metadata, but it would bypass the physical /blog public prefix here.
    if (typeof img.src !== 'string' || !img.src.startsWith('/blog/images/' + id + '/')) continue;
    const source = identifyImage(root, id, img.src);
    if (!source || hashes.has(source.hash)) continue;
    hashes.add(source.hash);
    altTexts.add(cleanAlt(img.alt));
  }
  return finish(hashes.size >= 3 ? 'ready' : 'fewer-than-two-distinct-described-figures');
}

export const isPublishableStatus = (status) => status === 'ready' || status === 'already-public';
