import { connection } from 'next/server'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/metadata'
import { CONTACT_VN, CONTACT_EN, type ContactBranch } from '@/lib/site'
import { publicContactSettings } from '@/lib/contact-settings'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import { Ornament } from '@/components/ui/Ornament'
import { ContactForm } from '@/components/contact/ContactForm'

type Params = Promise<{ locale: string }>

// Rendered per request: whether the form is open is an admin setting in the CMS
// and must never be baked in at build time. The [locale] layout has
// generateStaticParams, so without force-dynamic Next marks this route SSG and
// `connection()` throws during the on-demand render (500 seen on 30/11/2026).
export const dynamic = 'force-dynamic'

// Copy: the November (30/11/2026) contact page, unchanged. The page shell and
// styling follow the July site (as the About page); the July site had no
// contact page.
const COPY = {
  vi: {
    title: 'Gửi yêu cầu tư vấn',
    kicker: 'Liên hệ',
    crumb: 'Liên hệ',
    lead: 'law.org.vn chỉ cung cấp thông tin tham khảo. Nếu bạn cần luật sư xem xét một vụ việc cụ thể, hãy gửi yêu cầu cho Công ty Luật Jurion & Partners qua biểu mẫu dưới đây.',
    description:
      'Gửi yêu cầu tư vấn cho Công ty Luật Jurion & Partners, đơn vị biên soạn law.org.vn, hoặc liên hệ qua tổng đài tư vấn pháp luật và email.',
    before: 'Trước khi gửi',
    steps: [
      'Mô tả ngắn gọn sự việc, người liên quan và thời hạn cần lưu ý.',
      'Chưa gửi hợp đồng, tài liệu hay thông tin cần bảo mật ở bước này.',
      'Phạm vi hỗ trợ, lịch hẹn và chi phí sẽ được trao đổi sau khi tiếp nhận.',
    ],
    response: 'Yêu cầu được tiếp nhận và xem xét trong giờ làm việc. Luật sư sẽ liên hệ lại với bạn khi phù hợp.',
    direct: 'Liên hệ trực tiếp',
    slip: 'Phiếu yêu cầu tư vấn',
    closedTitle: 'Biểu mẫu trực tuyến tạm thời chưa mở',
    closedLead: 'Bạn vẫn có thể liên hệ với Jurion & Partners qua tổng đài hoặc email dưới đây.',
    officesEyebrow: 'Văn phòng',
    officesTitle: 'Địa chỉ văn phòng',
  },
  en: {
    title: 'Send a consultation request',
    kicker: 'Contact',
    crumb: 'Contact',
    lead: 'law.org.vn provides reference information only. If you need a lawyer to look at a specific matter, send your request to Jurion & Partners using the form below.',
    description:
      'Send a consultation request to Jurion & Partners, the publisher of law.org.vn, or reach the firm through its Legal Consultation Center and email.',
    before: 'Before you send',
    steps: [
      'Briefly describe what happened, who is involved and any deadline.',
      'Do not send contracts, documents or confidential details at this stage.',
      'Scope, appointment and fees are discussed after your request is reviewed.',
    ],
    response: 'Requests are received and reviewed during business hours. A lawyer will contact you where appropriate.',
    direct: 'Direct contact',
    slip: 'Consultation request',
    closedTitle: 'The online form is not open yet',
    closedLead: 'You can still reach Jurion & Partners by phone or email.',
    officesEyebrow: 'Offices',
    officesTitle: 'Office locations',
  },
} as const

export async function generateMetadata({ params }: { params: Params }) {
  const { locale } = await params
  const lng = locale === 'en' ? 'en' : 'vi'
  return buildPageMetadata({
    title: COPY[lng].kicker,
    description: COPY[lng].description,
    path: '/contact',
    locale,
  })
}

