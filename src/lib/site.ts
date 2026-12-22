export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://law.org.vn'

export const CATEGORIES = [
  { slug: 'legal-system', order: 1, nameKey: 'legalSystem' },
  { slug: 'court-system', order: 2, nameKey: 'courtSystem' },
  { slug: 'litigation', order: 3, nameKey: 'litigation' },
  { slug: 'rights', order: 4, nameKey: 'rights' },
  { slug: 'terminology', order: 5, nameKey: 'terminology' },
  { slug: 'faq', order: 6, nameKey: 'faq' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']

// Short menu hints (2–4 words) shown under each cluster in the header mega-menu.
// Distinct from the longer homepage cluster descriptions; these orient, not explain.
export const CLUSTER_HINTS: Record<string, { vi: string; en: string }> = {
  'legal-system': { vi: 'Nguồn luật & văn bản', en: 'Sources of law' },
  'court-system': { vi: 'Tòa án & thẩm quyền', en: 'Courts & jurisdiction' },
  litigation: { vi: 'Thủ tục tố tụng', en: 'Procedure' },
  rights: { vi: 'Quyền & nghĩa vụ', en: 'Rights & duties' },
  terminology: { vi: 'Từ điển song ngữ', en: 'Bilingual glossary' },
  faq: { vi: 'Giải đáp nhanh', en: 'Quick answers' },
}

// Cluster introductions: luật sư Võ Thiện Hiển's own wording from the review of
// 17/5/2026 (sheet 1, items 17, 19, 20, 21, 23, 24), verbatim in both languages.
// Used on each cluster page and, where `card` is not set, on the home knowledge map.
export const CLUSTER_INTROS: Record<string, { vi: string; en: string; card?: { vi: string; en: string } }> = {
  'legal-system': {
    vi: 'Hệ thống hóa các nguồn pháp luật Việt Nam, từ Hiến pháp đến luật, bộ luật, nghị định, thông tư và nghị quyết, cùng cách các văn bản này vận hành trong hệ thống pháp luật. Nội dung chỉ có giá trị tham khảo và cần đối chiếu với nguồn chính thức.',
    en: 'An overview of Vietnamese legal sources, from the Constitution to laws, codes, decrees and circulars. For reference only; please verify against official sources in Vietnam.',
    card: {
      vi: 'Hệ thống hóa các nguồn pháp luật Việt Nam, từ Hiến pháp đến luật, bộ luật, nghị định, thông tư và nghị quyết, cùng cách các văn bản này vận hành trong hệ thống pháp luật.',
      en: 'An overview of Vietnamese legal sources, from the Constitution to laws, codes, decrees and circulars.',
    },
  },
  'court-system': {
    vi: 'Tổng quan về hệ thống tòa án Việt Nam, cơ cấu tổ chức, thẩm quyền xét xử và vai trò của các cấp tòa án trong hoạt động tư pháp.',
    en: 'An overview of Vietnam’s court system, including its organizational structure, jurisdiction and the role of different court levels in judicial proceedings.',
  },
  litigation: {
    vi: 'Tổng quan về tố tụng tại Tòa án và tố tụng trọng tài tại Việt Nam, bao gồm tố tụng dân sự, hình sự, hành chính, lao động, kinh doanh thương mại và các thủ tục xem xét lại bản án, quyết định theo quy định pháp luật.',
    en: 'An overview of court and arbitration proceedings in Vietnam, including civil, criminal, administrative, labour, business and commercial proceedings, and procedures for reviewing judgments and decisions in accordance with law.',
  },
  rights: {
    vi: 'Thông tin tham khảo về một số quyền, nghĩa vụ và thủ tục pháp lý phổ biến của công dân theo pháp luật Việt Nam.',
    en: 'Reference information on selected rights, obligations and common legal procedures for citizens under Vietnamese law.',
  },
  terminology: {
    vi: 'Các thuật ngữ pháp lý chuyên ngành và từ vựng cốt lõi giúp người đọc tiếp cận văn bản pháp luật một cách chính xác hơn.',
    en: 'Specialized legal terminology and core vocabulary for a more accurate understanding of legal documents.',
  },
  faq: {
    vi: 'Các câu hỏi pháp lý thường gặp, được trình bày ngắn gọn, trực tiếp và không thay thế cho ý kiến tư vấn pháp lý trong từng trường hợp cụ thể.',
    en: 'Frequently asked legal questions, answered briefly and directly, without replacing legal advice for any specific case.',
  },
}

// =========================================================================
// Jurion & Partners: official contact details, from Mr Hiển's standard of
// 24/11/2026 (docs/jurion-brand-standard.md, tables 1 and 2), per language.
//  - Head office and branch are shown as equals, each with its own Tel and
//    its own Hotline. A Hotline is never used as the general call number.
//  - The Tổng đài tư vấn pháp luật / Legal Consultation Center (0903 419 479)
//    is the shared line, shown once.
//  - Company name keeps the bar-association affiliation wording.
// =========================================================================

export interface ContactPhone {
  label: string
  tel: string
}

export interface ContactBranch {
  /** Location label: Trụ sở chính / Head Office, Chi nhánh / Branch Office. */
  label: string
  name: string
  addressLine: string
  /** The location's Tel numbers. */
  phones: ReadonlyArray<ContactPhone>
  /** The location's own Hotline (urgent matters). */
  hotline: ContactPhone
}

export interface ContactDetails {
  companyName: string
  shortName: string
  labels: { tel: string; hotline: string; consultation: string; email: string }
  headOffice: ContactBranch
  branch: ContactBranch
  /** Tổng đài tư vấn pháp luật / Legal Consultation Center. */
  consultation: ContactPhone
  email: string
}

export const CONTACT_VN: ContactDetails = {
  companyName:
    'Công ty Luật Jurion & Partners, thuộc Đoàn Luật sư Thành phố Hồ Chí Minh, trực thuộc Liên đoàn Luật sư Việt Nam',
  shortName: 'Công ty Luật Jurion & Partners',
  labels: {
    tel: 'Điện thoại',
    hotline: 'Hotline',
    consultation: 'Tổng đài tư vấn pháp luật',
    email: 'Email',
  },
  headOffice: {
    label: 'Trụ sở chính',
    name: 'Công ty Luật Jurion & Partners',
    addressLine: '108 Trần Đình Xu, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam',
    phones: [
      { label: '(028) 66 701 709', tel: '+842866701709' },
      { label: '0908 043 086', tel: '+84908043086' },
    ],
    hotline: { label: '0979 053 086', tel: '+84979053086' },
  },
  branch: {
    label: 'Chi nhánh',
    name: 'Chi nhánh Công ty Luật Jurion & Partners',
    addressLine:
      'Tầng 9, Tòa nhà K&M, số 33 Ung Văn Khiêm, Phường Thạnh Mỹ Tây, Thành phố Hồ Chí Minh, Việt Nam',
    phones: [
      { label: '(028) 35 059 349', tel: '+842835059349' },
      { label: '0908 097 068', tel: '+84908097068' },
    ],
    hotline: { label: '0903 600 347', tel: '+84903600347' },
  },
  consultation: { label: '0903 419 479', tel: '+84903419479' },
  email: 'contact@jurion.com.vn',
}

export const CONTACT_EN: ContactDetails = {
  companyName:
    'Jurion & Partners, a law practice organization belonging to the Ho Chi Minh City Bar Association, under the Vietnam Bar Federation',
  shortName: 'Jurion & Partners',
  labels: {
    tel: 'Tel',
    hotline: 'Hotline',
    consultation: 'Legal Consultation Center',
    email: 'Email',
  },
  headOffice: {
    label: 'Head Office',
    name: 'Jurion & Partners',
    addressLine: '108 Tran Dinh Xu, Cau Ong Lanh Ward, Ho Chi Minh City, Vietnam',
    phones: [
      { label: '(+8428) 66 701 709', tel: '+842866701709' },
      { label: '(+84) 908 043 086', tel: '+84908043086' },
    ],
    hotline: { label: '(+84) 979 053 086', tel: '+84979053086' },
  },
  branch: {
    label: 'Branch Office',
    name: 'Jurion & Partners Branch',
    addressLine:
      '9th/F, Tower K&M Building, 33 Ung Van Khiem St., Thanh My Tay Ward, Ho Chi Minh City, Vietnam',
    phones: [
      { label: '(+8428) 35 059 349', tel: '+842835059349' },
      { label: '(+84) 908 097 068', tel: '+84908097068' },
    ],
    hotline: { label: '(+84) 903 600 347', tel: '+84903600347' },
  },
  consultation: { label: '(+84) 903 419 479', tel: '+84903419479' },
  email: 'contact@jurionpartners.com',
}

// Editorial team (Mr Hiển's standard, section 7). The blog `author` field is
// not localized in the CMS, so the byline is mapped per language at render
// time: the team's name in either language, and the legacy team byline still
// stored in older records, show as the team name of the page's language.
export const EDITORIAL_TEAM = {
  vi: 'Ban biên tập Jurion & Partners',
  en: 'Jurion & Partners Editorial Team',
  email: 'editorial@jurionpartners.com',
} as const

const EDITORIAL_TEAM_BYLINES = new Set(
  [EDITORIAL_TEAM.vi, EDITORIAL_TEAM.en, 'Jurion & Partners Editorial', 'Apolo Editorial Team', 'Apolo Editorial'].map(
    (s) => s.toLowerCase(),
  ),
)

export function displayAuthor(author: string | null | undefined, locale: string): string | null | undefined {
  const name = author?.trim()
  if (!name) return author
  return EDITORIAL_TEAM_BYLINES.has(name.toLowerCase()) ? EDITORIAL_TEAM[locale === 'en' ? 'en' : 'vi'] : name
}

// Parent brand link rule (Mr Hien 2026-05-11, carried over to the new name):
//   VN locale → jurion.com.vn  (NEVER jurionpartners.com)
//   EN locale → jurionpartners.com  (NEVER jurion.com.vn)
// Internal ecosystem cross-links (law.pro.vn, etc.) remain on both locales.
export interface EcosystemLink {
  href: string
  label: string
  description: string
}

const ECOSYSTEM_INTERNAL: EcosystemLink[] = [
  { href: 'https://law.pro.vn', label: 'law.pro.vn', description: 'Legal commentary & analysis' },
]

const ECOSYSTEM_PARENT_VN: EcosystemLink = {
  href: 'https://jurion.com.vn',
  label: 'jurion.com.vn',
  description: 'Jurion & Partners (VN)',
}

const ECOSYSTEM_PARENT_EN: EcosystemLink = {
  href: 'https://jurionpartners.com',
  label: 'jurionpartners.com',
  description: 'Jurion & Partners (EN)',
}

export function getEcosystemLinks(locale: 'vi' | 'en' | string): EcosystemLink[] {
  const parent = locale === 'en' ? ECOSYSTEM_PARENT_EN : ECOSYSTEM_PARENT_VN
  return [...ECOSYSTEM_INTERNAL, parent]
}
