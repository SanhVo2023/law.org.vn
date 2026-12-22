import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fixture } from './worker-fixture.mjs'

const base = new URL(process.argv[2] || 'http://127.0.0.1:8880')
assert.ok(base.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname), 'Only local fixtures are supported')
const stateDirectory = path.resolve(process.argv[3] || '')
assert.ok(stateDirectory.startsWith(path.resolve('.wrangler/integration') + path.sep), 'Pass the isolated fixture state directory')
const state = JSON.parse(readFileSync(path.join(stateDirectory, 'fixture.json'), 'utf8'))
const request = (route, options = {}) => fetch(new URL(route, base), { redirect: 'error', ...options, signal: AbortSignal.timeout(120000) })

// Topic counts and reading suggestions must follow the same public policy as detail pages.
async function expectLibraryCount(count) {
  for (const route of ['/', '/en']) {
    let matched = false
    for (let attempt = 0; attempt < 12; attempt++) {
      const response = await request(route)
      const html = await response.text()
      const topic = html.match(/data-topic="legal-system"[\s\S]*?<\/a>/)?.[0] || ''
      if (response.status === 200 && topic.includes('data-count="' + count + '"')) { matched = true; break }
      await new Promise(resolve => setTimeout(resolve, 300))
    }
    assert.ok(matched, 'Homepage counts must track public publication state: ' + route)
  }
}

// The default language keeps its original unprefixed canonical URLs.
for (const [route, canonical] of [['/vi', '/'], ['/vi/legal-system/published-local', '/legal-system/published-local']]) {
  const response = await request(route, { redirect: 'manual' })
  assert.ok([307, 308].includes(response.status), route)
  assert.equal(new URL(response.headers.get('location'), base).pathname, canonical)
}

