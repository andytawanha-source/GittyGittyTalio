import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowRight, Phone, Mail, MapPin } from 'lucide-react'
import { ServiceIcon } from '@/lib/icons'
import { cn } from '@/lib/utils'
import { nav as navCopy, topBar, contact, phoneHref, bookingPath } from '@/data/content'
import { services } from '@/data/services'
import { trackEvent } from '@/lib/analytics'

const linkBase = 'text-sm font-medium transition-colors duration-200'

function makeNavLinkClass(dark: boolean) {
  return ({ isActive }: { isActive: boolean }) =>
    cn(
      linkBase,
      'relative py-1',
      dark
        ? isActive
          ? 'text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-white'
          : 'text-white/75 hover:text-white'
        : isActive
          ? 'text-brand-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-brand-ink'
          : 'text-brand-ink/65 hover:text-brand-ink',
    )
}

function BookingButton({ className, placement, short, dark }: { className?: string; placement: string; short?: boolean; dark?: boolean }) {
  return (
    <Link
      to={bookingPath}
      onClick={() => trackEvent('CTAClick', { placement })}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors',
        dark ? 'bg-emerald-300 text-brand-ink hover:bg-emerald-200' : 'bg-brand-ink text-white hover:bg-brand-navy',
        className,
      )}
    >
      {short ? 'Book samtale' : navCopy.cta}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

export function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click / Escape.
  useEffect(() => {
    if (!servicesOpen) return
    const onDown = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setServicesOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [servicesOpen])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const servicesActive = location.pathname.startsWith('/services')
  // On the home page the header blends into the dark hero until you scroll.
  const dark = location.pathname === '/' && !scrolled && !mobileOpen
  const navLinkClass = makeNavLinkClass(dark)
  const onPhoneClick = (placement: string) => trackEvent('PhoneClick', { placement })

  return (
    <>
      {/* Info bar */}
      <div className="hidden bg-brand-navy text-[13px] text-white/80 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 lg:px-8">
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {topBar.message}
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5" aria-hidden="true" />
              {contact.email}
            </a>
            <a href={phoneHref} onClick={() => onPhoneClick('topbar')} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-3.5" aria-hidden="true" />
              {contact.phone}
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <MapPin className="size-3.5" aria-hidden="true" />
              {topBar.location}
            </span>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 w-full border-b backdrop-blur transition-colors duration-300',
          dark
            ? 'border-white/10 bg-brand-navy'
            : scrolled
              ? 'border-brand-border bg-white/95 shadow-[0_1px_12px_rgba(11,31,58,0.06)]'
              : 'border-transparent bg-white/95',
        )}
      >
        <nav aria-label="Hovedmenu" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-[72px] lg:px-8">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Talio – til forsiden">
            <img src="/logo.svg" alt="Talio" width={120} height={40} className={cn('h-9 w-auto lg:h-10', dark && 'brightness-0 invert')} />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            <NavLink to="/" end className={navLinkClass}>
              {navCopy.home}
            </NavLink>

            <div ref={servicesRef} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                className={cn(
                  linkBase,
                  'flex items-center gap-1 py-1',
                  dark
                    ? servicesActive ? 'text-white' : 'text-white/75 hover:text-white'
                    : servicesActive ? 'text-brand-ink' : 'text-brand-ink/65 hover:text-brand-ink',
                )}
              >
                {navCopy.services}
                <ChevronDown className={cn('size-3.5 transition-transform', servicesOpen && 'rotate-180')} aria-hidden="true" />
              </button>

              <div
                id="services-menu"
                className={cn(
                  'absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-4 transition-all duration-150',
                  servicesOpen ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <div className="rounded-xl border border-brand-border bg-white p-3 shadow-[0_24px_48px_-12px_rgba(11,31,58,0.18)]">
                  <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-copy/70">
                    Services
                  </p>
                  <ul>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-brand-border bg-white text-brand-ink">
                            <ServiceIcon name={s.iconName} className="size-4" />
                          </span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="mt-1 flex items-center justify-center gap-2 border-t border-brand-border pt-3 pb-1 text-xs font-semibold text-brand-ink hover:underline"
                  >
                    Se alle services
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <NavLink to="/om-os" className={navLinkClass}>
              {navCopy.about}
            </NavLink>
            <NavLink to="/blog" className={navLinkClass}>
              {navCopy.blog}
            </NavLink>
            <NavLink to="/kontakt" className={navLinkClass}>
              {navCopy.contact}
            </NavLink>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={phoneHref}
              onClick={() => onPhoneClick('header')}
              className={cn('flex items-center gap-2 text-sm font-medium hover:underline', dark ? 'text-white' : 'text-brand-ink')}
            >
              <Phone className="size-4" aria-hidden="true" />
              {contact.phone}
            </a>
            <BookingButton placement="header" dark={dark} />
          </div>

          {/* Mobile: compact CTA + menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <BookingButton short dark={dark} placement="header_mobile" className="whitespace-nowrap px-3 py-2 text-[13px] max-[339px]:hidden" />
            <button
              type="button"
              className={cn('rounded-md p-2', dark ? 'text-white hover:bg-white/10' : 'text-brand-ink hover:bg-brand-surface')}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Luk menu' : 'Åbn menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 top-16 z-40 overflow-y-auto bg-white lg:hidden">
          <div className="flex flex-col gap-1 px-5 pb-10 pt-4">
            <Link to="/" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.home}
            </Link>
            <Link to="/services" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.services}
            </Link>
            <div className="mb-1 grid grid-cols-1 gap-0.5 pl-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-brand-ink/80 hover:bg-brand-surface"
                >
                  <ServiceIcon name={s.iconName} className="size-4 text-brand-ink" />
                  {s.title}
                </Link>
              ))}
            </div>
            <Link to="/om-os" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.about}
            </Link>
            <Link to="/blog" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.blog}
            </Link>
            <Link to="/kontakt" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.contact}
            </Link>

            <div className="mt-4 flex flex-col gap-3 border-t border-brand-border pt-5">
              <BookingButton placement="mobile_menu" className="w-full py-3.5 text-base" />
              <a
                href={phoneHref}
                onClick={() => onPhoneClick('mobile_menu')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-brand-border py-3.5 font-semibold text-brand-ink"
              >
                <Phone className="size-4" aria-hidden="true" />
                Ring {contact.phone}
              </a>
              <p className="text-center text-xs text-brand-copy">{topBar.message}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
