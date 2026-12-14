import { walls, displayTitle, appUiName, isAppUi, thumbVariant } from '../../lib/wallpapers';
import { url } from '../../lib/url';
// Compact search index for the gallery search box and ?category= filter: [id, title, category, search, preview, w, h].
export function GET() {
  const norm = (s: string) => s.normalize('NFKC').trim().toLowerCase();
  const rows = walls.map((w, i) => {
    const v = thumbVariant(w, i);
    const title = isAppUi(w) ? appUiName(w) : displayTitle(w);
    return [w.id, title, w.category, norm([w.title, w.category, w.style, ...w.tags].join(' ')), url(v.preview), v.width, v.height];
  });
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
