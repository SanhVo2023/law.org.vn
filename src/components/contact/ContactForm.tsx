'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from '@/i18n/navigation'
import { ContactVerification } from '@/components/ContactVerification'

// Server HTML stays disabled until React attaches the submit handler.
const subscribeToHydration = () => () => {}
const clientReady = () => true
const serverReady = () => false

type Lang = 'vi' | 'en'
type ValidationField = 'name' | 'email' | 'matterType' | 'message'
const FIELDS: ValidationField[] = ['name', 'email', 'matterType', 'message']

// The server's matter set (src/lib/contact.ts), in vothienhien.com's order.
const MATTERS = ['civil', 'land', 'family', 'corporate', 'criminal', 'labor', 'other'] as const

const COPY = {
  vi: {
    legend: 'Yêu cầu tư vấn',
    required: 'Các mục có dấu * là bắt buộc.',
    name: 'Họ và tên',
    email: 'Email',
    phone: 'Số điện thoại',
    optional: 'không bắt buộc',
    matterType: 'Loại vấn đề pháp lý',
    choose: 'Chọn loại vấn đề',
    matters: {
      civil: 'Dân sự',
      land: 'Đất đai',
      family: 'Hôn nhân và gia đình',
      corporate: 'Doanh nghiệp',
      criminal: 'Hình sự',
      labor: 'Lao động',
      other: 'Khác',
    },
    message: 'Nội dung yêu cầu',
    messageHint: 'Mô tả ngắn gọn sự việc, người liên quan và thời hạn cần lưu ý.',
    trap: 'Để trống ô này',
    submit: 'Gửi yêu cầu tư vấn',
    submitting: 'Đang gửi yêu cầu...',
    consentBefore: 'Khi gửi biểu mẫu, bạn đồng ý để Jurion & Partners xử lý các thông tin trên theo ',
    consentLink: 'Chính sách bảo mật',
    consentAfter: '.',
    invalid: {
      name: 'Vui lòng nhập họ và tên.',
      email: 'Vui lòng nhập địa chỉ email hợp lệ.',
      matterType: 'Vui lòng chọn loại vấn đề pháp lý.',
      message: 'Vui lòng mô tả ngắn gọn vấn đề của bạn.',
    },
    // The API's messages (src/app/api/contact/route.ts), in Vietnamese.
    errors: {
      invalid_input: 'Vui lòng kiểm tra lại họ tên, email và nội dung trước khi gửi.',
      verification_failed: 'Bước xác minh chưa hoàn tất. Vui lòng xác minh lại rồi gửi.',
      verification_unavailable: 'Hệ thống xác minh tạm thời gián đoạn. Nội dung của bạn vẫn được giữ lại.',
      rate_limited: 'Vui lòng chờ một phút rồi xác minh và gửi lại.',
      request_conflict: 'Yêu cầu trước đã được lưu với nội dung khác. Vui lòng liên hệ trực tiếp để cập nhật.',
      body_too_large: 'Nội dung quá dài. Vui lòng gửi bản tóm tắt ngắn hơn.',
    } as Record<string, string>,
    fallbackError: 'Chưa xác nhận được yêu cầu. Nội dung của bạn vẫn được giữ lại; vui lòng thử lại hoặc liên hệ qua email.',
    savedTitle: 'Yêu cầu đã được lưu',
    reference: 'Mã tiếp nhận',
    savedNote: 'Bộ phận tiếp nhận sẽ xem xét yêu cầu. Lịch hẹn chưa được xác nhận ở bước này.',
  },
  en: {
    legend: 'Your enquiry',
    required: 'Fields marked * are required.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone number',
    optional: 'optional',
    matterType: 'Type of legal issue',
    choose: 'Choose a type',
    matters: {
      civil: 'Civil',
      land: 'Land & real estate',
      family: 'Marriage & family',
      corporate: 'Corporate',
      criminal: 'Criminal',
      labor: 'Labour',
      other: 'Other',
    },
    message: 'Your request',
    messageHint: 'Briefly describe what happened, who is involved and any deadline.',
    trap: 'Leave this field empty',
    submit: 'Send consultation request',
    submitting: 'Sending request...',
    consentBefore: 'By sending this form, you agree that Jurion & Partners processes the details above as set out in our ',
    consentLink: 'Privacy Policy',
    consentAfter: '.',
    invalid: {
      name: 'Please enter your full name.',
      email: 'Please enter a valid email address.',
      matterType: 'Please select a type of legal issue.',
      message: 'Please briefly describe your matter.',
    },
    // The API's own wording (src/app/api/contact/route.ts).
    errors: {
      invalid_input: 'Check your name, email and message before trying again.',
      verification_failed: 'Complete a fresh verification before sending again.',
      verification_unavailable: 'Verification is temporarily unavailable. Your details are still here.',
      rate_limited: 'Please wait one minute before trying again.',
      request_conflict: 'The earlier enquiry was saved with different details. Contact us directly to update it.',
      body_too_large: 'Please send a shorter summary.',
    } as Record<string, string>,
    fallbackError: 'Your enquiry could not be confirmed. Your details are still here; try again or contact us by email.',
    savedTitle: 'Your request has been saved',
    reference: 'Reference',
    savedNote: 'The team will review your enquiry. An appointment has not yet been confirmed.',
  },
} as const

