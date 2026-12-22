import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Keep this beside src/app so Next includes locale redirects and rewrites.
  // Retain the Edge middleware convention supported by the Workers adapter.
  matcher: ['/((?!admin|api|_next|.*\\..*).*)'],
}
