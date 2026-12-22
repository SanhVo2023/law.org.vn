// Launch step (18/11/2026), owner decision: the knowledge entries and the seeded
// commentary posts are unreviewed AI drafts, so none of them is public at launch.
// Run with Payload's CLI against a deliberately selected local release copy
// (APOLO_LOCAL_STATE) before loading it into D1. Default is a read-only plan.
//
// - articles: every published entry is set back to draft on both gates
//   (editorial `status` and Payload `_status`). Bodies are not touched.
// - blog-posts: every published post is set back to draft (`status`).
// - categories: the legacy `glossary` category still carries the terminology
//   description that luật sư Võ Thiện Hiển withdrew (review 17/5/2026, item 24);
//   it is replaced with his wording, which the `terminology` category already uses.
if (process.argv.slice(2).some(arg => arg !== '--apply')) throw new Error('Usage: payload run scripts/unpublish-ai-drafts.mts [-- --apply]')
const apply = process.argv.includes('--apply')
const AI_DRAFT_MARKER = { vi: 'Bản thảo do AI khởi tạo', en: 'AI-drafted from an editorial outline' }
const TERMINOLOGY = {
  vi: 'Các thuật ngữ pháp lý chuyên ngành và từ vựng cốt lõi giúp người đọc tiếp cận văn bản pháp luật một cách chính xác hơn.',
  en: 'Specialized legal terminology and core vocabulary for a more accurate understanding of legal documents.',
}
const { getPayload } = await import('payload')
const { default: config } = await import('../src/payload.config.js')
const { disposeBindings } = await import('../src/lib/cloudflare.js')
try {
  const payload = await getPayload({ config })
  const report: Record<string, unknown>[] = []
  const fail = (collection: string, id: unknown, error: unknown) =>
    report.push({ collection, id, action: 'failed', reason: error instanceof Error ? error.message : String(error) })

  // Articles: read the main documents (what the public site serves).
  const articles = await payload.find({ collection: 'articles', overrideAccess: true, depth: 0, limit: 500, pagination: false, sort: 'id', locale: 'all' })
  for (const doc of articles.docs) {
    const content = doc.content as unknown as Record<string, unknown> | undefined
    const marked = {
      vi: JSON.stringify(content?.vi ?? '').includes(AI_DRAFT_MARKER.vi),
      en: JSON.stringify(content?.en ?? '').includes(AI_DRAFT_MARKER.en),
    }
    const isPublic = doc._status === 'published' && doc.status === 'published'
    if (doc.status === 'draft' && doc._status === 'draft') { report.push({ collection: 'articles', id: doc.id, slug: doc.slug, action: 'already-draft' }); continue }
    if (apply) {
      try {
        await payload.update({ collection: 'articles', id: doc.id, overrideAccess: true, depth: 0, data: { status: 'draft', _status: 'draft' } })
      } catch (error) { fail('articles', doc.id, error); continue }
    }
    report.push({ collection: 'articles', id: doc.id, slug: doc.slug, wasPublic: isPublic, aiMarker: marked, action: apply ? 'unpublished' : 'unpublish' })
  }

  // Blog posts: no Payload drafts; the editorial status is the only gate.
  const posts = await payload.find({ collection: 'blog-posts', overrideAccess: true, depth: 0, limit: 500, pagination: false, sort: 'id' })
  for (const doc of posts.docs) {
    if (doc.status === 'draft') { report.push({ collection: 'blog-posts', id: doc.id, slug: doc.slug, action: 'already-draft' }); continue }
    if (apply) {
      try {
        await payload.update({ collection: 'blog-posts', id: doc.id, overrideAccess: true, depth: 0, data: { status: 'draft' } })
      } catch (error) { fail('blog-posts', doc.id, error); continue }
    }
    report.push({ collection: 'blog-posts', id: doc.id, slug: doc.slug, author: doc.author, was: doc.status, action: apply ? 'unpublished' : 'unpublish' })
  }

  // Legacy glossary category description.
  const glossary = await payload.find({ collection: 'categories', overrideAccess: true, depth: 0, limit: 1, where: { slug: { equals: 'glossary' } }, locale: 'all' })
  for (const doc of glossary.docs) {
    const current = doc.description as unknown as Record<string, string | null> | null
    for (const locale of ['vi', 'en'] as const) {
      if (current?.[locale] === TERMINOLOGY[locale]) { report.push({ collection: 'categories', id: doc.id, locale, action: 'already-set' }); continue }
      if (apply) {
        try {
          await payload.update({ collection: 'categories', id: doc.id, overrideAccess: true, depth: 0, locale, data: { description: TERMINOLOGY[locale] } })
        } catch (error) { fail('categories', doc.id, error); continue }
      }
      report.push({ collection: 'categories', id: doc.id, slug: doc.slug, locale, from: current?.[locale] ?? null, to: TERMINOLOGY[locale], action: apply ? 'updated' : 'update' })
    }
  }

  const publicArticles = await payload.count({ collection: 'articles', overrideAccess: false, user: null })
  const publicPosts = await payload.count({ collection: 'blog-posts', overrideAccess: false, user: null })
  const count = (collection: string, action: string) => report.filter(item => item.collection === collection && item.action === action).length
  for (const item of report) console.log(JSON.stringify(item))
  console.log(JSON.stringify({
    mode: apply ? 'apply' : 'plan',
    articles: { total: articles.docs.length, withAiMarkerBothLocales: report.filter(i => i.collection === 'articles' && (i.aiMarker as { vi?: boolean; en?: boolean } | undefined)?.vi && (i.aiMarker as { en?: boolean }).en).length, unpublish: count('articles', 'unpublish'), unpublished: count('articles', 'unpublished') },
    blogPosts: { total: posts.docs.length, unpublish: count('blog-posts', 'unpublish'), unpublished: count('blog-posts', 'unpublished') },
    categories: { update: count('categories', 'update'), updated: count('categories', 'updated') },
    failed: report.filter(item => item.action === 'failed').length,
    publicNow: { articles: publicArticles.totalDocs, blogPosts: publicPosts.totalDocs },
  }))
} finally { await disposeBindings() }
