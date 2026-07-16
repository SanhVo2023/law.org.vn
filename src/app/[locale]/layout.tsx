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
import { beVietnamPro, playfair, jetbrainsMono } from '@/lib/fonts'
import '../globals.css'
import '../public.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://law.org.vn'),
  title: {
    default: 'law.org.vn — Vietnam Legal Knowledge Portal',
    template: '%s | law.org.vn',
  },
  description:
    'law.org.vn — an encyclopedic, non-commercial knowledge portal explaining Vietnam\'s legal system, courts, and procedures.',
  // Favicon is provided by the app/icon.svg file convention (auto-injected by Next).
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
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
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeScript />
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
