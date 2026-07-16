// Generated from assets.json (image-generator-ui /batch output, 2026-04-27).
// To regenerate after re-running the batch tool: copy/regenerate assets.json then hand-edit this file.

const R2_BASE = 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn'

type ImageEntry = {
  src: string
  width: number
  height: number
  alt: string
  /** Vietnamese alt text for vi-locale pages (QA-LORG-057/058: screen readers on
   *  vi routes were announcing English alts). Falls back to `alt` when absent. */
  altVi?: string
}

/** Locale-aware alt lookup — use everywhere an ImageEntry alt reaches an <img>. */
export function imgAlt(entry: { alt: string; altVi?: string }, locale: string): string {
  return locale === 'en' ? entry.alt : (entry.altVi ?? entry.alt)
}

export const images = {
  // Original (12)
  heroHome: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-home-19284bd2.webp',
    width: 1920,
    height: 1080,
    alt: 'Vietnamese courthouse façade — institutional gravitas',
    altVi: 'Mặt tiền tòa án Việt Nam — vẻ trang nghiêm định chế',
  },
  heroCourtStructure: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-court-structure-390c1946.webp',
    width: 1600,
    height: 900,
    alt: 'Empty Vietnamese courtroom bench — court structure',
    altVi: 'Bục xét xử trống trong phòng xử án — cơ cấu tòa án',
  },
  heroLegalSystem: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-legal-system-41b500f7.webp',
    width: 1600,
    height: 900,
    alt: 'Stacked Vietnamese law books — legal system overview',
    altVi: 'Chồng sách luật Việt Nam — tổng quan hệ thống pháp luật',
  },
  ogDefault: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/og/og-default-1c1b0917.webp',
    width: 1200,
    height: 630,
    alt: 'law.org.vn social card',
  },
  iconScales: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-scales-ce6d32dc.webp',
    width: 1024,
    height: 1024,
    alt: 'Scales of justice icon',
  },
  iconGavel: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-gavel-63adea77.webp',
    width: 1024,
    height: 1024,
    alt: 'Gavel icon',
  },
  iconPillar: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-pillar-bb3b5ca6.webp',
    width: 1024,
    height: 1024,
    alt: 'Classical pillar icon — pillar of law',
  },
  iconBook: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-book-89a77cb1.webp',
    width: 1024,
    height: 1024,
    alt: 'Open law book icon',
  },
  iconDocument: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-document-8be392c0.webp',
    width: 1024,
    height: 1024,
    alt: 'Legal document with seal icon',
  },
  iconShield: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-shield-2c3c0fbf.webp',
    width: 1024,
    height: 1024,
    alt: 'Shield of rights icon',
  },
  iconFavicon: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/icon/icon-favicon-dc888557.webp',
    width: 512,
    height: 512,
    alt: 'law.org.vn favicon — mini scales',
  },
  bgParchmentTexture: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/background/bg-parchment-texture-0a3d5338.webp',
    width: 1920,
    height: 1080,
    alt: 'Subtle parchment background texture',
  },

  // Cluster heroes (6)
  heroClusterLegalSystem: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-legal-system-36877279.webp',
    width: 1600,
    height: 900,
    alt: 'National Assembly chamber — Vietnamese legal system',
    altVi: 'Phòng họp Quốc hội — cụm Hệ thống pháp luật',
  },
  heroClusterCourtSystem: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-court-system-2d944f92.webp',
    width: 1600,
    height: 900,
    alt: 'Vietnamese courtroom bench — court system cluster',
    altVi: 'Bục xét xử phòng xử án Việt Nam — cụm Hệ thống tòa án',
  },
  heroClusterLitigation: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-litigation-133c6914.webp',
    width: 1600,
    height: 900,
    alt: 'Bound legal files on a desk — litigation cluster',
    altVi: 'Hồ sơ pháp lý đóng tập trên bàn làm việc — cụm Tố tụng',
  },
  heroClusterRights: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-rights-122b2f8e.webp',
    width: 1600,
    height: 900,
    alt: 'Vietnamese Constitution book — rights cluster',
    altVi: 'Cuốn Hiến pháp Việt Nam — cụm Quyền công dân',
  },
  heroClusterTerminology: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-terminology-9714da42.webp',
    width: 1600,
    height: 900,
    alt: 'Vietnamese legal dictionary — terminology cluster',
    altVi: 'Từ điển pháp lý Việt Nam — cụm Thuật ngữ',
  },
  heroClusterFaq: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/hero/hero-cluster-faq-9be638c0.webp',
    width: 1600,
    height: 900,
    alt: 'Hand-bound legal codex — FAQ cluster',
    altVi: 'Bộ sách luật đóng tay — cụm Câu hỏi thường gặp',
  },

  // (Cluster glyphs removed 2026-05-19 — replaced by inline SVG glyphs in
  //  src/components/home/ClusterGlyphs.tsx for true transparency.)

  // Article featured images (8)
  articleConstitution2013: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-constitution-2013-8ae64c50.webp',
    width: 1200,
    height: 900,
    alt: 'Vietnamese Constitution document with gold seal',
    altVi: 'Văn bản Hiến pháp Việt Nam với con dấu vàng',
  },
  articleSupremePeoplesCourt: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-supreme-peoples-court-3340c41b.webp',
    width: 1200,
    height: 900,
    alt: 'Supreme People\'s Court Hanoi facade',
    altVi: 'Mặt tiền trụ sở Tòa án nhân dân tối cao tại Hà Nội',
  },
  articleCivilProcedureOverview: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-civil-procedure-overview-adfa5ec8.webp',
    width: 1200,
    height: 900,
    alt: 'Court bench from petitioner\'s perspective',
    altVi: 'Bục xét xử nhìn từ vị trí đương sự',
  },
  articlePropertyRights: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-property-rights-0288eb1e.webp',
    width: 1200,
    height: 900,
    alt: 'Land-use rights certificate detail',
    altVi: 'Chi tiết giấy chứng nhận quyền sử dụng đất',
  },
  articleWhenToHireLawyer: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-when-to-hire-lawyer-3e2c2acb.webp',
    width: 1200,
    height: 900,
    alt: 'Lawyer-client meeting silhouette',
    altVi: 'Bóng dáng buổi làm việc giữa luật sư và khách hàng',
  },
  articleCivilMediation: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-civil-mediation-a3ba3905.webp',
    width: 1200,
    height: 900,
    alt: 'Mediation handshake across table',
    altVi: 'Cái bắt tay hòa giải qua bàn làm việc',
  },
  articleStatutesOfLimitation: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-statutes-of-limitation-39bbe03c.webp',
    width: 1200,
    height: 900,
    alt: 'Hourglass on legal document',
    altVi: 'Đồng hồ cát đặt trên văn bản pháp lý',
  },
  articleNotarization: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/article-notarization-22b5e3df.webp',
    width: 1200,
    height: 900,
    alt: 'Notary wax seal on parchment',
    altVi: 'Dấu sáp công chứng trên giấy da',
  },

  // Decoratives (4)
  bgGridOverlay: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/background/bg-grid-overlay-3226917c.webp',
    width: 1920,
    height: 1080,
    alt: 'Faint navy grid overlay',
  },
  bgWatermarkSeal: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/background/bg-watermark-seal-ec337d18.webp',
    width: 800,
    height: 800,
    alt: 'Antique gold institutional watermark seal',
  },
  ornamentFleuronRule: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/background/ornament-fleuron-rule-0a67fb5f.webp',
    width: 1200,
    height: 60,
    alt: 'Fleuron horizontal rule ornament',
  },
  ogCardEn: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/og/og-card-en-cb90bcd5.webp',
    width: 1200,
    height: 630,
    alt: 'law.org.vn English social card',
  },

  // (Trusted-source crests removed 2026-05-19 — replaced by inline SVG emblems
  //  in src/components/home/TrustedSourceEmblems.tsx for true transparency.)

  // Blog featured photographs (8 — editorial-photo, 16:9)
  blogReadingDecree: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-reading-decree-c96b8491.webp',
    width: 1600,
    height: 900,
    alt: 'Open Vietnamese legal document on a dark wood desk under a brass lamp',
    altVi: 'Văn bản pháp luật Việt Nam mở trên bàn gỗ sẫm dưới ánh đèn đồng',
  },
  blogPdplSaas: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-pdpl-saas-eb4440f9.webp',
    width: 1600,
    height: 900,
    alt: 'Server-room corridor with subtle Vietnamese ornamental motifs',
    altVi: 'Hành lang phòng máy chủ với họa tiết trang trí Việt Nam',
  },
  blogCivilCodeShifts: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-civil-code-shifts-613d4886.webp',
    width: 1600,
    height: 900,
    alt: 'Two volumes of the Vietnamese Civil Code on a dark library shelf',
    altVi: 'Hai tập Bộ luật Dân sự Việt Nam trên kệ thư viện gỗ sẫm',
  },
  blogSeverance: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-severance-dd1db20c.webp',
    width: 1600,
    height: 900,
    alt: 'Empty office chair beside a desk with a folded envelope at golden hour',
    altVi: 'Ghế văn phòng trống cạnh bàn làm việc với phong bì gấp lúc chiều muộn',
  },
  blogLimitations: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-limitations-8ca5b2a3.webp',
    width: 1600,
    height: 900,
    alt: 'Hourglass on a stack of legal files in dramatic chiaroscuro',
    altVi: 'Đồng hồ cát trên chồng hồ sơ pháp lý',
  },
  blogNotarisation: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-notarisation-b92ccc24.webp',
    width: 1600,
    height: 900,
    alt: 'Brass notary stamp pressed into red wax on parchment',
    altVi: 'Con dấu công chứng bằng đồng đóng trên sáp đỏ',
  },
  blogCourtVerdict: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-court-verdict-d81570e2.webp',
    width: 1600,
    height: 900,
    alt: "Empty Vietnamese courtroom from petitioner's perspective",
    altVi: 'Phòng xử án Việt Nam trống nhìn từ vị trí đương sự',
  },
  blogForeignInvestment: {
    src: 'https://pub-ebe397ad6fc946888f5c9aacc3cc48bb.r2.dev/law.org.vn/content/blog-foreign-investment-f8a99531.webp',
    width: 1600,
    height: 900,
    alt: 'Modern administrative service hall in Hanoi',
    altVi: 'Sảnh dịch vụ hành chính hiện đại tại Hà Nội',
  },
} satisfies Record<string, ImageEntry>

