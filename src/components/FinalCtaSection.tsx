import { Mail, Phone, MapPin } from 'lucide-react'
import { LeadForm } from '@/components/funnel/LeadForm'
import { OfficeMap } from '@/components/OfficeMap'
import { contact, finalCta, phoneHref } from '@/data/content'
import { trackEvent } from '@/lib/analytics'

/** Dark contact + booking section ("Klar til en uforpligtende samtale?"). */
export function FinalCtaSection({ source = 'home_contact', id = 'kontakt' }: { source?: string; id?: string }) {
  const rows = [
    { icon: Phone, label: 'Ring til os', value: contact.phone, href: phoneHref },
    { icon: Mail, label: 'Skriv til os', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Kontor', value: contact.address },
  ]

  return (
    <section id={id} className="bg-brand-navy py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            {finalCta.eyebrow}
          </span>
          <h2 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{finalCta.heading}</h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/75">{finalCta.body}</p>

          <ul className="mt-10 border-t border-white/15">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 border-b border-white/15 py-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-white/15">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-white/55">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      onClick={() => href.startsWith('tel:') && trackEvent('PhoneClick', { placement: source })}
                      className="font-semibold hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <OfficeMap />
        </div>

        <div className="lg:col-span-7">
          <LeadForm source={source} />
        </div>
      </div>
    </section>
  )
}
