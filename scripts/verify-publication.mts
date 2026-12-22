import assert from 'node:assert/strict'
import type { Payload, TypedUser } from 'payload'

/** Called only by the isolated local D1/R2 fixture runner. */
export async function verifyPublication(payload: Payload, admin: TypedUser, categoryId: number, draftId: number) {
  const editorialReview = await payload.create({ collection: 'articles', data: {
    // A homepage-featured slug exercises the public homepage query too.
    title: 'PRIVATE editorial review', slug: 'constitution-2013', category: categoryId,
    status: 'review', _status: 'published',
  } })
  const payloadDraft = await payload.create({ collection: 'articles', draft: true, data: {
    title: 'PRIVATE Payload draft', slug: 'payload-draft', category: categoryId,
    status: 'published', _status: 'draft',
  } })
  const workingCopy = await payload.create({ collection: 'articles', data: {
    title: 'Public approved version', slug: 'working-copy', category: categoryId,
    status: 'published', _status: 'published', relatedArticles: [editorialReview.id, payloadDraft.id, draftId],
  } })
  await payload.update({ collection: 'articles', id: workingCopy.id, draft: true, data: {
    title: 'PRIVATE newer revision', status: 'published', _status: 'draft',
  } })
  const privatePosts = []
  for (const status of ['draft', 'review'] as const) {
    privatePosts.push(await payload.create({ collection: 'blog-posts', data: {
      title: 'PRIVATE blog ' + status, slug: 'private-' + status, category: 'commentary', status,
    } }))
  }

  for (const locale of ['vi', 'en'] as const) {
    const publicArticles = await payload.find({ collection: 'articles', locale, depth: 2, overrideAccess: false })
    assert.equal(publicArticles.totalDocs, 2, 'Only editorially approved and Payload-published articles may be public')
    assert.ok(publicArticles.docs.every(doc => doc.status === 'published' && doc._status === 'published'))
    assert.ok(!JSON.stringify(publicArticles).includes('PRIVATE'), 'Relationship population must also respect publication rules')
    const current = await payload.findByID({ collection: 'articles', id: workingCopy.id, locale, overrideAccess: false })
    assert.equal(current.title, 'Public approved version', 'Saving a newer draft must preserve the approved public version')
    const latest = await payload.find({ collection: 'articles', locale, draft: true, overrideAccess: false })
    assert.ok(!JSON.stringify(latest).includes('PRIVATE'), 'draft=true must not bypass anonymous access')
    for (const id of [draftId, editorialReview.id, payloadDraft.id]) {
      for (const draft of [false, true]) {
        await assert.rejects(payload.findByID({ collection: 'articles', id, locale, draft, overrideAccess: false }))
      }
    }
    const publicPosts = await payload.find({ collection: 'blog-posts', locale, overrideAccess: false })
    assert.equal(publicPosts.totalDocs, 1)
    assert.ok(publicPosts.docs.every(doc => doc.status === 'published'))
    for (const post of privatePosts) {
      await assert.rejects(payload.findByID({ collection: 'blog-posts', id: post.id, locale, overrideAccess: false }))
    }
  }
  await assert.rejects(payload.findVersions({ collection: 'articles', overrideAccess: false }))
  const staffDraft = await payload.findByID({ collection: 'articles', id: workingCopy.id, draft: true, user: admin, overrideAccess: false })
  assert.equal(staffDraft.title, 'PRIVATE newer revision', 'Staff must retain draft review access')
  assert.equal((await payload.find({ collection: 'articles', user: admin, overrideAccess: false })).totalDocs, 5)
  assert.equal((await payload.find({ collection: 'blog-posts', user: admin, overrideAccess: false })).totalDocs, 3)
  console.log('PASS: publication rules in both locales, direct draft reads, draft=true, related content, approved versions, blog review and staff access')
  return { editorialReviewId: editorialReview.id, payloadDraftId: payloadDraft.id, workingCopyId: workingCopy.id,
    privatePostIds: privatePosts.map(post => post.id) }
}