const empty = { name: '', email: '', phone: '', matterType: '', message: '' }

/*
 * July look (Tailwind with the site's own tokens); November logic.
 * The enquiry slip. Validation, verification (Turnstile through
 * ContactVerification), the POST to /api/contact and its receipt follow
 * vothienhien.com; the honeypot and elapsed time follow lawyer.id.vn.
 * - invalid: checked on submit, the reason under the field, the first
 *   invalid field takes focus; editing the field clears it;
 * - sending: fields rest at half strength, the button keeps its words;
 * - error: an alert above the fields, everything typed is kept, and a fresh
 *   verification is requested;
 * - saved: the slip is replaced by the receipt and its reference.
 */
export function ContactForm({
  locale,
  email,
  intake,
}: {
  locale: Lang
  email: string
  intake: { enabled: boolean; turnstileSiteKey?: string | null }
}) {
  const copy = COPY[locale]
  const ready = useSyncExternalStore(subscribeToHydration, clientReady, serverReady)
  const [form, setForm] = useState(empty)
  const [receipt, setReceipt] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ValidationField, string>>>({})
  const [verified, setVerified] = useState(false)
  const [verificationAttempt, setVerificationAttempt] = useState(0)
  const pending = useRef(false)
  const renderedAt = useRef(0)
  const notice = useRef<HTMLDivElement>(null)

  useEffect(() => {
    renderedAt.current = Date.now()
  }, [])
  useEffect(() => {
    if (error || receipt) {
      notice.current?.focus({ preventScroll: true })
      notice.current?.scrollIntoView({ behavior: 'instant', block: 'center' })
    }
  }, [error, receipt])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.currentTarget
    setForm((previous) => ({ ...previous, [name]: value }))
    setFieldErrors((previous) => {
      if (!previous[name as ValidationField]) return previous
      const next = { ...previous }
      delete next[name as ValidationField]
      return next
    })
    if (error) setError('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ready || !verified || pending.current) return
    const fields = new FormData(event.currentTarget)
    setError('')

    const invalid: Partial<Record<ValidationField, string>> = {}
    if (!form.name.trim()) invalid.name = copy.invalid.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) invalid.email = copy.invalid.email
    if (!form.matterType) invalid.matterType = copy.invalid.matterType
    if (!form.message.trim()) invalid.message = copy.invalid.message
    setFieldErrors(invalid)
    const first = FIELDS.find((field) => invalid[field])
    if (first) {
      const element = event.currentTarget
      requestAnimationFrame(() => {
        const field = element.elements.namedItem(first)
        if (field instanceof HTMLElement) {
          field.focus({ preventScroll: true })
          field.closest('[data-contact-field]')?.scrollIntoView({ behavior: 'instant', block: 'center' })
        }
      })
      return
    }

    pending.current = true
    setSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          matterType: form.matterType,
          message: form.message.trim(),
          language: locale,
          requestId: fields.get('requestId'),
          token: fields.get('token'),
          company: fields.get('company'),
          elapsedMs: Date.now() - renderedAt.current,
        }),
      })
      const data: unknown = await response.json().catch(() => null)
      const result = data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null
      if (!response.ok || result?.success !== true || typeof result.id !== 'number'
        || !Number.isInteger(result.id) || result.id <= 0) {
        throw new Error(typeof result?.code === 'string' ? result.code : 'unconfirmed')
      }
      setReceipt(result.id)
      setForm(empty)
    } catch (reason) {
      setVerified(false)
      setVerificationAttempt((value) => value + 1)
      const code = reason instanceof Error ? reason.message : ''
      setError(copy.errors[code] || copy.fallbackError)
    } finally {
      pending.current = false
      setSubmitting(false)
    }
  }

  if (receipt) {
    return (
      <div ref={notice} tabIndex={-1} role="status" className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-8 text-center shadow-[var(--shadow-sm)] focus:outline-none">
        <span className="mx-auto block h-12 w-12 text-[var(--color-gold-500)]" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="22.5" pathLength={1} />
            <path d="M15.5 24.5l6 6 11-12.5" pathLength={1} />
          </svg>
        </span>
        <h3 className="mt-5 font-heading text-2xl font-bold text-[var(--fg)]">{copy.savedTitle}</h3>
        <p className="mt-3 flex items-baseline justify-center gap-3">
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">{copy.reference}</span>
          <span className="font-mono text-xl text-[var(--fg)]">{receipt}</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{copy.savedNote}</p>
      </div>
    )
  }

  const field = (name: ValidationField) => ({
    id: `ct-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': fieldErrors[name] ? true : undefined,
    'aria-describedby': fieldErrors[name] ? `ct-${name}-error` : undefined,
  })
  const fieldError = (name: ValidationField) =>
    fieldErrors[name] ? (
      <p id={`ct-${name}-error`} className="mt-1.5 text-sm text-[var(--color-flag-red)]">
        {fieldErrors[name]}
      </p>
    ) : null

  return (
    <>
      <noscript>
        <style>{'#ct-form { display: none; }'}</style>
        <p className="text-sm text-[var(--fg-muted)]">
          {locale === 'vi' ? 'Để gửi yêu cầu khi chưa bật JavaScript, vui lòng gửi email đến ' : 'To send your enquiry without JavaScript, please email '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </noscript>
      <form
        id="ct-form"
        method="post"
        action="/api/contact"
        noValidate
        onSubmit={handleSubmit}
        aria-busy={submitting}
        className="grid gap-6"
      >
        {error && (
          <div ref={notice} tabIndex={-1} role="alert" className="rounded-md border border-[var(--color-flag-red)]/40 bg-[var(--color-flag-red)]/5 p-4 text-sm text-[var(--fg)] focus:outline-none [&_a]:underline">
            <p>{error}</p>
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
        )}

        <fieldset disabled={!ready || submitting} className="grid min-w-0 gap-6 disabled:opacity-60">
          <legend className="sr-only">{copy.legend}</legend>
          <p className="text-xs text-[var(--fg-muted)]">{copy.required}</p>

          {/* Honeypot: invisible to people, filled only by form robots. */}
          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="ct-company">{copy.trap}</label>
            <input id="ct-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div data-contact-field className="grid content-start gap-2" data-invalid={fieldErrors.name ? 'true' : undefined}>
              <label htmlFor="ct-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {copy.name} <span aria-hidden="true" className="text-[var(--color-gold-500)]">*</span>
              </label>
              <input {...field('name')} type="text" autoComplete="name" maxLength={200} required className="block w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--fg)] transition focus:border-[var(--color-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30 aria-[invalid=true]:border-[var(--color-flag-red)]" />
              {fieldError('name')}
            </div>

            <div data-contact-field className="grid content-start gap-2" data-invalid={fieldErrors.email ? 'true' : undefined}>
              <label htmlFor="ct-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {copy.email} <span aria-hidden="true" className="text-[var(--color-gold-500)]">*</span>
              </label>
              <input {...field('email')} type="email" autoComplete="email" inputMode="email" maxLength={200} required className="block w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--fg)] transition focus:border-[var(--color-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30 aria-[invalid=true]:border-[var(--color-flag-red)]" />
              {fieldError('email')}
            </div>

            <div className="grid content-start gap-2">
              <label htmlFor="ct-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {copy.phone} <span className="normal-case tracking-normal font-normal">({copy.optional})</span>
              </label>
              <input
                id="ct-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                value={form.phone}
                onChange={handleChange}
                className="block w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--fg)] transition focus:border-[var(--color-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30 aria-[invalid=true]:border-[var(--color-flag-red)]"
              />
            </div>

            <div data-contact-field className="grid content-start gap-2" data-invalid={fieldErrors.matterType ? 'true' : undefined}>
              <label htmlFor="ct-matterType" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {copy.matterType} <span aria-hidden="true" className="text-[var(--color-gold-500)]">*</span>
              </label>
              <div className="relative">
                <select {...field('matterType')} required className="block w-full appearance-none rounded-md pr-10 border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--fg)] transition focus:border-[var(--color-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30 aria-[invalid=true]:border-[var(--color-flag-red)]">
                  <option value="">{copy.choose}</option>
                  {MATTERS.map((value) => (
                    <option key={value} value={value}>
                      {copy.matters[value]}
                    </option>
                  ))}
                </select>
                <svg aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {fieldError('matterType')}
            </div>

            <div data-contact-field className="grid content-start gap-2 sm:col-span-2" data-invalid={fieldErrors.message ? 'true' : undefined}>
              <label htmlFor="ct-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {copy.message} <span aria-hidden="true" className="text-[var(--color-gold-500)]">*</span>
              </label>
              <p id="ct-message-hint" className="text-sm text-[var(--fg-muted)]">{copy.messageHint}</p>
              <textarea
                {...field('message')}
                aria-describedby={fieldErrors.message ? 'ct-message-hint ct-message-error' : 'ct-message-hint'}
                maxLength={5000}
                rows={7}
                required
                className="block w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--fg)] transition focus:border-[var(--color-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/30 aria-[invalid=true]:border-[var(--color-flag-red)] min-h-40 resize-y"
              />
              {fieldError('message')}
            </div>
          </div>

          <div className="grid min-w-0">
            <ContactVerification
              enabled={intake.enabled}
              siteKey={intake.turnstileSiteKey}
              locale={locale}
              resetKey={verificationAttempt}
              onVerified={setVerified}
            />
          </div>

          <div className="grid gap-4">
            <button
              type="submit"
              className="inline-flex w-fit items-center gap-3 rounded-md bg-[var(--color-gold-500)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-900)] transition hover:bg-[var(--color-gold-600)] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!ready || submitting || !verified}
              data-state={submitting ? 'sending' : undefined}
            >
              {submitting ? (
                <>
                  <span aria-hidden="true" className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                  <span>{copy.submitting}</span>
                </>
              ) : (
                <>
                  <span>{copy.submit}</span>
                  <span data-arrow aria-hidden="true">→</span>
                </>
              )}
            </button>
            <p className="text-xs leading-relaxed text-[var(--fg-muted)] [&_a]:underline [&_a]:underline-offset-2">
              {copy.consentBefore}
              <Link href="/privacy-policy">{copy.consentLink}</Link>
              {copy.consentAfter}
            </p>
          </div>
        </fieldset>
      </form>
    </>
  )
}
