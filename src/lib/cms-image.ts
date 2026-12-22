import { SITE_URL } from './site'

const MEDIA_PATH = /^\/api\/(media\/file|legacy-media)\//

/**
 * Browser-facing source for an image URL. CMS media stored with the site's own
 * origin (for example https://law.org.vn/api/media/file/x.webp) becomes a
 * same-host path, so it loads on whichever host serves the Worker (workers.dev
 * or the real domain). Static files and other URLs are returned unchanged.
 */
export function mediaSrc(url: string): string {
  try {
    const parsed = new URL(url, SITE_URL)
    if (parsed.origin === new URL(SITE_URL).origin && MEDIA_PATH.test(parsed.pathname)) {
      return parsed.pathname + parsed.search
    }
  } catch {
    // Not a URL: leave it to the caller.
  }
  return url
}

/**
 * True for same-host CMS media paths. These must bypass the Next.js optimizer:
 * OpenNext resolves relative optimizer URLs against static assets only, and
 * the absolute form makes the optimizer fetch the public domain instead of
 * this Worker. Render them with `unoptimized` (or a plain <img>).
 */
export function isCMSMediaSrc(src: string): boolean {
  return MEDIA_PATH.test(src)
}

/** Absolute URL for Open Graph and JSON-LD, which must not be relative. */
export function absoluteMediaUrl(src: string): string {
  return new URL(src, SITE_URL).href
}

/** Populated CMS uploads only. Missing/deleted relationships have no image. */
export function getCMSImage(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const media = value as Record<string, unknown>
  if (typeof media.url !== 'string' || typeof media.mimeType !== 'string') return null
  if (!/^image\/(jpeg|png|webp|avif|gif)$/.test(media.mimeType)) return null
  if (typeof media.width !== 'number' || !Number.isSafeInteger(media.width) || media.width <= 0 ||
      typeof media.height !== 'number' || !Number.isSafeInteger(media.height) || media.height <= 0) return null
  try {
    const url = new URL(media.url, SITE_URL)
    if (url.origin !== new URL(SITE_URL).origin || !url.pathname.startsWith('/api/media/file/')) return null
    // `src` is same-host (render without the optimizer); `absoluteUrl` is for
    // social cards and structured data.
    return { src: url.pathname + url.search, absoluteUrl: url.href, width: media.width, height: media.height,
      alt: typeof media.alt === 'string' ? media.alt : '',
      caption: typeof media.caption === 'string' ? media.caption : '' }
  } catch {
    return null
  }
}
