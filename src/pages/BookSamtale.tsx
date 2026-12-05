import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Check, CheckCircle2, Clock, Phone, Plus, X } from 'lucide-react'
import { LeadForm } from '@/components/funnel/LeadForm'
import { CalendarBooking } from '@/components/funnel/CalendarBooking'
import { VslPlayer } from '@/components/funnel/VslPlayer'
import { SectionBadge } from '@/components/shared/page-primitives'
import { consultationValue, contact, funnel, hero, phoneHref, whyTalio } from '@/data/content'
import { team } from '@/data/team'
import { config, hasCalendar, hasVsl } from '@/lib/config'
import { sanityImg } from '@/lib/image'
import { trackEvent } from '@/lib/analytics'
import { useSeo } from '@/lib/seo'

function scrollToBooking(placement: string) {
  trackEvent('CTAClick', { placement })
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function StickyBookingBar({ hidden }: { hidden: boolean }) {
  return (
    <div
      className={
        'fixed inset-x-0 bottom-0 z-30 border-t border-brand-border bg-white/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ' +
        (hidden ? 'translate-y-full' : 'translate-y-0')
      }
      aria-hidden={hidden}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          tabIndex={hidden ? -1 : 0}
          onClick={() => scrollToBooking('sticky_mobile')}
          className="flex-1 rounded-md bg-brand-ink px-4 py-3.5 font-heading text-sm font-semibold text-white"
        >
          {funnel.cta}
        </button>
        <a
          href={phoneHref}
          tabIndex={hidden ? -1 : 0}
          onClick={() => trackEvent('PhoneClick', { placement: 'sticky_mobile' })}
          aria-label={`Ring til Talio på ${contact.phone}`}
          className="flex size-12 items-center justify-center rounded-md border border-brand-border text-brand-ink"
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

export function BookSamtale() {
  useSeo({
    title: 'Book en gratis samtale med en revisor | Talio',
    description:
      'Book en gratis og uforpligtende samtale med Talio. Vi gennemgår jeres bogføring, regnskab og løn og viser, hvor I kan få mere overblik.',
    canonical: 'https://talio.dk/book-samtale',
  })

  const bookingRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const [stickyHidden, setStickyHidden] = useState(true)

  useEffect(() => {
    trackEvent('ViewContent', { content_name: 'book-samtale' })
  }, [])

  // Sticky CTA: hidden while the hero CTA or the booking section is visible.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const visible = new Map<Element, boolean>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting))
      setStickyHidden([...visible.values()].some(Boolean))
    })
    if (heroRef.current) io.observe(heroRef.current)
    if (bookingRef.current) io.observe(bookingRef.current)
    return () => io.disconnect()
  }, [])

  const lead = team[0]

  return (
    <main className="pb-20 md:pb-0">
      {/* Hero */}
      <section ref={heroRef} className="bg-brand-navy text-white">
        <div className="mx-auto max-w-5xl px-5 pb-14 pt-12 text-center sm:px-6 lg:pb-20 lg:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {funnel.eyebrow}
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl font-heading text-[2.35rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {funnel.heading}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{funnel.sub}</p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToBooking('funnel_hero')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-7 py-4 font-heading font-semibold text-brand-ink transition-colors hover:bg-white/90 sm:w-auto"
            >
              {funnel.cta}
              <ArrowDown className="size-4" aria-hidden="true" />
            </button>
            <a
              href={phoneHref}
              onClick={() => trackEvent('PhoneClick', { placement: 'funnel_hero' })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/25 px-7 py-4 font-heading font-semibold text-white hover:bg-white/10 sm:w-auto"
            >
              <Phone className="size-4" aria-hidden="true" />
              Ring {contact.phone}
            </a>
          </div>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/60">
            {funnel.microcopy.map((m) => (
              <li key={m} className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-12 max-w-4xl">
            {hasVsl ? (
              <>
                <VslPlayer label={funnel.vslEyebrow} />
                <button
                  type="button"
                  onClick={() => scrollToBooking('after_vsl')}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 font-heading font-semibold text-brand-ink hover:bg-white/90"
                >
                  {funnel.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <div className="flex -space-x-3">
                  {team.map((m) => (
                    <img
                      key={m.slug}
                      src={sanityImg(m.photo, 112)}
                      alt={m.name}
                      width={56}
                      height={56}
                      className="size-14 rounded-full border-2 border-brand-navy object-cover object-top"
                    />
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">{hero.trustTitle}</p>
                  <p className="text-sm text-white/65">{hero.trustBody}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionBadge className="mb-5">Det får I ud af samtalen</SectionBadge>
          <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
            En konkret gennemgang – ikke et salgsmøde.
          </h2>
          <ol className="mt-10 grid grid-cols-1 border-l border-t border-brand-border md:grid-cols-3">
            {consultationValue.map((v, i) => (
              <li key={v.title} className="border-b border-r border-brand-border p-7">
                <span className="text-xs font-semibold text-brand-copy">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 flex items-start gap-2 font-heading text-lg font-bold text-brand-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-copy">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" ref={bookingRef} className="bg-brand-navy py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {funnel.bookingEyebrow}
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {hasCalendar ? funnel.bookingHeading : 'Book jeres gratis samtale'}
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              {hasCalendar
                ? funnel.bookingBody
                : 'Udfyld de tre korte trin, så kontakter vi jer inden for 24 timer og aftaler et tidspunkt, der passer jer – over telefon, online eller på vores kontor.'}
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-xl border border-white/15 p-4">
              <img
                src={sanityImg(lead.photo, 128)}
                alt={lead.name}
                width={64}
                height={64}
                className="size-16 rounded-full object-cover object-top"
              />
              <div>
                <p className="font-heading font-semibold">{lead.name}</p>
                <p className="text-sm text-white/65">{lead.role} · Talio</p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
                Gratis og uforpligtende
              </li>
              {config.bookingDurationMin && (
                <li className="flex items-center gap-2.5">
                  <Clock className="size-4 text-emerald-400" aria-hidden="true" />
                  Varighed: {config.bookingDurationMin} minutter
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
                Telefon, online møde eller på kontoret
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
                Svar inden for 24 timer
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <CalendarBooking fallback={<LeadForm source="funnel_booking" />} />
          </div>
        </div>
      </section>

      {/* Why Talio */}
      <section className="bg-brand-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionBadge className="mb-5">Hvorfor Talio</SectionBadge>
          <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
            En fast økonomisk partner – ikke bare tal på et ark.
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyTalio.points.map((p) => (
              <li key={p.title} className="rounded-xl border border-brand-border bg-white p-6">
                <h3 className="font-heading font-semibold text-brand-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-copy">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fit / not fit */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">{funnel.fitHeading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-brand-ink bg-white p-7">
              <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-brand-ink">
                <CheckCircle2 className="size-5" aria-hidden="true" />
                Et godt match
              </h3>
              <ul className="mt-5 divide-y divide-brand-border">
                {funnel.fit.map((f) => (
                  <li key={f} className="flex items-start gap-3 py-3 text-sm text-brand-ink">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-brand-navy p-7 text-white">
              <h3 className="flex items-center gap-2 font-heading text-xl font-bold">
                <X className="size-5" aria-hidden="true" />
                {funnel.notFitHeading}
              </h3>
              <ul className="mt-5 divide-y divide-white/10">
                {funnel.notFit.map((f) => (
                  <li key={f} className="flex items-start gap-3 py-3 text-sm text-white/80">
                    <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">{funnel.faqHeading}</h2>
            <p className="mt-4 text-brand-copy">Alt I skal vide, før I tager næste skridt.</p>
            <button
              type="button"
              onClick={() => scrollToBooking('faq')}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-ink px-6 py-3.5 font-heading text-sm font-semibold text-white hover:bg-brand-navy"
            >
              {funnel.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="divide-y divide-brand-border border-y border-brand-border lg:col-span-8">
            {funnel.faq.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold text-brand-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-5 leading-relaxed text-brand-copy">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <StickyBookingBar hidden={stickyHidden} />
    </main>
  )
}
