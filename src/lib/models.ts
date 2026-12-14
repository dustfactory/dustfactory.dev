import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { url } from './url';
import { MODEL_PER_PAGE, pageCount, sortModels } from './gallery-shared.mjs';
// public/3d/models.json is owned by ~/3d-object-workshop/publish-files.py; pages are generated from it at build time.
export type Model = { id: string; name: string; glb: string; preview: string; description: string; date?: string };
const root = process.cwd();
const raw = JSON.parse(readFileSync(join(root, 'public/3d/models.json'), 'utf8')).models as Model[];
const mdate = (m: Model) => { try { return statSync(join(root, 'public', m.preview.replace(/^\/blog\//, ''))).mtime.toISOString().slice(0, 10); } catch { return undefined; } };
export const models: Model[] = sortModels(raw).map(m => ({ ...m, date: mdate(m) }));
const indexOf = new Map(models.map((m, i) => [m.id, i]));
export const MODELS_PER_PAGE = MODEL_PER_PAGE;
export const modelPages = pageCount(models.length, MODEL_PER_PAGE);
export const modelUrl = (id: string) => url('/3d/' + id + '/');
export const modelListUrl = (page = 1) => page > 1 ? url('/3d/page/' + page + '/') : url('/3d/');
export function modelNeighbors(m: Model) { const i = indexOf.get(m.id) ?? 0; return { prev: models[i - 1], next: models[i + 1] }; }
export function modelRelated(m: Model, n = 8) {
  const i = indexOf.get(m.id) ?? 0; const out: Model[] = [];
  for (let d = 1; out.length < n && (i - d >= 0 || i + d < models.length); d++) { if (models[i + d]) out.push(models[i + d]); if (out.length < n && models[i - d]) out.push(models[i - d]); }
  return out;
}
