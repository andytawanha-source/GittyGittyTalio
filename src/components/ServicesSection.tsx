import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { ServiceIcon } from '@/lib/icons'
import { services } from '@/data/services'
import { servicesTeaser } from '@/data/content'

const readMoreLabel: Record<string, string> = {
  bogfoering: 'Læs mere om bogføring',
  regnskab: 'Læs mere om regnskab',
  raadgivning: 'Læs mere om rådgivning',
  lonadministration: 'Læs mere om løn',
  skattesager: 'Læs mere om skattesager',
  'bogholder-til-haandvaerkere': 'Læs mere for håndværkere',
}

const highlights: Record<string, string[]> = {
  bogfoering: ['Løbende bogføring af bilag', 'Moms indberettet til tiden', 'Månedlig bankafstemning'],
  regnskab: ['Årsregnskab efter loven', 'Indberetning til Erhvervsstyrelsen', 'Skatteregnskab for selskab og ejer'],
  raadgivning: ['Budget og likviditet', 'Valg af selskabsform', 'Sparring om vækst og investering'],
  lonadministration: ['Lønkørsel og lønsedler', 'Indberetning til eIndkomst', 'Feriepenge, pension og ATP'],
  skattesager: ['Dialog med Skattestyrelsen', 'Kontrolsager og klager', 'Korrekt dokumentation'],
  'bogholder-til-haandvaerkere': ['Bilag direkte fra telefonen', 'Moms og løn til svende', 'Overblik over sager og materialer'],
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionBadge className="mb-5">{servicesTeaser.eyebrow}</SectionBadge>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
              {servicesTeaser.heading}
            </h2>
          </div>
          <p className="max-w-md text-brand-copy leading-relaxed lg:justify-self-end">{servicesTeaser.subheading}</p>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-shadow hover:shadow-lg"
              >
                <div className="flex min-h-[13rem] flex-col p-7 lg:h-60 lg:p-8">
                  <ServiceIcon name={s.iconName} className="size-10 stroke-[1.25] text-brand-ink transition-transform group-hover:scale-110" />
                  <h3 className="mt-auto pt-10 font-heading text-2xl font-semibold leading-tight tracking-tight text-brand-ink lg:text-[1.7rem]">
                    {s.title}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col bg-brand-surface p-7 lg:p-8">
                  <ul className="mb-7 flex-1 space-y-2.5">
                    {(highlights[s.slug] ?? []).map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[15px] leading-snug text-brand-copy">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-ink" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="flex items-center justify-between rounded-md bg-white px-4 py-3.5 text-sm font-semibold text-brand-ink shadow-sm transition-colors group-hover:bg-brand-ink group-hover:text-white">
                    {readMoreLabel[s.slug] ?? servicesTeaser.readMoreLabel}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
