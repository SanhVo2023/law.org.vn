import type { ReactNode } from 'react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/metadata'
import { CONTACT_VN, CONTACT_EN } from '@/lib/site'
import { Link } from '@/i18n/navigation'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import { Ornament } from '@/components/ui/Ornament'

type Params = Promise<{ locale: string }>

export const revalidate = 3600

// The site's Google Tag Manager container (see the locale layout).
const GTM_CONTAINER = 'GTM-MNQVVHVT'

const COPY = {
  vi: {
    title: 'Chính sách bảo mật',
    kicker: 'Chính sách',
    lead: 'Chính sách này giải thích những thông tin website law.org.vn xử lý khi bạn truy cập hoặc gửi yêu cầu tư vấn, mục đích xử lý và quyền của bạn đối với dữ liệu cá nhân.',
    updated: 'Cập nhật lần cuối: 30/11/2026',
  },
  en: {
    title: 'Privacy Policy',
    kicker: 'Policy',
    lead: 'This policy explains what information the law.org.vn website processes when you visit it or send a consultation request, for what purpose, and your rights over your personal data.',
    updated: 'Last updated: 30 November 2026',
  },
} as const

type Section = { heading: string; paragraphs: ReactNode[] }

function sections(lng: 'vi' | 'en'): Section[] {
  const contact = lng === 'vi' ? CONTACT_VN : CONTACT_EN
  const email = (
    <a href={`mailto:${contact.email}`}>{contact.email}</a>
  )
  const contactPage = <Link href="/contact">{lng === 'vi' ? 'trang Liên hệ' : 'Contact page'}</Link>

  if (lng === 'vi') {
    return [
      {
        heading: 'Đơn vị chịu trách nhiệm',
        paragraphs: [
          <>
            Website law.org.vn do Công ty Luật Jurion & Partners quản lý và chịu trách nhiệm về việc xử lý thông tin
            nêu trong chính sách này. Trụ sở chính: {contact.headOffice.addressLine}. Email: {email}.
          </>,
        ],
      },
      {
        heading: 'Thông tin website thu thập và mục đích sử dụng',
        paragraphs: [
          'Khi bạn chỉ đọc và tra cứu nội dung, website không yêu cầu bạn cung cấp thông tin cá nhân và không có chức năng tạo tài khoản cho người đọc.',
          <>
            Khi bạn gửi yêu cầu tư vấn qua biểu mẫu tại {contactPage}, website thu thập các thông tin bạn nhập: họ và
            tên, email, số điện thoại (không bắt buộc), loại vấn đề pháp lý và nội dung yêu cầu, cùng ngôn ngữ của trang
            bạn đang dùng. Cùng với yêu cầu, website ghi nhận thời điểm gửi và một số thông tin kỹ thuật do trình duyệt
            gửi kèm: địa chỉ trang mà từ đó bạn gửi biểu mẫu, ngôn ngữ cài đặt của trình duyệt và chuỗi nhận dạng trình
            duyệt (user agent). Các thông tin này được sử dụng để xem xét yêu cầu, liên hệ lại với bạn khi phù hợp và
            kiểm tra các yêu cầu gửi trùng lặp.
          </>,
          'Để hạn chế việc gửi biểu mẫu lặp lại nhiều lần, website sử dụng giá trị băm một chiều (hash) của địa chỉ IP và địa chỉ email; địa chỉ IP không được lưu cùng yêu cầu của bạn.',
          'Khi biểu mẫu đang hoạt động, trang Liên hệ sử dụng dịch vụ Cloudflare Turnstile, được tải từ máy chủ challenges.cloudflare.com, để xác minh rằng yêu cầu được gửi bởi người dùng và không phải bởi chương trình tự động. Cloudflare xử lý một số tín hiệu kỹ thuật từ trình duyệt của bạn cho mục đích xác minh này.',
          'Yêu cầu của bạn được lưu trong hệ thống quản trị nội dung (CMS) của website, trên cơ sở dữ liệu riêng của website tại hạ tầng Cloudflare. Nhân sự phụ trách nhận thông báo có yêu cầu mới qua email được gửi bằng dịch vụ Gmail của Google; email thông báo chỉ gồm số tham chiếu và đường dẫn đăng nhập, không chứa thông tin của bạn. Chỉ người được phân quyền mới xem được nội dung yêu cầu, sau khi đăng nhập khu vực quản trị của website.',
          'Khi bạn chủ động gửi email cho chúng tôi, nội dung email và địa chỉ email của bạn được sử dụng để trả lời yêu cầu đó.',
        ],
      },
      {
        heading: 'Lưu trữ và vận hành website',
        paragraphs: [
          'Website được lưu trữ và vận hành trên nền tảng Cloudflare (Cloudflare Workers). Để phục vụ và bảo vệ website, Cloudflare xử lý địa chỉ IP và dữ liệu kỹ thuật của mỗi yêu cầu truy cập. Google và Cloudflare có thể xử lý các dữ liệu kỹ thuật nêu trong chính sách này tại máy chủ đặt ngoài lãnh thổ Việt Nam.',
          'Phông chữ và hình ảnh được lưu trữ trên chính website. Ngoài Google Tag Manager được nêu dưới đây và dịch vụ xác minh Cloudflare Turnstile trên trang Liên hệ, các trang công khai không kết nối đến máy chủ của bên thứ ba nào khác.',
        ],
      },
      {
        heading: 'Google Tag Manager và cookie',
        paragraphs: [
          'Website sử dụng Google Tag Manager (GTM), dịch vụ của Google LLC, để quản lý tập trung các công cụ đo lường và phân tích hiệu quả website. Khi trang được tải, trình duyệt của bạn kết nối với máy chủ của Google tại www.googletagmanager.com để tải mã GTM; khi đó Google có thể nhận các thông tin kỹ thuật như địa chỉ IP, loại trình duyệt và địa chỉ trang đang xem. Bản thân GTM không đặt cookie.',
          `Tại ngày cập nhật chính sách này, vùng chứa GTM của website (${GTM_CONTAINER}) chưa kích hoạt công cụ đo lường hoặc quảng cáo nào. Vì vậy, website chưa ghi nhận số liệu truy cập và không đặt cookie phân tích hay cookie quảng cáo. Khi Công ty Luật Jurion & Partners bổ sung công cụ đo lường thông qua GTM, chẳng hạn Google Analytics, chính sách này sẽ được cập nhật để nêu rõ tên công cụ, cookie được sử dụng, mục đích và thời hạn lưu trữ.`,
          'Nội dung trao đổi tư vấn pháp luật, hồ sơ khách hàng và thông tin bảo mật của khách hàng không được đưa vào GTM hoặc bất kỳ hệ thống đo lường nào.',
        ],
      },
      {
        heading: 'Cookie và dữ liệu lưu trên thiết bị',
        paragraphs: [
          'Website sử dụng một cookie cần thiết tên NEXT_LOCALE để ghi nhớ ngôn ngữ bạn chọn (tiếng Việt hoặc tiếng Anh). Cookie này hết hạn khi bạn đóng trình duyệt và không được dùng để theo dõi.',
          'Website lưu lựa chọn giao diện sáng hoặc tối của bạn trong bộ nhớ cục bộ của trình duyệt (localStorage, mục theme). Thông tin này chỉ nằm trên thiết bị của bạn, không được gửi về máy chủ và không được dùng để theo dõi.',
          'Cookie đăng nhập chỉ được dùng cho nhân sự quản trị nội dung tại khu vực /admin; người truy cập website không nhận cookie này.',
          'Bạn có thể chặn hoặc xóa cookie và dữ liệu lưu trữ cục bộ trong phần cài đặt của trình duyệt; website vẫn hoạt động bình thường.',
        ],
      },
      {
        heading: 'Thời gian lưu trữ',
        paragraphs: [
          'Thông tin gửi qua biểu mẫu liên hệ và email bạn gửi cho chúng tôi được lưu giữ trong thời gian cần thiết để xem xét, phản hồi yêu cầu của bạn và để thực hiện các nghĩa vụ theo quy định của pháp luật.',
        ],
      },
      {
        heading: 'Quyền của bạn',
        paragraphs: [
          'Theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân, bạn có các quyền, bao gồm: quyền được biết về việc xử lý dữ liệu cá nhân của mình, quyền truy cập, chỉnh sửa và xóa dữ liệu, quyền rút lại sự đồng ý và quyền phản đối việc xử lý dữ liệu; yêu cầu được xử lý theo quy định của pháp luật và nghĩa vụ nghề nghiệp của luật sư.',
        ],
      },
      {
        heading: 'Liên hệ về dữ liệu cá nhân',
        paragraphs: [
          <>Để gửi yêu cầu liên quan đến dữ liệu cá nhân hoặc chính sách này, vui lòng gửi email đến {email}.</>,
        ],
      },
    ]
  }

  return [
    {
      heading: 'Who is responsible',
      paragraphs: [
        <>
          The law.org.vn website is operated by Jurion & Partners, which is responsible for the processing of
          information described in this policy. Head Office: {contact.headOffice.addressLine}. Email: {email}.
        </>,
      ],
    },
    {
      heading: 'What data the website collects and why',
      paragraphs: [
        'When you only read and search the content, you are not asked for personal information, and there is no reader account to create.',
        <>
          When you send a consultation request through the form on the {contactPage}, the website collects what you
          enter: your full name, email address, phone number (optional), type of legal issue and message, together with
          the language of the page you are using. With the request, the website records the time it was sent and some
          technical information sent by your browser: the address of the page from which you sent the form, your
          browser&apos;s language setting and its identification string (user agent). This information is used to review
          your request, to contact you where appropriate and to detect duplicate submissions.
        </>,
        'To limit repeated submissions, the website uses a one-way hashed form of your IP address and email address; your IP address is not stored with your request.',
        'While the form is in operation, the Contact page uses Cloudflare Turnstile, loaded from challenges.cloudflare.com, to check that a request is sent by a person and not by an automated program. Cloudflare processes some technical signals from your browser for this check.',
        "Your request is stored in the website's content management system (CMS), in the website's own database on Cloudflare's infrastructure. The staff responsible are told of a new request by an email sent through Google's Gmail service; that email holds only a reference number and a sign-in link, and no details about you. Only people who have been granted access can read requests, after signing in to the website's administration area.",
        'If you choose to email us, your message and email address are used to respond to that request.',
      ],
    },
    {
      heading: 'Hosting and operation',
      paragraphs: [
        'The website is hosted and run on Cloudflare (Cloudflare Workers). To serve and protect the website, Cloudflare processes the IP address and technical data of each request. Google and Cloudflare may process the technical data described in this policy on servers located outside Vietnam.',
        'Fonts and images are hosted on the website itself. Apart from Google Tag Manager, described below, and the Cloudflare Turnstile check on the Contact page, the public pages do not connect to any other third-party server.',
      ],
    },
    {
      heading: 'Google Tag Manager and cookies',
      paragraphs: [
        "This website uses Google Tag Manager (GTM), a service of Google LLC, to manage measurement and analytics tools in one place. When a page loads, your browser connects to Google's servers at www.googletagmanager.com to load the GTM code; Google may receive technical information such as your IP address, browser type and the address of the page you are viewing. GTM itself does not set cookies.",
        `As of the date of this policy, the website's GTM container (${GTM_CONTAINER}) does not activate any measurement or advertising tool. The website therefore records no visitor statistics and sets no analytics or advertising cookies. When Jurion & Partners adds a measurement tool through GTM, such as Google Analytics, this policy will be updated to name the tool, the cookies it uses, their purpose and how long they are kept.`,
        'The content of legal consultations, client files and confidential client information is never passed to GTM or to any measurement system.',
      ],
    },
    {
      heading: 'Cookies and data stored on your device',
      paragraphs: [
        'The website uses one necessary cookie, NEXT_LOCALE, to remember the language you chose (Vietnamese or English). It expires when you close your browser and is not used for tracking.',
        "The website keeps your light or dark display choice in your browser's local storage (localStorage, entry \"theme\"). It stays on your device, is not sent to the server and is not used for tracking.",
        'Sign-in cookies are used only by staff who manage content in the /admin area; visitors to the website never receive them.',
        'You can block or delete cookies and local storage in your browser settings; the website keeps working.',
      ],
    },
    {
      heading: 'How long information is kept',
      paragraphs: [
        'Information sent through the contact form, and emails you send us, are kept for as long as needed to review and respond to your request and to meet legal obligations.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        "Under Vietnamese law on personal data protection, you have rights including the right to be informed about the processing of your personal data, to access, correct and delete it, to withdraw your consent and to object to its processing; requests are handled in accordance with the law and a lawyer's professional obligations.",
      ],
    },
    {
      heading: 'Contact for privacy requests',
      paragraphs: [
        <>To make a request about your personal data or about this policy, please email {email}.</>,
      ],
    },
  ]
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale } = await params
  const lng = locale === 'en' ? 'en' : 'vi'
  return buildPageMetadata({
    title: COPY[lng].title,
    description: COPY[lng].lead,
    path: '/privacy-policy',
    locale,
  })
}

