import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { assertDb } from '@/lib/db-check'
import { CATEGORIES, CLUSTER_INTROS, CONTACT_VN, CONTACT_EN } from '@/lib/site'
import type { Locale } from '@/i18n/routing'
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/metadata'
import { JsonLd } from '@/components/JsonLd'
import { HomeHero } from '@/components/home/HomeHero'
import { ClustersGrid, type ClusterEntry } from '@/components/home/ClustersGrid'
import { FeaturedEntries, type FeaturedEntryItem } from '@/components/home/FeaturedEntries'
import { TrustedSources } from '@/components/home/TrustedSources'
import { RecentUpdatesTeaser } from '@/components/home/RecentUpdatesTeaser'
import { PrincipleBand } from '@/components/home/PrincipleBand'
import { SectionFadeUp } from '@/components/animation/SectionFadeUp'
import { Ornament } from '@/components/ui/Ornament'
import { PreparationNotice } from '@/components/ui/PreparationNotice'
import { getPublishedCounts } from '@/lib/published'
import { CLUSTER_HERO, ARTICLE_IMAGE, images, imgAlt } from '@/lib/images'

type Params = Promise<{ locale: string }>

const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://law.org.vn').replace(/\/$/, '')

function buildSiteJsonLd(lng: 'vi' | 'en') {
  const c = lng === 'en' ? CONTACT_EN : CONTACT_VN
  const office = (b: typeof c.headOffice) => ({
    '@type': 'PostalAddress',
    streetAddress: b.addressLine,
    addressLocality: lng === 'en' ? 'Ho Chi Minh City' : 'Thành phố Hồ Chí Minh',
    addressCountry: 'VN',
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: lng === 'en' ? `${SITE_ORIGIN}/en` : SITE_ORIGIN,
        name: 'law.org.vn',
        inLanguage: lng === 'en' ? 'en-US' : 'vi-VN',
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'LegalService',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: c.shortName,
        legalName: c.companyName,
        url: lng === 'en' ? 'https://jurionpartners.com' : 'https://jurion.com.vn',
        logo: `${SITE_ORIGIN}/asset/jurion/jurion-logo-transparent.png`,
        email: c.email,
        telephone: c.consultation.tel,
        address: office(c.headOffice),
        department: {
          '@type': 'LegalService',
          name: c.branch.name,
          address: office(c.branch),
          telephone: c.branch.phones[0]?.tel,
        },
      },
    ],
  }
}

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Params }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildPageMetadata({
    // Tagline only — the layout title template appends "| law.org.vn", so
    // including the site name here duplicated it ("law.org.vn — … | law.org.vn").
    title: t('site.tagline'),
    description: t('home.heroLead'),
    path: '/',
    locale,
  })
}

// Home knowledge-map cards use Mr Hiển's cluster introductions (src/lib/site.ts).

// Topic counts are what a reader can open today (published entries), not the
// July plan of 46 entries: every entry is a draft under review until the owner
// publishes it, and the page must not claim entries nobody can read.