export type ImageKey = keyof typeof images

// Per-cluster image lookup helpers
export const CLUSTER_HERO: Record<string, ImageEntry> = {
  'legal-system': images.heroClusterLegalSystem,
  'court-system': images.heroClusterCourtSystem,
  litigation: images.heroClusterLitigation,
  rights: images.heroClusterRights,
  terminology: images.heroClusterTerminology,
  faq: images.heroClusterFaq,
}

// Cluster glyphs now use inline SVG (src/components/home/ClusterGlyphs.tsx).

// Per-article featured-image lookup (only for cornerstone topics)
export const ARTICLE_IMAGE: Record<string, ImageEntry> = {
  'constitution-2013': images.articleConstitution2013,
  'supreme-peoples-court': images.articleSupremePeoplesCourt,
  'civil-procedure-overview': images.articleCivilProcedureOverview,
  'property-rights': images.articlePropertyRights,
  'when-to-hire-lawyer': images.articleWhenToHireLawyer,
  'civil-mediation': images.articleCivilMediation,
  'statutes-of-limitation': images.articleStatutesOfLimitation,
  notarization: images.articleNotarization,
}

// Trusted Sources rail now uses inline SVG emblems
// (src/components/home/TrustedSourceEmblems.tsx) — no raster crest map needed.

// Blog featured-image lookup by post slug
export const BLOG_IMAGE: Record<string, ImageEntry> = {
  'reading-vietnamese-decree': images.blogReadingDecree,
  'pdpl-2026-saas-startups': images.blogPdplSaas,
  'civil-code-2015-vs-2005': images.blogCivilCodeShifts,
  'severance-when-triggered': images.blogSeverance,
  'limitations-commercial-disputes': images.blogLimitations,
  'notarisation-vs-authentication': images.blogNotarisation,
  'reading-court-verdict': images.blogCourtVerdict,
  'foreign-investment-single-window': images.blogForeignInvestment,
}

export { R2_BASE }