export default async function PrivacyPolicyPage({ params }: { params: Params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()
  const lng: 'vi' | 'en' = locale === 'en' ? 'en' : 'vi'
  const copy = COPY[lng]

  const crumbs = [{ label: t('nav.home'), href: '/' }, { label: copy.title }]

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          crumbs.map((c) => ({
            name: c.label,
            path:
              locale === 'vi'
                ? c.href || '/privacy-policy'
                : c.href
                  ? `/en${c.href}`
                  : '/en/privacy-policy',
          })),
        )}
      />

      {/* Page shell of the July site (as the About page): breadcrumbs, eyebrow,
          title and lead; the policy text is the November (30/11/2026) wording. */}
      <Section spacing="tight" width="wide" className="border-b border-[var(--rule)]">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl">
          <Eyebrow>{copy.kicker}</Eyebrow>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] text-[var(--fg)] md:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--fg-muted)]">{copy.lead}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--fg-subtle)]">{copy.updated}</p>
        </div>
      </Section>

      <Section width="wide">
        <div className="max-w-[var(--measure)] space-y-10">
          {sections(lng).map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading text-2xl font-bold leading-snug text-[var(--fg)]">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-4 text-base leading-relaxed text-[var(--fg-muted)] [&_a]:text-[var(--link)] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[var(--color-gold-500)]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Section>

      <div className="py-12">
        <Ornament />
      </div>
    </>
  )
}