for (const [route, lang, content] of [
  ['/', 'vi', null], ['/en', 'en', null],
  ['/legal-system/published-local', 'vi', 'Nội dung thử nghiệm tiếng Việt.'],
  ['/en/legal-system/published-local', 'en', 'Local English article body.'],
  ['/blog/published-local', 'vi', 'Nội dung blog thử nghiệm.'],
  ['/en/blog/published-local', 'en', 'Local English blog body.'],
]) {
  const response = await request(route)
  assert.equal(response.status, 200, route)
  const html = await response.text()
  assert.ok(html.includes('lang="' + lang + '"'), route)
  assert.match(html, /name="robots" content="noindex/)
  if (content) assert.ok(html.includes(content), route)
}
for (const route of ['/legal-system/nonexistent-local', '/en/blog/nonexistent-local']) {
  assert.equal((await request(route)).status, 404, route)
}
await expectLibraryCount(2)
for (const route of ['/', '/en']) {
  const html = await (await request(route)).text()
  assert.equal((html.match(/data-topic="/g) || []).length, 6)
  assert.ok(html.includes('Public approved version'), 'Published fallback reading remains discoverable')
  assert.ok(html.includes('/images/revival/legal-library.webp'))
  assert.doesNotMatch(html, /Last reviewed|Rà soát lần cuối/, 'Do not invent review dates from render time')
}
assert.ok(state.publication, 'Run the current fixture generator with publication cases')
for (const locale of ['vi', 'en']) {
  const prefix = locale === 'vi' ? '' : '/en'
  for (const slug of ['editorial-draft', 'constitution-2013', 'payload-draft']) {
    assert.equal((await request(prefix + '/legal-system/' + slug)).status, 404, 'Private article route: ' + slug)
  }
  for (const slug of ['private-draft', 'private-review']) {
    assert.equal((await request(prefix + '/blog/' + slug)).status, 404, 'Private blog route: ' + slug)
  }
  for (const route of [prefix || '/', prefix + '/legal-system', prefix + '/blog', prefix + '/legal-system/working-copy']) {
    const response = await request(route)
    assert.equal(response.status, 200, route)
    const html = await response.text()
    assert.doesNotMatch(html, /PRIVATE|Local editorial draft/, 'No private content in rendered HTML or serialized data: ' + route)
    if (route.endsWith('/working-copy')) assert.ok(html.includes('Public approved version'))
  }
  for (const collection of ['articles', 'blog-posts']) {
    for (const draftQuery of ['', '&draft=true']) {
      const response = await request('/api/' + collection + '?limit=100&depth=2&locale=' + locale + draftQuery)
      assert.equal(response.status, 200)
      const body = await response.json()
      assert.ok(body.docs.length > 0)
      assert.ok(body.docs.every(doc => doc.status === 'published' && (collection !== 'articles' || doc._status === 'published')))
      assert.doesNotMatch(JSON.stringify(body), /PRIVATE|Local editorial draft/)
    }
  }
  for (const id of [state.draftId, state.publication.editorialReviewId, state.publication.payloadDraftId]) {
    for (const draftQuery of ['', '&draft=true']) {
      assert.ok([403, 404].includes((await request('/api/articles/' + id + '?locale=' + locale + draftQuery)).status))
    }
  }
  for (const id of state.publication.privatePostIds) {
    assert.ok([403, 404].includes((await request('/api/blog-posts/' + id + '?locale=' + locale)).status))
  }
}
assert.ok([401, 403].includes((await request('/api/articles/versions')).status))
assert.match(await (await request('/robots.txt')).text(), /Disallow: \/\s/)
const sitemap = await request('/sitemap.xml')
assert.equal(sitemap.status, 200)
const xml = await sitemap.text()
assert.match(xml, /\/legal-system\/published-local/)
assert.doesNotMatch(xml, /editorial-draft/)
assert.doesNotMatch(xml, /constitution-2013|payload-draft|private-draft|private-review/)
for (const [route, title] of [['/vi/blog/feed.xml', 'Bài blog thử nghiệm'], ['/en/blog/feed.xml', 'Local English blog']]) {
  const feed = await request(route)
  assert.equal(feed.status, 200, route)
  const feedXML = await feed.text()
  assert.ok(feedXML.includes(title), route)
  assert.doesNotMatch(feedXML, /PRIVATE|private-draft|private-review/)
}
const health = await request('/api/health')
assert.equal(health.status, 200)
const healthBody = await health.json()
assert.equal(healthBody.db, 'ok')
assert.equal(healthBody.payload, 'ok')
assert.equal(healthBody.schema, 'ok')
assert.ok(!healthBody.error)
assert.equal((await request('/admin/login')).status, 200)
assert.ok([401, 403].includes((await request('/api/users')).status))

const image = Buffer.from(fixture.png, 'base64')
for (const filename of ['local-original.png', 'local-legacy-og.png']) {
  const response = await request('/api/media/file/' + filename)
  assert.equal(response.status, 200)
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), image)
}
const localizedMedia = await request('/api/media/' + state.mediaId + '?locale=en')
assert.equal(localizedMedia.status, 200)
const media = await localizedMedia.json()
assert.equal(media.alt, 'Local English image')
assert.equal(new URL(media.url).origin, base.origin)
const optimized = await request('/_next/image?url=' + encodeURIComponent(media.url) + '&w=64&q=75')
assert.equal(optimized.status, 200)
assert.match(optimized.headers.get('content-type') || '', /^image\//)
const libraryArt = await request('/_next/image?url=%2Fimages%2Frevival%2Flegal-library.webp&w=640&q=75')
assert.equal(libraryArt.status, 200)
assert.match(libraryArt.headers.get('content-type') || '', /^image\//)

const login = await request('/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: fixture.email, password: fixture.password }) })
assert.equal(login.status, 200)
const { token } = await login.json()
const staffDraft = await request('/api/articles/' + state.publication.workingCopyId + '?draft=true', {
  headers: { Authorization: 'JWT ' + token },
})
assert.equal(staffDraft.status, 200)
assert.equal((await staffDraft.json()).title, 'PRIVATE newer revision')
const changedTitle = 'Updated English article ' + randomUUID()
const edit = await request('/api/articles/' + state.articleId + '?locale=en', { method: 'PATCH',
  headers: { Authorization: 'JWT ' + token, 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: changedTitle }) })
assert.equal(edit.status, 200)
let updated = false
for (let attempt = 0; attempt < 10; attempt++) {
  const response = await request('/en/legal-system/published-local')
  assert.equal(response.status, 200)
  if ((await response.text()).includes(changedTitle)) { updated = true; break }
  await new Promise(resolve => setTimeout(resolve, 300))
}
assert.ok(updated, 'English CMS edit must invalidate its cached route')
assert.ok((await (await request('/legal-system/published-local')).text()).includes('Bài viết thử nghiệm'))
async function saveWorkingCopy(data, draft = false) {
  const response = await request('/api/articles/' + state.publication.workingCopyId + (draft ? '?draft=true' : ''), {
    method: 'PATCH', headers: { Authorization: 'JWT ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  })
  assert.equal(response.status, 200)
}
async function expectPublicWorkingCopy(status, title) {
  for (const prefix of ['', '/en']) {
    let matched = false
    for (let attempt = 0; attempt < 12; attempt++) {
      const response = await request(prefix + '/legal-system/working-copy')
      const html = await response.text()
      if (response.status === status && (!title || html.includes(title))) { matched = true; break }
      await new Promise(resolve => setTimeout(resolve, 300))
    }
    assert.ok(matched, 'Publish/withdraw must refresh the public route: ' + prefix)
  }
}
await saveWorkingCopy({ title: 'Public revised version', status: 'published', _status: 'published' })
await expectPublicWorkingCopy(200, 'Public revised version')
await saveWorkingCopy({ status: 'review', _status: 'draft' })
await expectPublicWorkingCopy(404)
await expectLibraryCount(1)
assert.ok([403, 404].includes((await request('/api/articles/' + state.publication.workingCopyId)).status))
// Restore the fixture's approved version and pending revision for repeat runs.
await saveWorkingCopy({ title: 'Public approved version', status: 'published', _status: 'published' })
await saveWorkingCopy({ title: 'PRIVATE newer revision', status: 'published', _status: 'draft' }, true)
await expectPublicWorkingCopy(200, 'Public approved version')
await expectLibraryCount(2)
console.log('PASS: bilingual Worker/Lexical routes, publication/draft isolation, publish/withdraw cache refresh and topic counts, library reading/image, preview SEO, feeds, D1 health, admin auth, R2 media, and locale-preserving updates')
