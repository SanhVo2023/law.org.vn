import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  // 'as-needed' — Vietnamese (default locale) is served UNPREFIXED, matching the
  // canonical + hreflang URLs the pages already declare. Under the previous
  // 'always' setting every internal link pointed at /vi/… while canonicals said
  // /… , circulating two URL variants for the same content (QA-LORG-039/052).
  // /vi/* requests now 308-redirect to the unprefixed form; /en stays prefixed.
  localePrefix: 'as-needed',
})

export type Locale = (typeof routing.locales)[number]
