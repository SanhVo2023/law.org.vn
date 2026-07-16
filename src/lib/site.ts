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

// =========================================================================
// Apolo Lawyers — Official contact (post-2025 administrative-merger SSOT)
// Source of truth: workspace-root `address.txt` (refined 17/5/2026) — VERBATIM,
// kept in sync with shared-assets/site-constants/apolo.ts. QA 2026-07-15
// (QA-LORG-013/022/060) fixes:
//  - Head office carries exactly TWO phones: (028) 66.701.709 + 0903.419.479.
//    The East Saigon branch line (028) 35.059.349 is no longer mixed into the
//    head-office phone row — it renders in its own labeled branch block below.
//  - Company name is the verbatim COMPANY_NAME_VN (no "Là Tổ chức Hành nghề…"
//    paraphrase).
//  - Full "Thành phố Hồ Chí Minh" form (no "TP." abbreviation).
// =========================================================================

export interface ContactBranch {
  name: string
  addressLine: string
  phones: ReadonlyArray<{ label: string; tel: string }>
}

export const CONTACT_VN = {
  companyName:
    'Công ty Luật Apolo Lawyers, thuộc Đoàn Luật sư Thành phố Hồ Chí Minh, trực thuộc Liên đoàn Luật sư Việt Nam',
  shortName: 'Công ty Luật Apolo Lawyers',
  addressLine: '108 Trần Đình Xu, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh',
  phones: [
    { label: '(028) 66.701.709', tel: '+842866701709' },
    { label: '0903.419.479', tel: '+84903419479' },
  ],
  branch: {
    name: 'Chi nhánh Đông Sài Gòn - Công ty Luật Apolo Lawyers',
    addressLine: 'Tầng 9, Tòa nhà K&M, 33 Ung Văn Khiêm, Phường Thạnh Mỹ Tây, Thành phố Hồ Chí Minh',
    phones: [{ label: '(028) 35.059.349', tel: '+842835059349' }],
  } satisfies ContactBranch,
  email: 'contact@apolo.com.vn',
} as const

export const CONTACT_EN = {
  companyName:
    'APOLO LAWYERS - Solicitors & Litigators, a law practice organization belonging to the Ho Chi Minh City Bar Association, under the Vietnam Bar Federation',
  shortName: 'APOLO LAWYERS - Solicitors & Litigators',
  addressLine: '108 Tran Dinh Xu Street, Cau Ong Lanh Ward, Ho Chi Minh City, Vietnam',
  phones: [
    { label: '(+8428) 66.701.709', tel: '+842866701709' },
    { label: '(+84) 903.419.479', tel: '+84903419479' },
  ],
  branch: {
    name: 'EAST SAI GON BRANCH - APOLO LAWYERS LAWFIRM',
    addressLine:
      '9th/F, Tower K&M Building, 33 Ung Van Khiem Street, Thanh My Tay Ward, Ho Chi Minh City, Vietnam',
    phones: [{ label: '(+8428) 35.059.349', tel: '+842835059349' }],
  } satisfies ContactBranch,
  email: 'contact@apolo.com.vn',
} as const

// Parent brand link rule (Mr Hien 2026-05-11):
//   VN locale → apolo.com.vn  (NEVER apololawyers.com)
//   EN locale → apololawyers.com  (NEVER apolo.com.vn)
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
  href: 'https://www.apolo.com.vn',
  label: 'apolo.com.vn',
  description: 'Apolo Lawyers (VN)',
}

const ECOSYSTEM_PARENT_EN: EcosystemLink = {
  href: 'https://www.apololawyers.com',
  label: 'apololawyers.com',
  description: 'Apolo Lawyers (EN)',
}

export function getEcosystemLinks(locale: 'vi' | 'en' | string): EcosystemLink[] {
  const parent = locale === 'en' ? ECOSYSTEM_PARENT_EN : ECOSYSTEM_PARENT_VN
  return [...ECOSYSTEM_INTERNAL, parent]
}
