// Retained artwork served by Workers Assets. Source URLs, hashes and decoded
// dimensions are recorded in docs/static-asset-sources.json.


export type ImageEntry = {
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
    src: '/images/legacy/hero-home-19284bd2.webp',
    width: 1376,
    height: 768,
    alt: 'Vietnamese courthouse façade — institutional gravitas',
    altVi: 'Mặt tiền tòa án Việt Nam — vẻ trang nghiêm định chế',
  },
  heroCourtStructure: {
    src: '/images/legacy/hero-court-structure-390c1946.webp',
    width: 1376,
    height: 768,
    alt: 'Empty Vietnamese courtroom bench — court structure',
    altVi: 'Bục xét xử trống trong phòng xử án — cơ cấu tòa án',
  },
  heroLegalSystem: {
    src: '/images/legacy/hero-legal-system-41b500f7.webp',
    width: 1376,
    height: 768,
    alt: 'Stacked Vietnamese law books — legal system overview',
    altVi: 'Chồng sách luật Việt Nam — tổng quan hệ thống pháp luật',
  },
  ogDefault: {
    src: '/images/legacy/og-default-1c1b0917.webp',
    width: 1200,
    height: 634,
    alt: 'law.org.vn social card',
  },
  iconScales: {
    src: '/images/legacy/icon-scales-ce6d32dc.webp',
    width: 1024,
    height: 1024,
    alt: 'Scales of justice icon',
  },
  iconGavel: {
    src: '/images/legacy/icon-gavel-63adea77.webp',
    width: 1024,
    height: 1024,
    alt: 'Gavel icon',
  },
  iconPillar: {
    src: '/images/legacy/icon-pillar-bb3b5ca6.webp',
    width: 1024,
    height: 1024,
    alt: 'Classical pillar icon — pillar of law',
  },
  iconBook: {
    src: '/images/legacy/icon-book-89a77cb1.webp',
    width: 1024,
    height: 1024,
    alt: 'Open law book icon',
  },
  iconDocument: {
    src: '/images/legacy/icon-document-8be392c0.webp',
    width: 1024,
    height: 1024,
    alt: 'Legal document with seal icon',
  },
  iconShield: {
    src: '/images/legacy/icon-shield-2c3c0fbf.webp',
    width: 1024,
    height: 1024,
    alt: 'Shield of rights icon',
  },
  iconFavicon: {
    src: '/images/legacy/icon-favicon-dc888557.webp',
    width: 512,
    height: 512,
    alt: 'law.org.vn favicon — mini scales',
  },
  bgParchmentTexture: {
    src: '/images/legacy/bg-parchment-texture-0a3d5338.webp',
    width: 1376,
    height: 768,
    alt: 'Subtle parchment background texture',
  },

  // Cluster heroes (6)
  heroClusterLegalSystem: {
    src: '/images/legacy/hero-cluster-legal-system-36877279.webp',
    width: 1376,
    height: 768,
    alt: 'National Assembly chamber — Vietnamese legal system',
    altVi: 'Phòng họp Quốc hội — cụm Hệ thống pháp luật',
  },
  heroClusterCourtSystem: {
    src: '/images/legacy/hero-cluster-court-system-2d944f92.webp',
    width: 1376,
    height: 768,
    alt: 'Vietnamese courtroom bench — court system cluster',
    altVi: 'Bục xét xử phòng xử án Việt Nam — cụm Hệ thống tòa án',
  },
  heroClusterLitigation: {
    src: '/images/legacy/hero-cluster-litigation-133c6914.webp',
    width: 1376,
    height: 768,
    alt: 'Bound legal files on a desk — litigation cluster',
    altVi: 'Hồ sơ pháp lý đóng tập trên bàn làm việc — cụm Tố tụng',
  },
  heroClusterRights: {
    src: '/images/legacy/hero-cluster-rights-122b2f8e.webp',
    width: 1376,
    height: 768,
    alt: 'Vietnamese Constitution book — rights cluster',
    altVi: 'Cuốn Hiến pháp Việt Nam — cụm Quyền công dân',
  },
  heroClusterTerminology: {
    src: '/images/gen/hero-cluster-terminology-20261226.webp',
    width: 1376,
    height: 768,
    alt: 'A row of bound legal volumes under a brass lamp — terminology cluster',
    altVi: 'Dãy sách pháp lý đóng bìa dưới đèn đồng — cụm Thuật ngữ',
  },
  heroClusterFaq: {
    src: '/images/legacy/hero-cluster-faq-9be638c0.webp',
    width: 1376,
    height: 768,
    alt: 'Hand-bound legal codex — FAQ cluster',
    altVi: 'Bộ sách luật đóng tay — cụm Câu hỏi thường gặp',
  },

  // (Cluster glyphs removed 2026-05-19 — replaced by inline SVG glyphs in
  //  src/components/home/ClusterGlyphs.tsx for true transparency.)

  // Article featured images (8)
  articleConstitution2013: {
    src: '/images/legacy/article-constitution-2013-8ae64c50.webp',
    width: 1200,
    height: 896,
    alt: 'Vietnamese Constitution document with gold seal',
    altVi: 'Văn bản Hiến pháp Việt Nam với con dấu vàng',
  },
  articleSupremePeoplesCourt: {
    src: '/images/legacy/article-supreme-peoples-court-3340c41b.webp',
    width: 1200,
    height: 896,
    alt: 'Supreme People\'s Court Hanoi facade',
    altVi: 'Mặt tiền trụ sở Tòa án nhân dân tối cao tại Hà Nội',
  },
  articleCivilProcedureOverview: {
    src: '/images/legacy/article-civil-procedure-overview-adfa5ec8.webp',
    width: 1200,
    height: 896,
    alt: 'Court bench from petitioner\'s perspective',
    altVi: 'Bục xét xử nhìn từ vị trí đương sự',
  },
  articlePropertyRights: {
    src: '/images/legacy/article-property-rights-0288eb1e.webp',
    width: 1200,
    height: 896,
    alt: 'Land-use rights certificate detail',
    altVi: 'Chi tiết giấy chứng nhận quyền sử dụng đất',
  },
  articleWhenToHireLawyer: {
    src: '/images/legacy/article-when-to-hire-lawyer-3e2c2acb.webp',
    width: 1200,
    height: 896,
    alt: 'Lawyer-client meeting silhouette',
    altVi: 'Bóng dáng buổi làm việc giữa luật sư và khách hàng',
  },
  articleCivilMediation: {
    src: '/images/legacy/article-civil-mediation-a3ba3905.webp',
    width: 1200,
    height: 896,
    alt: 'Mediation handshake across table',
    altVi: 'Cái bắt tay hòa giải qua bàn làm việc',
  },
  articleStatutesOfLimitation: {
    src: '/images/gen/article-statutes-of-limitation-20261226.webp',
    width: 1200,
    height: 896,
    alt: 'Hourglass on a dark wooden desk',
    altVi: 'Đồng hồ cát trên bàn gỗ sẫm',
  },
  articleNotarization: {
    src: '/images/legacy/article-notarization-22b5e3df.webp',
    width: 1200,
    height: 896,
    alt: 'Notary wax seal on parchment',
    altVi: 'Dấu sáp công chứng trên giấy da',
  },

  // Decoratives (4)
  bgGridOverlay: {
    src: '/images/legacy/bg-grid-overlay-3226917c.webp',
    width: 1376,
    height: 768,
    alt: 'Faint navy grid overlay',
  },
  bgWatermarkSeal: {
    src: '/images/legacy/bg-watermark-seal-ec337d18.webp',
    width: 800,
    height: 800,
    alt: 'Antique gold institutional watermark seal',
  },
  ornamentFleuronRule: {
    src: '/images/legacy/ornament-fleuron-rule-0a67fb5f.webp',
    width: 1200,
    height: 655,
    alt: 'Fleuron horizontal rule ornament',
  },
  ogCardEn: {
    src: '/images/legacy/og-card-en-cb90bcd5.webp',
    width: 1200,
    height: 634,
    alt: 'law.org.vn English social card',
  },

  // (Trusted-source crests removed 2026-05-19 — replaced by inline SVG emblems
  //  in src/components/home/TrustedSourceEmblems.tsx for true transparency.)

  // Blog featured photographs (8 — editorial-photo, 16:9)
  blogReadingDecree: {
    src: '/images/gen/blog-reading-decree-20261226.webp',
    width: 1376,
    height: 768,
    alt: 'A bound legal volume, glasses and pen on a dark wood desk under a brass lamp',
    altVi: 'Sách luật, kính và bút trên bàn gỗ sẫm dưới ánh đèn đồng',
  },
  blogPdplSaas: {
    src: '/images/legacy/blog-pdpl-saas-eb4440f9.webp',
    width: 1376,
    height: 768,
    alt: 'Server-room corridor with subtle Vietnamese ornamental motifs',
    altVi: 'Hành lang phòng máy chủ với họa tiết trang trí Việt Nam',
  },
  blogCivilCodeShifts: {
    src: '/images/legacy/blog-civil-code-shifts-613d4886.webp',
    width: 1376,
    height: 768,
    alt: 'Two volumes of the Vietnamese Civil Code on a dark library shelf',
    altVi: 'Hai tập Bộ luật Dân sự Việt Nam trên kệ thư viện gỗ sẫm',
  },
  blogSeverance: {
    src: '/images/legacy/blog-severance-dd1db20c.webp',
    width: 1376,
    height: 768,
    alt: 'Empty office chair beside a desk with a folded envelope at golden hour',
    altVi: 'Ghế văn phòng trống cạnh bàn làm việc với phong bì gấp lúc chiều muộn',
  },
  blogLimitations: {
    src: '/images/legacy/blog-limitations-8ca5b2a3.webp',
    width: 1376,
    height: 768,
    alt: 'Hourglass on a stack of legal files in dramatic chiaroscuro',
    altVi: 'Đồng hồ cát trên chồng hồ sơ pháp lý',
  },
  blogNotarisation: {
    src: '/images/legacy/blog-notarisation-b92ccc24.webp',
    width: 1376,
    height: 768,
    alt: 'Brass notary stamp pressed into red wax on parchment',
    altVi: 'Con dấu công chứng bằng đồng đóng trên sáp đỏ',
  },
  blogCourtVerdict: {
    src: '/images/legacy/blog-court-verdict-d81570e2.webp',
    width: 1376,
    height: 768,
    alt: "Empty Vietnamese courtroom from petitioner's perspective",
    altVi: 'Phòng xử án Việt Nam trống nhìn từ vị trí đương sự',
  },
  blogForeignInvestment: {
    src: '/images/legacy/blog-foreign-investment-f8a99531.webp',
    width: 1376,
    height: 768,
    alt: 'Modern administrative service hall in Hanoi',
    altVi: 'Sảnh dịch vụ hành chính hiện đại tại Hà Nội',
  },

  // Replacements of 23/12/2026 (9). The July files above showed garbled
  // lettering, a leaked prompt caption, a fake official certificate, English
  // common-law props or an invented "Supreme People's Court" building. Same
  // aspect and crop; generated with Codex in one editorial still-life style,
  // with no people and no text (prompts: docs/static-asset-sources.json →
  // qa/2026-12-23-audit/law.org.vn/gen/prompts.json). The July files are kept.
  editorialClusterLegalSystem: {
    src: '/images/editorial/cluster-legal-system-b7bc9262.webp',
    width: 1376,
    height: 768,
    alt: 'Empty legislative assembly hall in warm afternoon light — legal system cluster',
    altVi: 'Hội trường nghị viện trống trong nắng chiều — cụm Hệ thống pháp luật',
  },
  editorialClusterLitigation: {
    src: '/images/editorial/cluster-litigation-8b6b6423.webp',
    width: 1376,
    height: 768,
    alt: 'Bound case files tied with string beside a brass desk lamp — litigation cluster',
    altVi: 'Hồ sơ vụ việc đóng bìa buộc dây bên đèn bàn bằng đồng — cụm Tố tụng',
  },
  editorialClusterRights: {
    src: '/images/editorial/cluster-rights-bb0432cd.webp',
    width: 1376,
    height: 768,
    alt: 'Navy leather-bound volume on a library lectern — rights cluster',
    altVi: 'Cuốn sách bìa da xanh đặt trên giá đọc trong thư viện — cụm Quyền công dân',
  },
  editorialBlogLimitations: {
    src: '/images/editorial/blog-limitations-56b19c2c.webp',
    width: 1376,
    height: 768,
    alt: 'Hourglass on a stack of case folders in a shaft of window light',
    altVi: 'Đồng hồ cát trên chồng hồ sơ vụ việc dưới vệt nắng bên cửa sổ',
  },
  editorialBlogNotarisation: {
    src: '/images/editorial/blog-notarisation-385acc4b.webp',
    width: 1376,
    height: 768,
    alt: 'Brass desk stamp, red ink pad and fountain pen on a walnut desk',
    altVi: 'Con dấu bằng đồng, hộp mực đỏ và bút máy trên bàn gỗ',
  },
  editorialArticleConstitution2013: {
    src: '/images/editorial/article-constitution-2013-d62045c6.webp',
    width: 1200,
    height: 896,
    alt: 'Heavy bound volume open on an antique desk with a burgundy ribbon',
    altVi: 'Cuốn sách đóng bìa dày mở trên bàn gỗ cổ với dải ruy băng đỏ thẫm',
  },
  editorialArticleNotarization: {
    src: '/images/editorial/article-notarization-2afd5705.webp',
    width: 1200,
    height: 896,
    alt: 'Leather document folder, fountain pen and red ink on a walnut desk',
    altVi: 'Cặp hồ sơ da, bút máy và hộp mực đỏ trên bàn gỗ',
  },
  editorialArticlePropertyRights: {
    src: '/images/editorial/article-property-rights-72d98de4.webp',
    width: 1200,
    height: 896,
    alt: 'Wooden model of a Vietnamese tube house beside an old brass key',
    altVi: 'Mô hình nhà ống bằng gỗ bên chiếc chìa khóa đồng cũ',
  },
  editorialArticleSupremePeoplesCourt: {
    src: '/images/editorial/article-supreme-peoples-court-c64c8fd9.webp',
    width: 1200,
    height: 896,
    alt: 'Stone staircase and colonnade of a colonial-era public building at dusk',
    altVi: 'Bậc thềm đá và hàng cột của một công trình công thời Pháp lúc chạng vạng',
  },
} satisfies Record<string, ImageEntry>

