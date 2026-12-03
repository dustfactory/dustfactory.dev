// Prefix an internal path with the site base ("/blog").
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');
export function url(path = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return BASE + p;
}