// Three cornerstone entries — "start here" for a newcomer (one structural, one
// procedural, one rights). Trimmed from six to keep the homepage focused.
const FEATURED_SLUGS = ['constitution-2013', 'court-system-overview', 'constitutional-rights-overview']

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()
  const lng = locale === 'en' ? 'en' : 'vi'

  await assertDb()
  const payload = await getPayload()
  const featuredResult = await payload.find({
    collection: 'articles',
    overrideAccess: false,
    user: null,
    locale: locale as Locale,
    limit: 6,
    where: { slug: { in: FEATURED_SLUGS } },
    depth: 1,
  })
  const featured: FeaturedEntryItem[] = featuredResult.docs.map((d: any) => {
    const cat = typeof d.category === 'object' ? d.category?.slug : d.category
    const catKey = (CATEGORIES.find((c) => c.slug === cat)?.nameKey ?? 'legalSystem') as string
    const img = ARTICLE_IMAGE[d.slug] ?? CLUSTER_HERO[cat]
    return {
      id: d.id,
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      cluster: cat,
      clusterLabel: t(`nav.${catKey}`),
      updatedDate: d.updatedDate,
      isDraft: d.status === 'draft',
      image: img ? { src: img.src, alt: imgAlt(img, locale) } : undefined,
    }
  })
  featured.sort((a, b) => FEATURED_SLUGS.indexOf(a.slug) - FEATURED_SLUGS.indexOf(b.slug))

  const counts = await getPublishedCounts()
  const clusters: ClusterEntry[] = CATEGORIES.map((c) => {
    const img = CLUSTER_HERO[c.slug]
    return {
      slug: c.slug,
      label: t(`nav.${c.nameKey}`),
      description: (CLUSTER_INTROS[c.slug].card ?? CLUSTER_INTROS[c.slug])[lng],
      count: counts.byCategory[c.slug] ?? 0,
      image: img ? { src: img.src, alt: imgAlt(img, locale) } : undefined,
    }
  })
  // Hero stat strip: entry-based figures only while entries are published.
  const hasEntries = counts.entries > 0
  const stats = [
    ...(hasEntries ? [{ value: counts.entries, label: lng === 'vi' ? 'Mục' : 'Entries' }] : []),
    { value: CATEGORIES.length, label: lng === 'vi' ? 'Cụm' : 'Clusters' },
    ...(hasEntries ? [{ value: 8, label: lng === 'vi' ? 'Lĩnh vực' : 'Areas' }] : []),
    { value: 2, display: 'vi · en', label: lng === 'vi' ? 'Ngôn ngữ' : 'Languages' },
  ]
  const edition = hasEntries
    ? lng === 'vi'
      ? `Phiên bản 2026.04 · ${counts.entries} mục đã rà soát`
      : `Edition 2026.04 · ${counts.entries} reviewed ${counts.entries === 1 ? 'entry' : 'entries'}`
    : lng === 'vi'
      ? 'Phiên bản 2026.04'
      : 'Edition 2026.04'
  const noticeLink = { href: '/updates', label: t('nav.updates') }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([{ name: t('site.name'), path: locale === 'vi' ? '/' : '/en' }])}
      />
      {/* 24/12/2026: WebSite + publisher Organization (facts from lib/site.ts,
          the Jurion & Partners standard of 24/11/2026; nothing new). */}
      <JsonLd data={buildSiteJsonLd(lng === 'en' ? 'en' : 'vi')} />

      <HomeHero
        eyebrow={t('home.heroEyebrow')}
        title={t('home.heroTitle')}
        lead={t('home.heroLead')}
        primaryCta={t('home.exploreCta')}
        secondaryCta={t('home.glossaryCta')}
        primaryHref="/legal-system"
        secondaryHref="/updates"
        edition={edition}
        stats={stats}
      />

      <ClustersGrid
        eyebrow={lng === 'vi' ? 'Khám phá' : 'Explore'}
        title={t('home.categoriesTitle')}
        lead={
          lng === 'vi'
            ? 'Sáu cụm cốt lõi, sắp xếp từ kiến trúc thượng tầng (Hiến pháp, luật) xuống thực tiễn (FAQ, thuật ngữ).'
            : 'Six core clusters, ordered from the top-down (Constitution, statutes) to the practical (FAQ, terminology).'
        }
        clusters={clusters}
        entriesLabel={lng === 'vi' ? 'mục' : 'entries'}
        emptyLabel={lng === 'vi' ? 'Đang biên soạn' : 'In preparation'}
      />

      <FeaturedEntries
        eyebrow={lng === 'vi' ? 'Bắt đầu từ đây' : 'Start here'}
        title={t('home.featuredTitle')}
        lead={
          lng === 'vi'
            ? 'Ba mục nền tảng nếu bạn mới tiếp cận hệ thống pháp luật Việt Nam.'
            : "Three foundational entries if you're new to Vietnam's legal system."
        }
        entries={featured}
        locale={locale}
        emptyNotice={
          <PreparationNotice
            eyebrow={lng === 'vi' ? 'Nội dung đang được biên soạn' : 'Entries in preparation'}
            body={
              lng === 'vi'
                ? 'Các mục nền tảng để bắt đầu tìm hiểu đang được biên soạn và rà soát chuyên môn trước khi đăng tải.'
                : 'The foundational entries for getting started are being prepared and reviewed before they are published.'
            }
            note={
              lng === 'vi'
                ? 'Trong thời gian này, người đọc có thể tham khảo danh mục văn bản pháp luật mới được công bố tại trang Cập nhật pháp luật.'
                : 'In the meantime, the Legal updates page lists newly issued Vietnamese legal instruments.'
            }
            link={noticeLink}
            image={{ src: images.blogReadingDecree.src, alt: imgAlt(images.blogReadingDecree, locale) }}
          />
        }
      />

      <SectionFadeUp>
        <RecentUpdatesTeaser
          locale={lng}
          labels={{
            eyebrow: t('recentUpdates.eyebrow'),
            title: t('recentUpdates.title'),
            lead: t('recentUpdates.lead'),
            viewAll: t('recentUpdates.viewAll'),
            issued: lng === 'vi' ? 'Ban hành' : 'Issued',
            issuingBody: lng === 'vi' ? 'Cơ quan ban hành' : 'Issuing body',
            // Linked only while the commentary list has published posts.
            commentary:
              counts.posts > 0
                ? lng === 'vi'
                  ? 'Bình luận & phân tích pháp lý'
                  : 'Legal commentary & analysis'
                : undefined,
          }}
        />
      </SectionFadeUp>

      <PrincipleBand
        eyebrow={lng === 'vi' ? 'Nguyên tắc biên soạn' : 'Editorial principle'}
        statement={
          lng === 'vi'
            ? 'Nội dung được biên soạn dựa trên văn bản pháp luật và nguồn chính thức của Nhà nước.'
            : 'Content is prepared on the basis of legal texts and official state sources.'
        }
        attribution={
          lng === 'vi'
            ? 'Các mục được rà soát chuyên môn trước khi đăng tải và ghi rõ ngày cập nhật. Nội dung chỉ có giá trị tham khảo, không thay thế cho ý kiến tư vấn pháp lý.'
            : 'Entries are reviewed before they are published and show the date of their last update. The content is for reference only and does not replace legal advice.'
        }
      />

      <TrustedSources
        caption={t('trustedSources.caption')}
        subcaption={t('trustedSources.subcaption')}
        locale={lng}
      />

      <div className="py-12">
        <Ornament />
      </div>
    </>
  )
}
