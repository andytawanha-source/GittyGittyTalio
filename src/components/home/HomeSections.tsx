import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Minus, Plus, Quote, X } from 'lucide-react'
import { SectionBadge } from '@/components/shared/page-primitives'
import {
  beforeAfter,
  finalCta,
  funnel,
  gettingStarted,
  industries,
  keyFigures,
  reviews,
  socialProofFallback,
  systems,
  contact,
  phoneHref,
} from '@/data/content'
import { services } from '@/data/services'
import { ServiceIcon } from '@/lib/icons'
import { sanityImg } from '@/lib/image'
import { trackEvent } from '@/lib/analytics'
import { leadHref } from '@/lib/site'
import { cn } from '@/lib/utils'

const container = 'mx-auto max-w-7xl px-5 sm:px-6 lg:px-8'
const h2 = 'font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]'
const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-md bg-brand-ink px-7 py-3.5 font-heading font-bold text-white transition-colors hover:bg-brand-accent'

function LeadLink({
  slug,
  placement,
  className,
  children,
}: {
  slug?: string
  placement: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Link to={leadHref(slug)} onClick={() => trackEvent('CTAClick', { placement, service: slug ?? '' })} className={className}>
      {children}
    </Link>
  )
}

// --- 1. Systems & key figures ------------------------------------------------
export function SystemsBar() {
  const figures = keyFigures.filter((f) => f.value !== '6')
  return (
    <section aria-label="Systemer og nøgletal" className="border-b border-brand-border bg-white py-12 lg:py-16">
      <div className={cn(container, 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12')}>
        <div className="lg:col-span-7">
          <p className="font-heading text-lg font-bold text-brand-ink">I behøver ikke skifte system</p>
          <p className="mt-1 text-sm text-brand-copy">{systems.heading}</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {systems.items.map((name) => (
              <li
                key={name}
                className="rounded-lg border border-brand-border bg-brand-surface px-4 py-2.5 font-heading text-base font-bold tracking-tight text-brand-ink sm:px-5 sm:text-lg"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-3 divide-x divide-brand-border rounded-xl border border-brand-border lg:col-span-5">
          {figures.map((f) => (
            <div key={f.label} className="px-3 py-5 text-center sm:px-5">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-heading text-2xl font-extrabold text-brand-ink sm:text-3xl">{f.value}</span>
                <span className="mt-1 block text-xs leading-snug text-brand-copy sm:text-[13px]">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

// --- 2. Six service cards ----------------------------------------------------
export function ServiceCards() {
  return (
    <section id="ydelser" className="bg-brand-surface py-16 lg:py-24">
      <div className={container}>
        <div className="mb-10 max-w-2xl lg:mb-14">
          <SectionBadge className="mb-4">Ydelser</SectionBadge>
          <h2 className={h2}>Alt det økonomiske – samlet ét sted</h2>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((s) => (
            <li key={s.slug} className="flex flex-col rounded-xl border border-brand-border bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(11,31,58,0.35)] lg:p-7">
              <span className="flex size-11 items-center justify-center rounded-lg bg-brand-ink text-white">
                <ServiceIcon name={s.iconName} className="size-5" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-brand-ink">{s.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-brand-copy">{s.shortDescription}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-5">
                <LeadLink
                  slug={s.slug}
                  placement="service_card"
                  className="inline-flex items-center gap-2 font-heading text-[15px] font-bold text-brand-ink hover:underline"
                >
                  Få tilbud på {s.title.toLowerCase()}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </LeadLink>
                <Link to={`/services/${s.slug}`} className="text-sm text-brand-copy underline-offset-2 hover:text-brand-ink hover:underline">
                  Læs mere
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// --- 3. Audiences (4 tabs) ---------------------------------------------------
const audienceTabs = [
  { label: 'Håndværkere', slug: 'bogholder-til-haandvaerkere' },
  { label: 'Iværksættere', slug: 'bogfoering' },
  { label: 'SMV’er', slug: 'regnskab' },
  { label: 'Holding', slug: 'raadgivning' },
]

export function AudienceTabs() {
  const [active, setActive] = useState(0)
  const item = industries.items[active]
  const tab = audienceTabs[active]
  const isCraftsmen = active === 0

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={container}>
        <div className="mb-8 max-w-2xl">
          <SectionBadge className="mb-4">{industries.eyebrow}</SectionBadge>
          <h2 className={h2}>{industries.heading}</h2>
        </div>

        <div role="tablist" aria-label="Målgrupper" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {audienceTabs.map((t, i) => (
            <button
              key={t.label}
              id={`audience-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls="audience-panel"
              onClick={() => setActive(i)}
              className={cn(
                'shrink-0 rounded-full border px-5 py-2.5 font-heading text-sm font-bold transition-colors sm:text-base',
                active === i ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-border text-brand-ink hover:border-brand-ink/40',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          id="audience-panel"
          role="tabpanel"
          aria-labelledby={`audience-tab-${active}`}
          className="mt-6 grid grid-cols-1 overflow-hidden rounded-xl border border-brand-border lg:grid-cols-2"
        >
          <img
            key={item.image}
            src={sanityImg(item.image, 900)}
            alt=""
            width={900}
            height={600}
            loading="lazy"
            className="aspect-[16/10] size-full object-cover lg:aspect-auto"
          />
          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-copy">{item.title}</p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-brand-ink">{item.heading}</h3>
            <p className="mt-3 leading-relaxed text-brand-copy">{item.body}</p>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {item.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-brand-ink">
                  <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <LeadLink slug={tab.slug} placement={`audience_${tab.slug}`} className={primaryBtn}>
                Få gratis samtale
                <ArrowRight className="size-4" aria-hidden="true" />
              </LeadLink>
              {isCraftsmen && (
                <Link to="/services/bogholder-til-haandvaerkere" className="text-sm font-semibold text-brand-ink underline-offset-2 hover:underline">
                  Læs mere om bogholder til håndværkere
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- 4. Before / with Talio --------------------------------------------------
export function BeforeAfter() {
  return (
    <section className="bg-brand-surface py-16 lg:py-24">
      <div className={container}>
        <div className="mb-10 max-w-2xl">
          <SectionBadge className="mb-4">{beforeAfter.eyebrow}</SectionBadge>
          <h2 className={h2}>{beforeAfter.heading}</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          <div className="rounded-xl border border-brand-border bg-white p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-brand-copy">{beforeAfter.beforeTitle}</h3>
            <ul className="mt-5 space-y-3.5">
              {beforeAfter.before.map((t) => (
                <li key={t} className="flex items-start gap-3 text-brand-copy">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <X className="size-3.5" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-brand-ink p-6 text-white sm:p-8">
            <h3 className="font-heading text-lg font-bold">{beforeAfter.afterTitle}</h3>
            <ul className="mt-5 space-y-3.5">
              {beforeAfter.after.map((t) => (
                <li key={t} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <LeadLink
              placement="before_after"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-heading font-bold text-brand-ink hover:bg-white/90"
            >
              Få gratis samtale
              <ArrowRight className="size-4" aria-hidden="true" />
            </LeadLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- 5. Getting started (3 steps) --------------------------------------------
export function GettingStarted() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={container}>
        <div className="mb-10 max-w-2xl">
          <SectionBadge className="mb-4">{gettingStarted.eyebrow}</SectionBadge>
          <h2 className={h2}>{gettingStarted.heading}</h2>
        </div>
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {gettingStarted.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-xl border border-brand-border p-6 sm:p-7">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-ink font-heading text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-brand-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-brand-copy">{s.body}</p>
              {i < gettingStarted.steps.length - 1 && (
                <ArrowRight className="absolute -right-5 top-1/2 hidden size-6 -translate-y-1/2 text-brand-ink/30 md:block" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <LeadLink placement="getting_started" className={primaryBtn}>
            {gettingStarted.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </LeadLink>
        </div>
      </div>
    </section>
  )
}

// --- 7. Social proof slot ----------------------------------------------------
export function SocialProof() {
  if (reviews.length === 0) {
    return (
      <section aria-label="Nye kunder" className="bg-white py-16 lg:py-24">
        <div className={container}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-brand-border bg-brand-surface p-6 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-heading text-xl font-bold text-brand-ink">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {socialProofFallback.heading}
              </p>
              <p className="mt-2 leading-relaxed text-brand-copy">{socialProofFallback.body}</p>
            </div>
            <LeadLink placement="social_proof" className={cn(primaryBtn, 'shrink-0')}>
              Få gratis samtale
            </LeadLink>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section aria-label="Det siger vores kunder" className="bg-white py-16 lg:py-24">
      <div className={container}>
        <h2 className={cn(h2, 'mb-8')}>Det siger vores kunder</h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name + r.quote.slice(0, 12)} className="rounded-xl border border-brand-border p-6">
              <Quote className="size-6 text-brand-ink/30" aria-hidden="true" />
              <blockquote className="mt-3 leading-relaxed text-brand-ink">{r.quote}</blockquote>
              <p className="mt-4 text-sm font-semibold text-brand-ink">
                {r.name}
                {r.company ? <span className="font-normal text-brand-copy"> · {r.company}</span> : null}
              </p>
              <p className="text-xs text-brand-copy">{r.source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// --- 8. FAQ (from /book-samtale) ---------------------------------------------
export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="bg-brand-surface py-16 lg:py-24">
      <div className={cn(container, 'grid grid-cols-1 gap-10 lg:grid-cols-12')}>
        <div className="lg:col-span-4">
          <SectionBadge className="mb-4">FAQ</SectionBadge>
          <h2 className={h2}>{funnel.faqHeading}</h2>
          <LeadLink placement="faq" className={cn(primaryBtn, 'mt-8')}>
            Få gratis samtale
            <ArrowRight className="size-4" aria-hidden="true" />
          </LeadLink>
        </div>
        <ul className="divide-y divide-brand-border rounded-xl border border-brand-border bg-white lg:col-span-8">
          {funnel.faq.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base font-bold text-brand-ink sm:px-7 sm:text-lg"
                  >
                    {f.q}
                    {isOpen ? <Minus className="size-5 shrink-0" aria-hidden="true" /> : <Plus className="size-5 shrink-0" aria-hidden="true" />}
                  </button>
                </h3>
                <div id={`faq-${i}`} hidden={!isOpen} className="px-5 pb-6 leading-relaxed text-brand-copy sm:px-7">
                  {f.a}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// --- 9. Final CTA (no second form on the home page) --------------------------
export function HomeFinalCta() {
  return (
    <section className="bg-brand-navy py-16 text-white lg:py-24">
      <div className={cn(container, 'text-center')}>
        <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{finalCta.heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">{finalCta.body}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LeadLink
            placement="final_cta"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-8 py-4 font-heading text-lg font-bold text-brand-ink hover:bg-white/90 sm:w-auto"
          >
            {finalCta.button}
            <ArrowRight className="size-5" aria-hidden="true" />
          </LeadLink>
          <a
            href={phoneHref}
            onClick={() => trackEvent('PhoneClick', { placement: 'final_cta' })}
            className="inline-flex w-full items-center justify-center rounded-md border border-white/25 px-8 py-4 font-heading text-lg font-bold hover:bg-white/10 sm:w-auto"
          >
            Ring {contact.phone}
          </a>
        </div>
        <p className="mt-5 text-sm text-white/60">Uforpligtende · Svar inden for 24 timer</p>
      </div>
    </section>
  )
}
