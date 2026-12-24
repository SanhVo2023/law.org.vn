import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { getTranslations, getLocale } from 'next-intl/server'
import { LocaleSwitcher } from '@/components/LocaleSwitcher'
import { DarkModeToggle } from '@/components/DarkModeToggle'
import { CATEGORIES, CLUSTER_HINTS } from '@/lib/site'
import { TopicsMenu } from './TopicsMenu'
import { HeaderNavLinks } from './HeaderNavLinks'
import { MobileMenu } from './MobileMenu'
import { getPublishedCounts } from '@/lib/published'

export async function SiteHeader() {
  const t = await getTranslations()
  const locale = await getLocale()
  const lng = locale === 'en' ? 'en' : 'vi'

  const topics = CATEGORIES.map((c) => ({
    href: `/${c.slug}`,
    label: t(`nav.${c.nameKey}`),
    hint: CLUSTER_HINTS[c.slug]?.[lng],
  }))
  const topicsLabel = lng === 'vi' ? 'Cụm chủ đề' : 'Topics'
  // "Bình luận" is linked only while the commentary list has published posts.
  const hasCommentary = (await getPublishedCounts()).posts > 0
  const navLinks = [
    ...(hasCommentary ? [{ href: '/blog', label: t('nav.blog') }] : []),
    { href: '/updates', label: t('nav.updates') },
    { href: '/faq', label: t('nav.faq') },
    { href: '/about', label: t('nav.about') },
  ]
  // Widths measured in the browser (qa/2026-12-23-audit/law.org.vn/REPORT.md):
  // with the logo added, the July Vietnamese nav (five links) needs 712px and
  // only fits beside the brand from 1160px; without "Bình luận" it needs 603px
  // and fits from 1024px (July's breakpoint) once the logo is 22px high there.
  // The July tagline fits only stacked under the wordmark, and only without
  // "Bình luận" (with it, the nav would wrap at 1280px).
  const compact = !hasCommentary

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-6">
        {/* Official Jurion & Partners logo before the site's own wordmark. Light
            theme: file 06 (transparent, for white grounds). Dark theme: Official Jurion & Partners logo for dark grounds (24/12/2026): the 01/04/05 artwork as a transparent web file, taken from jurion.com.vn's own web logo (its footer logo file, the same artwork as its dark header) (Mr Hiển, 22/11: "Bố trí logo tương tự website jurion.com.vn"; 01 navy, 04 black, 05 light navy). Margin trimmed only.
            Below 640px the logo sits above the wordmark so the bar keeps room for
            VI/EN, theme and menu. */}
        <Link href="/" className="group flex shrink-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2.5">
          <Image
            src="/asset/jurion/jurion-logo-transparent.webp"
            width={720}
            height={184}
            alt="Jurion & Partners"
            priority
            unoptimized
            className={compact ? 'logo-on-light header-logo header-logo--nav-lg block w-auto' : 'logo-on-light header-logo block w-auto'}
          />
          <Image
            src="/asset/jurion/jurion-logo-dark.webp"
            width={932}
            height={233}
            alt=""
            aria-hidden
            priority
            unoptimized
            className={compact ? 'logo-on-dark header-logo header-logo--nav-lg block w-auto' : 'logo-on-dark header-logo block w-auto'}
          />
          <span aria-hidden className="hidden h-6 w-px bg-[var(--rule-strong)] sm:block" />
          <span className="flex flex-col gap-1">
            <span
              className={
                compact
                  ? 'font-heading text-base font-bold leading-none tracking-tight sm:text-xl sm:leading-normal xl:leading-tight'
                  : 'font-heading text-base font-bold leading-none tracking-tight sm:text-xl sm:leading-normal'
              }
            >
              law<span className="text-[var(--color-gold-500)]">.</span>org<span className="text-[var(--color-gold-500)]">.</span>vn
            </span>
            {compact && (
              <span className="hidden whitespace-nowrap text-[0.62rem] uppercase leading-none tracking-[0.16em] text-[var(--fg-muted)] transition group-hover:text-[var(--color-gold-500)] xl:block">
                {t('site.tagline')}
              </span>
            )}
          </span>
        </Link>

        {/* Desktop nav from 1024px as in July while "Bình luận" is hidden; from
            1160px when it is shown (the menu button serves 1024–1159px then). */}
        <nav
          className={
            compact
              ? 'hidden items-center gap-7 text-sm lg:flex'
              : 'hidden items-center gap-7 text-sm min-[1160px]:flex'
          }
        >
          <TopicsMenu label={topicsLabel} items={topics} />
          <HeaderNavLinks links={navLinks} />
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <DarkModeToggle />
          <MobileMenu
            topicsLabel={topicsLabel}
            topics={topics}
            links={navLinks}
            desktopFrom={compact ? 'lg' : 'wide'}
          />
        </div>
      </div>
    </header>
  )
}
