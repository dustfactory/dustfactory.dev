// Copy an Astro-built player to the existing root site's static inputs.
// This script does not build or publish either site.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join, basename } from 'node:path';
const [blogDist, landingPublic] = process.argv.slice(2);
if (!blogDist || !landingPublic) throw new Error('usage: node sync-music-entry.mjs BLOG_DIST LANDING_PUBLIC');
const build = resolve(blogDist);
const source = await readFile(join(build, 'music/index.html'), 'utf8');
if (!source.includes('data-catalog="/blog/music/tracks.json"') || !/\/blog\/music\/player(?:-v[0-9]+)?\.js/.test(source)
    || !source.includes('rel="canonical" href="https://dustfactory.dev/music/"')) throw new Error('Expected a production music page with its root canonical URL');
const assets = new Set(Array.from(source.matchAll(/\/blog\/_astro\/[A-Za-z0-9_.-]+\.(?:css|m?js)/g), m => basename(m[0])));
const root = join(resolve(landingPublic), 'music');
await mkdir(join(root, '_assets'), { recursive: true });
for (const file of assets) await copyFile(join(build, '_astro', file), join(root, '_assets', file));
await writeFile(join(root, 'index.html'), source.replace(/\/blog\/_astro\/(?=[A-Za-z0-9_.-]+\.(?:css|m?js))/g, '/music/_assets/'), 'utf8');
