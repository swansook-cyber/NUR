import { getCollection } from 'astro:content';
export async function publicEntries() {
  const all = await getCollection('entries');
  const entries = all.filter((entry) => entry.data.reviewStatus === 'published' && !!entry.data.reviewer && !!entry.data.reviewedDate && !!entry.data.publishedDate);
  const ids = new Set(entries.map((entry) => entry.data.contentId));
  if (ids.size !== entries.length) throw new Error('Duplicate contentId');
  const slugs = new Set(entries.map((entry) => entry.data.slug));
  if (slugs.size !== entries.length) throw new Error('Duplicate public slug');
  return entries;
}
