import { BLOG_IMAGE, BLOG_CATEGORY_IMAGE, images, imgAlt, type ImageEntry } from './images'
import { mediaSrc } from './cms-image'

// CMS uploads (production R2) that hold a July file replaced on 23/12/2026:
// show the replacement instead. The CMS and its bucket are not changed.
const REPLACED_MEDIA: Record<string, ImageEntry> = {
  'blog-limitations-8ca5b2a3.webp': images.editorialBlogLimitations,
  'blog-notarisation-b92ccc24.webp': images.editorialBlogNotarisation,
}

/** Featured image of a commentary post: its CMS upload (unless that file was
 *  replaced), else its own artwork, else its category's. Never empty. */
export function blogImage(
  post: { slug?: unknown; category?: unknown; featuredImage?: unknown },
  locale: string,
): { url: string; alt: string | null } {
  const media = post.featuredImage as { url?: unknown; alt?: unknown } | null | undefined
  if (media && typeof media === 'object' && typeof media.url === 'string' && media.url) {
    let file = media.url.split('?')[0].split('/').pop() ?? ''
    try {
      file = decodeURIComponent(file)
    } catch {
      // keep the raw name
    }
    const replaced = REPLACED_MEDIA[file]
    if (replaced) return { url: replaced.src, alt: imgAlt(replaced, locale) }
    return { url: mediaSrc(media.url), alt: typeof media.alt === 'string' ? media.alt : null }
  }
  const own =
    BLOG_IMAGE[String(post.slug ?? '')] ?? BLOG_CATEGORY_IMAGE[String(post.category ?? '')] ?? images.blogReadingDecree
  return { url: own.src, alt: imgAlt(own, locale) }
}
