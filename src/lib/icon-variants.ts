export const styles = ['stroke', 'outline', 'solid', 'fill'] as const;
export type Variant = typeof styles[number];
export type Geometry = { body: string; detail: string; outside: string };
export type Artwork = { id: string; markup?: string; geometry?: Geometry };
const path = (d: string, attrs = '') => d ? `<path d="${d}" ${attrs}/>` : '';
export function drawIcon(item: Artwork, mode: Variant, size: number, weight: number, color: string, viewBox = '0 0 24 24') {
  const line = `stroke="${color}" stroke-width="${weight}"`;
  let shapes = item.markup || '';
  const geometry = item.geometry;
  if (geometry) {
    const { body, detail, outside } = geometry;
    if (mode === 'stroke' || mode === 'outline') {
      shapes = path(body) + path(detail) + path(outside);
    } else {
      const stroke = Math.round(weight * 42) / 100;
      const silhouette = path(body, `fill="${color}" stroke-width="${stroke}" fill-rule="evenodd"`);
      const shell = silhouette + path(outside, line);
      if (mode === 'fill') {
        const id = `cut-${item.id}-${size}-${Math.round(weight * 100)}-${color.replace(/[^a-z0-9]/gi, '')}`;
        const knockout = path(detail, `stroke="#000" stroke-width="${weight}" fill="none"`);
        shapes = `<defs><mask id="${id}" x="0" y="0" width="24" height="24" maskUnits="userSpaceOnUse" style="mask-type:luminance"><rect width="24" height="24" fill="#fff" stroke="none"/>${knockout}</mask></defs><g mask="url(#${id})">${shell}</g>`;
      } else shapes = shell;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}" fill="none" ${line} stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
}
