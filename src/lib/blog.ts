import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts and future-dated posts are hidden. */
export async function getPosts(): Promise<Post[]> {
  // Compare calendar dates in NZ time, so a post dated "today" shows today.
  const todayNZ = new Date().toLocaleDateString('en-CA', { timeZone: 'Pacific/Auckland' }); // YYYY-MM-DD
  const posts = await getCollection(
    'blog',
    ({ data }) => !data.draft && data.date.toISOString().slice(0, 10) <= todayNZ,
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const tagSlug = (t: string) => t.toLowerCase().replace(/\s+/g, '-');

export function formatDate(d: Date) {
  // Dates in frontmatter are plain calendar dates (stored as UTC midnight), so format in UTC.
  return d.toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function readingTime(body = '') {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}
