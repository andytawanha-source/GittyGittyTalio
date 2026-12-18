import { Navigate, Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight, Mail, Phone } from 'lucide-react'
import { ServiceIcon } from '@/lib/icons'
import { SectionBadge } from '@/components/shared/page-primitives'
import { HeroPattern } from '@/components/shared/HeroPattern'
import { LeadForm } from '@/components/funnel/LeadForm'
import { getServiceBySlug, services } from '@/data/services'
import { serviceExtras } from '@/data/serviceExtras'
import { contact, phoneHref } from '@/data/content'
import { trackEvent } from '@/lib/analytics'

const TRUST = ['Fast kontaktperson', 'Svar inden for 24 timer', 'Erfaring fra EY', '100 % digitalt']

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-brand-copy">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  )
}

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? getServiceBySlug(slug) : undefined
  if (!service) return <Navigate to="/404" replace />
  const x = serviceExtras[service.slug]
  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <main>
      {/* Compact hero */}
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <HeroPattern barsClassName="h-14 sm:h-20" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
          <nav aria-label="Brødkrumme" className="flex items-center gap-1.5 text-xs text-white/60">
            <Link to="/" className="hover:text-white">Forside</Link>
            <ChevronRight className="size-3" aria-hidden="true" />
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="size-3" aria-hidden="true" />
            <span className="text-white/90">{service.title}</span>
          </nav>
          <div className="mt-8 flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <ServiceIcon name={service.iconName} className="size-6 text-emerald-300" />
            </span>
            <SectionBadge className="text-white/70">{service.eyebrow}</SectionBadge>
          </div>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {x?.h1 ?? service.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{x?.lead ?? service.shortDescription}</p>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-emerald-100 bg-emerald-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 sm:px-6 lg:px-8">
          <span className="text-sm text-brand-copy">Det får I hos Talio:</span>
          {TRUST.map((t) => (
            <span key={t} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
              <Check className="size-4 text-emerald-600" aria-hidden="true" /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* Content + sticky form */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <article className="lg:col-span-7">
            <span className="inline-block rounded bg-brand-surface px-2.5 py-1 text-xs font-semibold text-brand-copy">{service.title}</span>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">{service.heading}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-brand-copy">{service.intro}</p>

            {service.features.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.features.map((f) => (
                  <div key={f.title} className="rounded-xl border border-brand-border p-5">
                    <h3 className="font-heading text-lg font-bold text-brand-ink">{f.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-brand-copy">{f.body}</p>
                  </div>
                ))}
              </div>
            )}

            {x && (
              <>
                <h2 className="mt-14 font-heading text-3xl font-bold tracking-tight text-brand-ink">{x.includedTitle}</h2>
                <CheckList items={x.included} />

                <h2 className="mt-14 font-heading text-3xl font-bold tracking-tight text-brand-ink">{x.whenTitle}</h2>
                <CheckList items={x.when} />
              </>
            )}

            {service.process.length > 0 && (
              <>
                <h2 className="mt-14 font-heading text-3xl font-bold tracking-tight text-brand-ink">Sådan arbejder vi</h2>
                <ol className="mt-6 space-y-0">
                  {service.process.map((step, i) => (
                    <li key={step.number} className="relative flex gap-5 pb-8 last:pb-0">
                      {i < service.process.length - 1 && (
                        <span aria-hidden="true" className="absolute left-5 top-11 bottom-0 w-px bg-brand-border" />
                      )}
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-ink font-heading text-sm font-bold text-white">
                        {step.number}
                      </span>
                      <div className="pt-1.5">
                        <h3 className="font-heading text-lg font-bold text-brand-ink">{step.title}</h3>
                        <p className="mt-1 text-[15px] leading-relaxed text-brand-copy">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {x && (
              <div className="mt-14 rounded-2xl bg-brand-surface p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-ink">{x.priceTitle}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-copy">{x.price}</p>
                <a href="#lead" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline">
                  Få et uforpligtende prisoverslag <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </article>

          {/* Sticky booking card */}
          <aside className="lg:col-span-5">
            <div id="lead" className="scroll-mt-24 overflow-hidden rounded-2xl shadow-[0_30px_70px_-30px_rgba(4,14,30,0.45)] ring-1 ring-brand-border lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-4 bg-brand-navy px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <img src="/logo.svg" alt="Talio" width={90} height={30} className="h-7 w-auto brightness-0 invert" />
                  <span className="h-5 w-px bg-white/25" aria-hidden="true" />
                  <span className="text-sm font-semibold">Book en gratis samtale</span>
                </div>
              </div>
              <LeadForm source={`service_${service.slug}`} className="rounded-none shadow-none" />
              <div className="grid grid-cols-1 divide-y divide-brand-border border-t border-brand-border bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <a
                  href={phoneHref}
                  onClick={() => trackEvent('PhoneClick', { placement: `service_${service.slug}` })}
                  className="group flex items-center gap-3 px-6 py-4 hover:bg-brand-surface"
                >
                  <Phone className="size-5 text-brand-copy" aria-hidden="true" />
                  <span className="text-sm">
                    <span className="block text-brand-copy">Ring til os</span>
                    <span className="font-semibold text-brand-ink">{contact.phone}</span>
                  </span>
                </a>
                <a href={`mailto:${contact.email}`} className="group flex items-center gap-3 px-6 py-4 hover:bg-brand-surface">
                  <Mail className="size-5 text-brand-copy" aria-hidden="true" />
                  <span className="text-sm">
                    <span className="block text-brand-copy">Skriv til os</span>
                    <span className="font-semibold text-brand-ink">{contact.email}</span>
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      {x && (
        <section className="bg-brand-surface py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-5">
              <SectionBadge className="mb-4">FAQ</SectionBadge>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">{x.faqTitle}</h2>
              <p className="mt-4 text-brand-copy">
                Kan I ikke finde svaret? Ring på{' '}
                <a href={phoneHref} className="font-semibold text-brand-ink underline">{contact.phone}</a>.
              </p>
            </div>
            <div className="divide-y divide-brand-border rounded-2xl bg-white px-6 ring-1 ring-brand-border lg:col-span-7">
              {x.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold text-brand-ink">
                    {f.q}
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-surface text-lg text-brand-copy transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-copy">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-ink">Andre services</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-brand-border p-5 transition-shadow hover:shadow-lg"
                >
                  <ServiceIcon name={s.iconName} className="size-7 text-brand-ink" />
                  <span className="mt-6 font-heading text-lg font-bold leading-tight text-brand-ink">{s.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-copy group-hover:text-brand-ink">
                    Læs mere <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
