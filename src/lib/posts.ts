import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublishableStatus, postImageStatus } from './post-image-gate.mjs';

export type Post = CollectionEntry<'posts'>;

// Tag pages with this many posts or fewer are noindex and left out of the sitemap (keep in sync with astro.config.mjs).
export const THIN_TAG_MAX = 2;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.filter((post) => isPublishableStatus(postImageStatus({
    id: post.id, body: post.body, thumbnail: post.data.thumbnail || null,
  }))).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingMinutes(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
  const korean = (text.match(/[\uac00-\ud7a3]/g) || []).length;
  const words = text.replace(/[\uac00-\ud7a3]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(korean / 500 + words / 220));
}

export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

export function tagCounts(posts: Post[]): [string, number][] {
  const map = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) map.set(t, (map.get(t) || 0) + 1);
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
}
