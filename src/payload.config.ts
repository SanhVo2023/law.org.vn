import { cloudflareCMSEmail } from './lib/cms-email'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildConfig } from 'payload'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import {
  lexicalEditor,
  HeadingFeature,
  BlockquoteFeature,
  LinkFeature,
  UnorderedListFeature,
  OrderedListFeature,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  StrikethroughFeature,
  InlineCodeFeature,
  HorizontalRuleFeature,
  UploadFeature,
  FixedToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { r2Storage } from '@payloadcms/storage-r2'
import { getBindings } from './lib/cloudflare'
import { withCollectionRevalidation, withGlobalRevalidation } from './lib/revalidate-hook'

// Collections
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { Articles } from './collections/Articles'
import { Categories } from './collections/Categories'
import { LegalUpdates } from './collections/LegalUpdates'
import { BlogPosts } from './collections/BlogPosts'
import { ContactSubmissions } from './collections/ContactSubmissions'

// Globals
import { SiteSettings } from './globals/SiteSettings'
import { ContactSettings } from './globals/ContactSettings'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

if (!process.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET === 'default-secret-change-me') {
  throw new Error('PAYLOAD_SECRET env var must be set to a real random 32+ char string')
}
const bindings = await getBindings()

// Origins allowed to make authenticated, cookie-based mutations from the admin
// panel (CSRF) and cross-origin API reads (CORS). The admin UI authenticates with
// the `payload-token` COOKIE, which IS subject to CSRF — so Payload checks the
// request Origin against `csrf`. If the custom domain (or www variant) is missing,
// the admin loads and reads work but EVERY Save returns 403. (Bearer-token API
// calls skip CSRF, which is why scripts worked while the browser admin didn't.)
// SITE_URL also includes the configured Cloudflare Worker preview origin.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const adminOrigins = Array.from(
  new Set(
    [
      SITE_URL,
      'https://law.org.vn',
      'https://www.law.org.vn',
      // The Worker addresses: until the domain moves to Cloudflare the owner
      // signs in at the workers.dev address, and without them every admin save
      // returned 403 (owner report, 10/12/2026).
      'https://apolo-law-org-vn.apololawyers.workers.dev',
      'https://apolo-law-org-vn-preview.apololawyers.workers.dev',
      'http://localhost:3000',
      'http://localhost:3010',
    ].filter((v): v is string => Boolean(v)),
  ),
)

export default buildConfig({
  email: cloudflareCMSEmail({ binding: bindings.EMAIL, from: bindings.EMAIL_FROM, name: 'Jurion & Partners Legal Library' }),
  serverURL: SITE_URL,
  secret: process.env.PAYLOAD_SECRET,
  // Cloudflare Workers rejects PBKDF2 above 100,000 iterations. Payload 3.93+ supports this natively
  // (hash prefix pbkdf2-sha256-100k-v1:), replacing the node_modules patch used up to 3.91.
  auth: { passwordHashIterations: 100000 },

  // Allow the admin's configured origin, custom domain, and localhost to read
  // cross-origin and to pass CSRF on Save.
  cors: adminOrigins,
  csrf: adminOrigins,

  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — law.org.vn Admin',
    },
  },

  // Bilingual: Vietnamese primary, English fallback
  localization: {
    locales: [
      { label: 'Tiếng Việt', code: 'vi' },
      { label: 'English', code: 'en' },
    ],
    defaultLocale: 'vi',
    fallback: true,
  },

  collections: [
    Users,
    ContactSubmissions,
    ...[Media, Categories, Articles, BlogPosts, LegalUpdates].map(withCollectionRevalidation),
  ],

  globals: [
    ContactSettings,
    SiteSettings,
    Header,
    Footer,
  ].map(withGlobalRevalidation),

  editor: lexicalEditor({
    features: () => [
      HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
      BlockquoteFeature(),
      LinkFeature({ enabledCollections: ['articles', 'blog-posts'] }),
      UnorderedListFeature(),
      OrderedListFeature(),
      BoldFeature(),
      ItalicFeature(),
      UnderlineFeature(),
      StrikethroughFeature(),
      InlineCodeFeature(),
      HorizontalRuleFeature(),
      UploadFeature({ collections: { media: { fields: [] } } }),
      FixedToolbarFeature(),
    ],
  }),

  db: sqliteD1Adapter({
    binding: bindings.D1,
    push: process.env.NODE_ENV !== 'production',
  }),
  logger: { options: { enabled: true }, destination: { write: (message: string) => console.log(message.trimEnd()) } },

  plugins: [
    seoPlugin({
      collections: ['articles', 'blog-posts'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) =>
        `${typeof doc?.title === 'string' ? doc.title : 'law.org.vn'} | Vietnam Legal Knowledge Portal`,
      generateDescription: ({ doc }) =>
        typeof doc?.excerpt === 'string' ? doc.excerpt : '',
    }),
    // Keep existing root-level keys when copying media into this site's bucket.
    r2Storage({ bucket: bindings.R2, collections: { media: true } }),
  ],

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
