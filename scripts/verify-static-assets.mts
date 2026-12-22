import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {images, CLUSTER_HERO, ARTICLE_IMAGE, BLOG_IMAGE, BLOG_CATEGORY_IMAGE, CLUSTER_NOTICE_IMAGE, imgAlt} from '../src/lib/images.js'
import {buildPageMetadata} from '../src/lib/metadata.js'

const manifest = JSON.parse(await readFile('docs/static-asset-sources.json', 'utf8')) as {
  items: {imageKey: keyof typeof images; path: string; sha256: string; decodedWidth: number; decodedHeight: number}[]
}
assert.equal(manifest.items.length, Object.keys(images).length)
for (const item of manifest.items) {
  const entry = images[item.imageKey]
  assert.equal(entry.src, item.path)
  const bytes = await readFile('public' + item.path)
  assert.equal(createHash('sha256').update(bytes).digest('hex'), item.sha256)
  assert.equal(entry.width, item.decodedWidth)
  assert.equal(entry.height, item.decodedHeight)
}
for (const map of [CLUSTER_HERO, ARTICLE_IMAGE, BLOG_IMAGE, BLOG_CATEGORY_IMAGE, CLUSTER_NOTICE_IMAGE]) for (const entry of Object.values(map)) {
  // July files, or the replacements of 23/12/2026 (also hashed in the manifest).
  assert.ok(entry.src.startsWith('/images/legacy/') || entry.src.startsWith('/images/editorial/'))
  assert.ok(imgAlt(entry, 'vi') && imgAlt(entry, 'en'))
}
for (const locale of ['vi', 'en']) {
  const metadata = buildPageMetadata({title: 'Asset test', description: 'Asset test', path: '/blog', locale})
  const serialized = JSON.stringify(metadata)
  assert.ok(serialized.includes(images.ogDefault.src))
  assert.ok(!serialized.includes('pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev'))
}
console.log(JSON.stringify({passed: true, assets: manifest.items.length, hashes: true, dimensions: true, localLookups: true, socialMetadata: true}))
