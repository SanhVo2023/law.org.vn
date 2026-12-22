/* Root layout for the public site (the Payload admin has its own root layout in
 * app/(payload)/layout.tsx). Rendering <html> here — the canonical next-intl
 * pattern — lets us set the lang attribute from the active locale, fixing the
 * empty <html lang=""> flagged across the site (QA-LORG-019/021/023/025/027/030/035). */
import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { ThemeScript } from '@/components/ThemeScript'
import { ThemeSync } from '@/components/ThemeSync'
import { beVietnamPro, playfair, jetbrainsMono } from '@/lib/fonts'
import '../globals.css'
import '../public.css'

// Locale-aware defaults: every page sets its own title and description; these
// reach only pages without one (the 404 page), which showed English on /vi.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const vi = locale !== 'en'
  return {
    ...metadata,
    title: {
      default: vi ? 'law.org.vn — Bộ tri thức pháp luật Việt Nam' : 'law.org.vn — Vietnam Legal Knowledge Portal',
      template: '%s | law.org.vn',
    },
    description: vi
      ? 'Bộ tri thức pháp luật song ngữ Việt - Anh, trình bày rõ ràng và có hệ thống về Hiến pháp, tòa án, tố tụng và hệ thống pháp luật Việt Nam.'
      : 'A bilingual Vietnamese English legal knowledge base, providing a clear and systematic overview of Vietnam’s Constitution, courts, litigation procedures and legal system.',
  }
}

const metadata: Metadata = {
  // Only the production Worker may be indexed; the preview Worker is noindex.
  robots: process.env.APOLO_ENVIRONMENT === 'production' ? undefined : { index: false, follow: false },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://law.org.vn'),
  // Jurion & Partners icon set (official file 02), served from public/. This is
  // the only icon declaration: there is no app/icon.* or app/favicon.ico file.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
}

const GTM_ID = 'GTM-MNQVVHVT'
const GTM_INLINE = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`

export function generateStaticParams() {
  // No build-time database on Cloudflare: pages are rendered and cached at
  // request time from the Worker's D1 (locale validation stays below).
  return []
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  setRequestLocale(locale as Locale)
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Google Tag Manager: the owner's snippet, unchanged. Production only. */}
        {process.env.APOLO_ENVIRONMENT === 'production' ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
            <script dangerouslySetInnerHTML={{ __html: GTM_INLINE }} />
          </>
        ) : null}
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeScript />
          <ThemeSync />
          <div className="public-site">
            {/* National accent — cờ đỏ sao vàng colours */}
            <div
              aria-hidden
              className="no-print h-1 w-full"
              style={{ background: 'linear-gradient(90deg, var(--color-flag-red), var(--color-gold-500) 50%, var(--color-flag-red))' }}
            />
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