export default async function ContactPage({ params }: { params: Params }) {
  await connection()
  const intake = await publicContactSettings()
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()
  const lng: 'vi' | 'en' = locale === 'en' ? 'en' : 'vi'
  const copy = COPY[lng]
  const contact = lng === 'vi' ? CONTACT_VN : CONTACT_EN

  const crumbs = [{ label: t('nav.home'), href: '/' }, { label: copy.crumb }]

  // The shared Tổng đài and the site's email (standard of 24/11/2026), shown
  // beside the form and in place of it while the form is closed.
  const lines = [
    { label: contact.labels.consultation, value: contact.consultation.label, href: `tel:${contact.consultation.tel}` },
    { label: contact.labels.email, value: contact.email, href: `mailto:${contact.email}` },
  ]
  // Head office and branch as equals (brand standard, section 3): label, name,
  // address, that location's Tel numbers and its own Hotline, all from site.ts.
  const offices: ContactBranch[] = [contact.headOffice, contact.branch]

  const renderLines = () => (
    <ul className="mt-4 divide-y divide-[var(--rule)] overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
      {lines.map((line) => (
        <li key={line.href}>
          <a
            href={line.href}
            className="group flex items-center justify-between gap-3 px-5 py-3.5 text-sm transition hover:bg-[var(--surface-deep)]"
          >
            <span>
              <span className="block text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">{line.label}</span>
              <span className="mt-1 block text-[var(--fg)]">{line.value}</span>
            </span>
            <span aria-hidden className="text-[var(--color-gold-500)] transition-transform group-hover:translate-x-1">→</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          crumbs.map((c) => ({
            name: c.label,
            path: locale === 'vi' ? c.href || '/contact' : c.href ? `/en${c.href}` : '/en/contact',
          })),
        )}
      />

      <Section spacing="tight" width="wide" className="border-b border-[var(--rule)]">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl">
          <Eyebrow>{copy.kicker}</Eyebrow>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] text-[var(--fg)] md:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--fg-muted)]">{copy.lead}</p>
        </div>
      </Section>

      <Section width="wide">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4" aria-label={copy.before}>
            <Eyebrow>{copy.before}</Eyebrow>
            <ol className="mt-4 space-y-4">
              {copy.steps.map((step, i) => (
                <li key={step} className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tabular-nums text-[var(--color-gold-500)]" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-base leading-relaxed text-[var(--fg-muted)]">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-[var(--fg-muted)]">{copy.response}</p>

            {intake.enabled && (
              <div className="mt-10">
                <Eyebrow>{copy.direct}</Eyebrow>
                {renderLines()}
              </div>
            )}
          </aside>

          <div className="lg:col-span-8">
            <div className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] md:p-8">
              <h2 className="font-heading text-2xl font-bold leading-snug text-[var(--fg)]">
                {intake.enabled ? copy.slip : copy.closedTitle}
              </h2>
              <div aria-hidden className="mt-4 mb-6 h-[2px] w-16 bg-[var(--color-gold-500)]" />
              {intake.enabled ? (
                <ContactForm locale={lng} email={contact.email} intake={intake} />
              ) : (
                <div>
                  <p className="text-base leading-relaxed text-[var(--fg-muted)]">{copy.closedLead}</p>
                  {renderLines()}
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="deep" bordered width="wide">
        <Eyebrow>{copy.officesEyebrow}</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[var(--fg)]">{copy.officesTitle}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {offices.map((office) => (
            <article
              key={office.label}
              className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {office.label}
              </p>
              <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-[var(--fg)]">{office.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]">{office.addressLine}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex flex-wrap gap-x-3">
                  <dt className="text-[var(--fg-muted)]">{contact.labels.tel}:</dt>
                  <dd className="flex flex-wrap gap-x-3">
                    {office.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="whitespace-nowrap text-[var(--fg)] transition hover:text-[var(--color-gold-500)]"
                      >
                        {phone.label}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-3">
                  <dt className="text-[var(--fg-muted)]">{contact.labels.hotline}:</dt>
                  <dd>
                    <a
                      href={`tel:${office.hotline.tel}`}
                      className="whitespace-nowrap text-[var(--fg)] transition hover:text-[var(--color-gold-500)]"
                    >
                      {office.hotline.label}
                    </a>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </Section>

      <div className="py-12">
        <Ornament />
      </div>
    </>
  )
}
