import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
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

        <ul className="grid grid-cols-1 border-l border-t border-brand-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-r border-brand-border">
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-brand-surface lg:p-9"
              >
                <div className="mb-8 flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-md border border-brand-border bg-white text-brand-ink">
                    <ServiceIcon name={s.iconName} className="size-5" />
                  </span>
                  <span className="text-xs font-medium text-brand-copy/60">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mb-3 font-heading text-xl font-bold text-brand-ink">{s.title}</h3>
                <p className="mb-8 flex-1 text-sm leading-relaxed text-brand-copy">{s.shortDescription}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
                  {readMoreLabel[s.slug] ?? servicesTeaser.readMoreLabel}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
