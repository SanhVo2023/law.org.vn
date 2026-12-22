import type { Metadata } from 'next'
import { SITE_URL } from './site'
import { images } from './images'
import type { Locale } from '@/i18n/routing'

interface PageMetadataInput {
  title: string
  description: string
  path: string
  locale: Locale | string
  ogImage?: string | { url: string; width: number; height: number; alt?: string }
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

const siteName = 'law.org.vn — Vietnam Legal Knowledge Portal'

// Packaged artwork; dimensions are verified in docs/static-asset-sources.json.
const DEFAULT_OG_IMAGE = images.ogDefault

export function buildPageMetadata({
  title,
  description,
  path,
  locale,
  ogImage,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`
  // The English home is /en; /en/ only redirects there.
  const enPath = canonicalPath === '/' ? '/en' : `/en${canonicalPath}`
  const localePath = locale === 'vi' ? canonicalPath : enPath
  const url = `${SITE_URL}${localePath}`

  const alternateVi = `${SITE_URL}${canonicalPath}`
  const alternateEn = `${SITE_URL}${enPath}`
  const socialImage = typeof ogImage === 'object' ? ogImage : {
    url: ogImage ?? DEFAULT_OG_IMAGE.src,
    width: ogImage ? 1200 : DEFAULT_OG_IMAGE.width,
    height: ogImage ? 630 : DEFAULT_OG_IMAGE.height,
    alt: siteName,
  }

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: {
        vi: alternateVi,
        en: alternateEn,
        'x-default': alternateVi,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/en/' ? '/en' : item.path}`,
    })),
  }
}

export function buildArticleJsonLd({
  title,
  description,
  path,
  publishedDate,
  updatedDate,
  locale,
}: {
  title: string
  description: string
  path: string
  publishedDate?: string
  updatedDate?: string
  locale: Locale | string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    inLanguage: locale === 'vi' ? 'vi-VN' : 'en-US',
    datePublished: publishedDate,
    dateModified: updatedDate ?? publishedDate,
    url: `${SITE_URL}${path}`,
    publisher: {
      '@type': 'Organization',
      name: 'law.org.vn',
      url: SITE_URL,
    },
  }
}

export function buildFaqJsonLd(questions: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}
