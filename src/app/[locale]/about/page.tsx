import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { CATEGORIES } from '@/lib/site'
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/metadata'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Ornament } from '@/components/ui/Ornament'
import { HistoryTimeline } from '@/components/home/HistoryTimeline'

type Params = Promise<{ locale: string }>

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Params }) {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return buildPageMetadata({
    title: t('nav.about'),
    description:
      locale === 'vi'
        ? 'Bộ tri thức pháp luật song ngữ Việt - Anh, trình bày rõ ràng và có hệ thống về Hiến pháp, tòa án, tố tụng và hệ thống pháp luật Việt Nam.'
        : 'A bilingual Vietnamese English legal knowledge base, providing a clear and systematic overview of Vietnam’s Constitution, courts, litigation procedures and legal system.',
    path: '/about',
    locale,
  })
}

export default async function AboutPage({ params }: { params: Params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()
  const lng = locale === 'en' ? 'en' : 'vi'

  const crumbs = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about') },
  ]

  const purpose =
    lng === 'vi'
      ? 'law.org.vn là bộ tri thức pháp luật song ngữ Việt\u00a0-\u2060\u00a0Anh, trình bày rõ ràng và có hệ thống về Hiến pháp, tòa án, tố tụng và hệ thống pháp luật Việt Nam. Mục tiêu là giúp người đọc hiểu đúng pháp luật Việt Nam. Đây là tài liệu tham khảo để hiểu, không thay cho ý kiến tư vấn pháp lý trong từng trường hợp cụ thể.'
      : 'law.org.vn is a bilingual Vietnamese English legal knowledge base, providing a clear and systematic overview of Vietnam’s Constitution, courts, litigation procedures and legal system. Its purpose is to help readers understand Vietnamese law accurately. It is a reference for understanding, not a substitute for legal advice in any specific case.'

  const publisher =
    lng === 'vi'
      ? 'law.org.vn do Công ty Luật Jurion & Partners, trước đây là Apolo Lawyers, biên soạn và phát hành.'
      : 'law.org.vn is prepared and published by Jurion & Partners, formerly known as Apolo Lawyers.'

  const sources =
    lng === 'vi'
      ? 'Nội dung được biên soạn dựa trên các nguồn chính thức của Nhà nước, gồm Cổng Thông tin điện tử Chính phủ, Quốc hội, Tòa án nhân dân tối cao và Cổng Văn bản quy phạm pháp luật (vbpl.vn). Các mục được rà soát chuyên môn trước khi đăng tải và ghi rõ ngày cập nhật; tiêu đề văn bản được trình bày nhằm hỗ trợ tra cứu.'
      : 'Content is prepared on the basis of official state sources, including the Government Portal, the National Assembly, the Supreme People’s Court and the Legal Documents Portal (vbpl.vn). Entries are reviewed before they are published and show the date of their last update; document titles are provided for reference and search purposes.'

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          crumbs.map((c) => ({
            name: c.label,
            path: locale === 'vi' ? c.href || '/about' : c.href ? `/en${c.href}` : '/en/about',
          })),
        )}
      />

      <Section spacing="tight" width="wide" className="border-b border-[var(--rule)]">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl">
          <Eyebrow>{t('nav.about')}</Eyebrow>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] text-[var(--fg)] md:text-5xl">
            {lng === 'vi' ? 'Về law.org.vn' : 'About law.org.vn'}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--fg-muted)]">{purpose}</p>
          {/* The one succession statement (Jurion & Partners standard, section 5),
              worded as on the November site. */}
          <p className="mt-4 text-lg leading-relaxed text-[var(--fg-muted)]">{publisher}</p>
        </div>
      </Section>

      <Section width="wide">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>{lng === 'vi' ? 'Nguồn & phương pháp' : 'Sources & method'}</Eyebrow>
            <p className="mt-4 max-w-[var(--measure)] text-base leading-relaxed text-[var(--fg-muted)]">
              {sources}
            </p>
          </div>
          <div className="lg:col-span-5">
            <Eyebrow>{lng === 'vi' ? 'Nội dung' : "What's inside"}</Eyebrow>
            <ul className="mt-4 divide-y divide-[var(--rule)] overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}`}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm transition hover:bg-[var(--surface-deep)]"
                  >
                    <span className="text-[var(--fg)]">{t(`nav.${c.nameKey}`)}</span>
                    <span className="text-[var(--color-gold-500)]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <HistoryTimeline
        locale={lng}
        labels={{
          eyebrow: lng === 'vi' ? 'Cột mốc lịch sử' : 'Historical milestones',
          title: t('timeline.title'),
          lead: t('timeline.lead'),
          scrollHint: t('timeline.scrollHint'),
        }}
      />

      <div className="py-12">
        <Ornament />
      </div>
    </>
  )
}
