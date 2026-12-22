import { cache } from 'react'
import { getPayload } from '@/lib/payload'
import { CATEGORIES } from '@/lib/site'

export interface PublishedCounts {
  /** Published encyclopedia entries per topic slug. */
  byCategory: Record<string, number>
  /** Published encyclopedia entries in all topics. */
  entries: number
  /** Published commentary posts. */
  posts: number
}

/**
 * What a reader can actually open. Counted with public access (drafts are not
 * public), so the home page, the topic cards and the header never claim
 * entries or commentary that a reader cannot reach. One set of queries per
 * request (React cache); a database error counts as nothing published.
 */
export const getPublishedCounts = cache(async (): Promise<PublishedCounts> => {
  const byCategory: Record<string, number> = Object.fromEntries(CATEGORIES.map((c) => [c.slug, 0]))
  let posts = 0
  try {
    const payload = await getPayload()
    const [perCategory, blog] = await Promise.all([
      Promise.all(
        CATEGORIES.map((c) =>
          payload.count({
            collection: 'articles',
            overrideAccess: false,
            user: null,
            where: { 'category.slug': { equals: c.slug } },
          }),
        ),
      ),
      payload.count({ collection: 'blog-posts', overrideAccess: false, user: null }),
    ])
    CATEGORIES.forEach((c, i) => {
      byCategory[c.slug] = perCategory[i].totalDocs
    })
    posts = blog.totalDocs
  } catch {
    // Treated as "nothing published": empty states, no counts.
  }
  const entries = Object.values(byCategory).reduce((a, b) => a + b, 0)
  return { byCategory, entries, posts }
})
