import { Link } from 'react-router-dom'
import { openCookieSettings } from '@/components/ConsentBanner'
import { CallbackSection } from '@/components/CallbackSection'
import { Mail, MapPin, Phone } from 'lucide-react'
import { socialPlatformIcon, socialPlatformLabel } from '@/lib/icons'
import { footer as footerCopy, socialLinks, contact, phoneHref, bookingPath } from '@/data/content'
import { services } from '@/data/services'

const headingClass = 'mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/50'
const linkClass = 'text-sm text-white/75 transition-colors hover:text-white'

export function Footer() {
  const nav = [
    { label: footerCopy.home, to: '/' },
    { label: footerCopy.services, to: '/services' },
    { label: 'Om os', to: '/om-os' },
    { label: footerCopy.blog, to: '/blog' },
    { label: footerCopy.contact, to: '/kontakt' },
    { label: 'Book gratis samtale', to: bookingPath },
  ]
  const legal = [
    { label: footerCopy.privacy, to: '/privatlivspolitik' },
    { label: footerCopy.terms, to: '/handelsbetingelser' },
    { label: footerCopy.cookies, to: '/cookiepolitik' },
  ]

  return (
    <>
    <CallbackSection />
    <footer className="border-t border-white/10 bg-brand-navy pt-16 text-white lg:pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <img src="/logo.svg" alt="Talio" width={120} height={40} className="h-10 w-auto brightness-0 invert" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{footerCopy.tagline}</p>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socialLinks.map((link) => {
                const Icon = socialPlatformIcon(link.platform)
                return (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialPlatformLabel(link.platform)}
                      className="flex size-9 items-center justify-center rounded-md border border-white/15 text-white/75 transition-colors hover:border-white/40 hover:text-white"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <nav aria-label="Navigation" className="lg:col-span-2">
          <h2 className={headingClass}>Navigation</h2>
          <ul className="space-y-3">
            {nav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className={headingClass}>Services</h2>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={headingClass}>Kontakt</h2>
          <ul className="space-y-3 text-sm text-white/75">
            <li>
              <a href={phoneHref} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 hover:text-white">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-6 text-xs text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>
          © {new Date().getFullYear()} {contact.legalName} · Alle rettigheder forbeholdes · CVR: {contact.cvr}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legal.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={openCookieSettings} className="hover:text-white">
              Cookie-indstillinger
            </button>
          </li>
        </ul>
      </div>
    </footer>
    </>
  )
}
