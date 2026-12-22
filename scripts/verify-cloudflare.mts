import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import type { Article } from '../src/payload-types.js'
import { fixture } from './worker-fixture.mjs'
import { verifyUserAccess } from './verify-user-access.mjs'
import { verifyPublication } from './verify-publication.mjs'

const stateDirectory = '.wrangler/integration/' + randomUUID()
delete process.env.CLOUDFLARE_ENV
Object.assign(process.env, {
  NODE_ENV: 'production', APOLO_LOCAL_TEST: 'true', CLOUDFLARE_REMOTE: 'false',
  CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false', APOLO_LOCAL_STATE: stateDirectory + '/v3',
  PAYLOAD_SECRET: fixture.secret, NEXT_PUBLIC_SITE_URL: 'http://127.0.0.1:8880',
})

function richText(text: string): NonNullable<Article['content']> {
  return { root: { type: 'root', direction: null, format: '', indent: 0, version: 1, children: [
    { type: 'paragraph', direction: null, format: '', indent: 0, version: 1, children: [
      { type: 'text', text, detail: 0, format: 0, mode: 'normal', style: '', version: 1 },
    ] },
  ] } }
}

const { getBindings, disposeBindings } = await import('../src/lib/cloudflare.js')
let failed = false
try {
  // OpenNext preview initializes its default state, not Wrangler's --persist-to.
  // Initialize the tag cache in this isolated fixture before Worker acceptance.
  const bindings = await getBindings()
  assert.ok(bindings.NEXT_TAG_CACHE_D1, 'The isolated fixture needs a D1 tag-cache binding')
  await bindings.NEXT_TAG_CACHE_D1.prepare(
    'CREATE TABLE IF NOT EXISTS revalidations (tag TEXT NOT NULL, revalidatedAt INTEGER NOT NULL, stale INTEGER, expire INTEGER default NULL, UNIQUE(tag) ON CONFLICT REPLACE)',
  ).run()
  const { getPayload, createLocalReq } = await import('payload')
  const { default: config } = await import('../src/payload.config.js')
  const payload = await getPayload({ config })
  // Exercise reviewed D1 migrations, never development schema pushing.
  const { migrations } = await import('../src/migrations/index.js')
  assert.ok(migrations.length > 0)
  const migrationArgs = { db: payload.db.drizzle, payload, req: await createLocalReq({}, payload) }
  for (const migration of migrations) await migration.up(migrationArgs)
  const admin = await payload.create({ collection: 'users', data: {
    email: fixture.email, password: fixture.password, role: 'admin',
  } })
  const login = await payload.login({ collection: 'users', data: {
    email: fixture.email, password: fixture.password,
  } })
  assert.ok(login.user)
  assert.equal(login.user.id, admin.id)
  assert.ok(login.token)
  await verifyUserAccess(payload, admin)

  const image = Buffer.from(fixture.png, 'base64')
  const media = await payload.create({ collection: 'media', locale: 'vi', data: { alt: 'Ảnh thử nghiệm' },
    file: { data: image, name: 'local-original.png', mimetype: 'image/png', size: image.length } })
  const { R2 } = await getBindings()
  const original = await R2.get('local-original.png')
  assert.ok(original)
  assert.deepEqual(Buffer.from(await original.arrayBuffer()), image)
  await R2.put('local-legacy-og.png', image, { httpMetadata: { contentType: 'image/png' } })
  await payload.update({ collection: 'media', id: media.id, locale: 'en', data: {
    alt: 'Local English image', sizes: { og: { filename: 'local-legacy-og.png',
      width: 1200, height: 630, mimeType: 'image/png', filesize: image.length } },
  } })
  const editedMedia = await payload.update({ collection: 'media', id: media.id, locale: 'vi',
    data: { caption: 'Chú thích thử nghiệm' } })
  assert.equal(editedMedia.sizes?.og?.filename, 'local-legacy-og.png')
  assert.match(editedMedia.sizes?.og?.url || '', /local-legacy-og\.png/)

  const { CATEGORIES } = await import('../src/lib/site.js')
  let categoryId = 0
  for (const category of CATEGORIES) {
    const created = await payload.create({ collection: 'categories', locale: 'vi', data: {
      name: 'Danh mục ' + category.slug, slug: category.slug, order: category.order, icon: media.id,
    } })
    await payload.update({ collection: 'categories', id: created.id, locale: 'en',
      data: { name: 'Local category ' + category.slug } })
    if (category.slug === 'legal-system') categoryId = created.id
  }
  assert.ok(categoryId)
  const article = await payload.create({ collection: 'articles', locale: 'vi', data: {
    title: 'Bài viết thử nghiệm', slug: 'published-local', category: categoryId,
    status: 'published', _status: 'published', featuredImage: media.id,
    content: richText('Nội dung thử nghiệm tiếng Việt.'),
    tocItems: [{ label: 'Mục thử nghiệm', anchor: 'local-section', level: 2 }],
  } })
  await payload.update({ collection: 'articles', id: article.id, locale: 'en', data: {
    title: 'Local English article', content: richText('Local English article body.'),
    tocItems: [{ label: 'Local section', anchor: 'local-section', level: 2 }],
  } })
  for (const [locale, title, body] of [
    ['vi', 'Bài viết thử nghiệm', 'Nội dung thử nghiệm tiếng Việt.'],
    ['en', 'Local English article', 'Local English article body.'],
  ] as const) {
    const record = await payload.findByID({ collection: 'articles', id: article.id, locale, depth: 2 })
    assert.equal(record.title, title)
    assert.ok(JSON.stringify(record.content).includes(body))
    assert.equal(typeof record.category === 'object' && record.category.slug, 'legal-system')
    assert.equal(typeof record.featuredImage === 'object' && record.featuredImage?.id, media.id)
    assert.equal(record.tocItems?.[0]?.anchor, 'local-section')
  }
  const versions = await payload.findVersions({ collection: 'articles', where: { parent: { equals: article.id } } })
  assert.ok(versions.totalDocs > 0, 'Article revision history must be retained')
  const draft = await payload.create({ collection: 'articles', locale: 'vi', draft: true, data: {
    title: 'Local editorial draft', slug: 'editorial-draft', category: categoryId,
    status: 'review', content: richText('Unreviewed local fixture.'),
  } })
  assert.equal(draft.status, 'review')
  assert.equal(draft._status, 'draft')

  const post = await payload.create({ collection: 'blog-posts', locale: 'vi', data: {
    title: 'Bài blog thử nghiệm', slug: 'published-local', status: 'published', category: 'commentary',
    body: richText('Nội dung blog thử nghiệm.'), featuredImage: media.id, tags: [{ tag: 'local' }],
  } })
  await payload.update({ collection: 'blog-posts', id: post.id, locale: 'en', data: {
    title: 'Local English blog', body: richText('Local English blog body.'),
  } })
  assert.ok(post.readingTimeMin && post.readingTimeMin >= 1)
  const publication = await verifyPublication(payload, { ...admin, collection: 'users' }, categoryId, draft.id)
  await payload.updateGlobal({ slug: 'site-settings', locale: 'vi', data: { tagline: 'Cổng thử nghiệm' } })
  await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: { tagline: 'Local English portal' } })
  assert.equal((await payload.findGlobal({ slug: 'site-settings', locale: 'vi' })).tagline, 'Cổng thử nghiệm')
  assert.equal((await payload.findGlobal({ slug: 'site-settings', locale: 'en' })).tagline, 'Local English portal')
  await assert.rejects(payload.create({ collection: 'categories', overrideAccess: false,
    data: { name: 'Unauthorized fixture', slug: 'unauthorized' } }))

  const foreignKeys = await payload.db.drizzle.$client.prepare('PRAGMA foreign_key_check').all()
  assert.equal(foreignKeys.results.length, 0, 'D1 fixture relationships must remain valid')
  mkdirSync(stateDirectory, { recursive: true })
  writeFileSync(stateDirectory + '/fixture.json', JSON.stringify({ stateDirectory, articleId: article.id,
    draftId: draft.id, categoryId, mediaId: media.id, postId: post.id, publication }, null, 2) + '\n')
  console.log('PASS: D1 authentication, bilingual Lexical content, relationships, revision/draft fields, localized globals, R2 originals, and imported derivatives')
  console.log('Preview state directory: ' + stateDirectory)
} catch (error) {
  failed = true
  console.error(error)
} finally {
  await disposeBindings()
}
process.exitCode = failed ? 1 : 0
