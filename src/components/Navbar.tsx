import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { ServiceIcon } from '@/lib/icons'
import { cn } from '@/lib/utils'
import { nav as navCopy, contact, phoneHref } from '@/data/content'
import { services } from '@/data/services'
import { trackEvent } from '@/lib/analytics'
import { leadHref, scrollToLeadTarget } from '@/lib/site'

/** Click handler for every "Få gratis samtale" button: scroll if the page has a form, else go to /#lead. */
export function useLeadCta() {
  const navigate = useNavigate()
  return (placement: string) => (e: MouseEvent) => {
    trackEvent('CTAClick', { placement })
    e.preventDefault()
    if (!scrollToLeadTarget()) navigate(leadHref())
  }
}

export function Navbar() {
  const location = useLocation()
  const onLeadClick = useLeadCta()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)

  const isHome = location.pathname === '/'
  // Transparent over the hero video on the home page until the user scrolls.
  const overlay = isHome && !scrolled && !mobileOpen

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!servicesOpen) return
    const onDown = (e: globalThis.MouseEvent) => {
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

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors',
      overlay ? (isActive ? 'text-white' : 'text-white/80 hover:text-white') : isActive ? 'text-brand-ink' : 'text-brand-ink/65 hover:text-brand-ink',
    )
  const servicesActive = location.pathname.startsWith('/services')

  return (
    <>
      <header
        className={cn(
          'top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300',
          isHome ? 'fixed' : 'sticky',
          overlay
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-brand-border bg-white/95 shadow-[0_1px_12px_rgba(11,31,58,0.06)] backdrop-blur',
        )}
      >
        <nav aria-label="Hovedmenu" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:h-[72px] lg:px-8">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Talio – til forsiden">
            <img
              src="/logo.svg"
              alt="Talio"
              width={120}
              height={40}
              className={cn('h-8 w-auto transition-[filter] lg:h-9', overlay && 'brightness-0 invert')}
            />
          </Link>

          {/* Desktop: max. 3 menu items */}
          <div className="hidden items-center gap-8 lg:flex">
            <div ref={servicesRef} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                className={cn(linkClass({ isActive: servicesActive }), 'flex items-center gap-1')}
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
                  <ul>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-brand-border bg-white">
                            <ServiceIcon name={s.iconName} className="size-4" />
                          </span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <NavLink to="/om-os" className={linkClass}>
              {navCopy.about}
            </NavLink>
            <NavLink to="/kontakt" className={linkClass}>
              {navCopy.contact}
            </NavLink>
          </div>

          <div className="flex items-center gap-2 lg:gap-5">
            <a
              href={phoneHref}
              onClick={() => trackEvent('PhoneClick', { placement: 'header' })}
              className={cn(
                'hidden items-center gap-2 text-sm font-semibold hover:underline sm:flex',
                overlay ? 'text-white' : 'text-brand-ink',
              )}
            >
              <Phone className="size-4" aria-hidden="true" />
              {contact.phone}
            </a>
            <a
              href={leadHref()}
              onClick={onLeadClick('header')}
              className={cn(
                'hidden items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors min-[400px]:inline-flex',
                overlay ? 'bg-white text-brand-ink hover:bg-white/90' : 'bg-brand-ink text-white hover:bg-brand-accent',
              )}
            >
              {navCopy.cta}
              <ArrowRight className="hidden size-4 sm:block" aria-hidden="true" />
            </a>
            <button
              type="button"
              className={cn('rounded-md p-2 lg:hidden', overlay ? 'text-white hover:bg-white/10' : 'text-brand-ink hover:bg-brand-surface')}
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

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 top-16 z-40 overflow-y-auto bg-white lg:hidden">
          <div className="flex flex-col gap-1 px-5 pb-10 pt-4">
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-copy">{navCopy.services}</p>
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-brand-ink hover:bg-brand-surface"
              >
                <ServiceIcon name={s.iconName} className="size-4" />
                {s.title}
              </Link>
            ))}
            <Link to="/om-os" className="mt-2 rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.about}
            </Link>
            <Link to="/kontakt" className="rounded-lg px-3 py-3 font-heading font-semibold text-brand-ink hover:bg-brand-surface">
              {navCopy.contact}
            </Link>
            <div className="mt-4 flex flex-col gap-3 border-t border-brand-border pt-5">
              <a
                href={leadHref()}
                onClick={(e) => {
                  setMobileOpen(false)
                  onLeadClick('mobile_menu')(e)
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-ink py-3.5 font-bold text-white"
              >
                {navCopy.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={phoneHref}
                onClick={() => trackEvent('PhoneClick', { placement: 'mobile_menu' })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-brand-border py-3.5 font-semibold text-brand-ink"
              >
                <Phone className="size-4" aria-hidden="true" />
                Ring {contact.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
