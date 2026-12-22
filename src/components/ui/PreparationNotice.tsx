import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/cn'

interface PreparationNoticeProps {
  eyebrow: string
  body: string
  note: string
  link: { href: string; label: string }
  /** Retained artwork from /public (served by Workers Assets). */
  image?: { src: string; alt: string }
  className?: string
}

/**
 * Shown where a list has no published entries yet (the entries are drafts under
 * review). A finished card in the July vocabulary (surface card, gold tick
 * eyebrow, heading serif, gold arrow link) instead of a bare grey line, and it
 * says only what is true today. Wording from the November release.
 */
export function PreparationNotice({ eyebrow, body, note, link, image, className }: PreparationNoticeProps) {
  return (
    <div
      className={cn(
        'grid overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--surface)] shadow-[var(--shadow-sm)] md:grid-cols-12',
        className,
      )}
    >
      {image && (
        <div className="relative aspect-[16/9] md:col-span-5 md:aspect-auto md:min-h-[17rem]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[var(--color-navy-900)]/20 mix-blend-multiply" />
        </div>
      )}
      <div className={cn('flex flex-col justify-center p-7 md:p-10', image ? 'md:col-span-7' : 'md:col-span-12')}>
        <p className="inline-flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
          <span aria-hidden className="h-px w-6 bg-[var(--color-gold-500)]" />
          <span>{eyebrow}</span>
        </p>
        <p className="mt-4 font-heading text-xl font-semibold leading-snug text-[var(--fg)] md:text-2xl">{body}</p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{note}</p>
        <Link
          href={link.href}
          className="group mt-6 inline-flex items-center gap-2 self-start border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-navy-700)] transition hover:text-[var(--color-gold-500)] dark:text-[var(--color-gold-500)]"
        >
          {link.label}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  )
}