export type ImageKey = keyof typeof images

// Per-cluster image lookup helpers
export const CLUSTER_HERO: Record<string, ImageEntry> = {
  'legal-system': images.editorialClusterLegalSystem,
  'court-system': images.heroClusterCourtSystem,
  litigation: images.editorialClusterLitigation,
  rights: images.editorialClusterRights,
  terminology: images.heroClusterTerminology,
  faq: images.heroClusterFaq,
}

// Cluster glyphs now use inline SVG (src/components/home/ClusterGlyphs.tsx).

// Per-article featured-image lookup (only for cornerstone topics). Any other
// entry falls back to its topic's CLUSTER_HERO.
export const ARTICLE_IMAGE: Record<string, ImageEntry> = {
  'constitution-2013': images.editorialArticleConstitution2013,
  'supreme-peoples-court': images.editorialArticleSupremePeoplesCourt,
  'civil-procedure-overview': images.articleCivilProcedureOverview,
  'property-rights': images.editorialArticlePropertyRights,
  'when-to-hire-lawyer': images.articleWhenToHireLawyer,
  'civil-mediation': images.articleCivilMediation,
  'statutes-of-limitation': images.articleStatutesOfLimitation,
  notarization: images.editorialArticleNotarization,
}

// Artwork for a topic page whose entries are still under review, so the
// notice stays illustrated. Each differs from the topic's own hero.
export const CLUSTER_NOTICE_IMAGE: Record<string, ImageEntry> = {
  'legal-system': images.editorialArticleConstitution2013,
  'court-system': images.articleCivilProcedureOverview,
  litigation: images.articleStatutesOfLimitation,
  rights: images.editorialArticlePropertyRights,
  terminology: images.heroLegalSystem,
  faq: images.editorialArticleNotarization,
}

// Trusted Sources rail now uses inline SVG emblems
// (src/components/home/TrustedSourceEmblems.tsx) — no raster crest map needed.

// Blog featured-image lookup by post slug
export const BLOG_IMAGE: Record<string, ImageEntry> = {
  'reading-vietnamese-decree': images.blogReadingDecree,
  'pdpl-2026-saas-startups': images.blogPdplSaas,
  'civil-code-2015-vs-2005': images.blogCivilCodeShifts,
  'severance-when-triggered': images.blogSeverance,
  'limitations-commercial-disputes': images.editorialBlogLimitations,
  'notarisation-vs-authentication': images.editorialBlogNotarisation,
  'reading-court-verdict': images.blogCourtVerdict,
  'foreign-investment-single-window': images.blogForeignInvestment,
}

// A post without its own artwork gets its category's picture, so a new CMS
// post never shows an empty frame.
export const BLOG_CATEGORY_IMAGE: Record<string, ImageEntry> = {
  commentary: images.blogReadingDecree,
  'case-analysis': images.blogCourtVerdict,
  'practice-update': images.blogCivilCodeShifts,
  policy: images.blogForeignInvestment,
  compliance: images.blogPdplSaas,
}
