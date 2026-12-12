import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { useLeadCta } from '@/components/Navbar'
import { contact, nav, phoneHref } from '@/data/content'
import { trackEvent } from '@/lib/analytics'
import { leadHref } from '@/lib/site'
import { cn } from '@/lib/utils'

function consentResolved(): boolean {
  try {
    return window.localStorage.getItem('cookie_consent') !== null
  } catch {
    return true
  }
}

/**
 * Fixed bottom bar on mobile, on every page: "Få gratis samtale" + call.
 * Hidden while the cookie banner is open (both sit at the bottom edge),
 * while a lead form is on screen, and on the thank-you page.
 */
export function MobileCtaBar() {
  const { pathname, key } = useLocation()
  const onLeadClick = useLeadCta()
  const [consentDone, setConsentDone] = useState(consentResolved)
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const onChange = () => setConsentDone(true)
    window.addEventListener('talio:cookie-consent-changed', onChange)
    return () => window.removeEventListener('talio:cookie-consent-changed', onChange)
  }, [])

  // Watch the lead form(s) on the current page.
  useEffect(() => {
    setFormVisible(false)
    if (!('IntersectionObserver' in window)) return
    let io: IntersectionObserver | undefined
    const t = window.setTimeout(() => {
      const targets = document.querySelectorAll('[data-lead-target]')
      if (!targets.length) return
      const state = new Map<Element, boolean>()
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => state.set(e.target, e.isIntersecting))
          setFormVisible([...state.values()].some(Boolean))
        },
        { rootMargin: '0px 0px -20% 0px' },
      )
      targets.forEach((el) => io!.observe(el))
    }, 50)
    return () => {
      window.clearTimeout(t)
      io?.disconnect()
    }
  }, [pathname, key])

  const hidden = !consentDone || formVisible || pathname === '/tak'

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-brand-border bg-white/95 px-3 pt-2.5 backdrop-blur transition-transform duration-300 md:hidden',
        'pb-[max(0.625rem,env(safe-area-inset-bottom))]',
        hidden ? 'pointer-events-none translate-y-full' : 'translate-y-0',
      )}
      aria-hidden={hidden}
    >
      <div className="flex items-center gap-2">
        <a
          href={leadHref()}
          tabIndex={hidden ? -1 : 0}
          onClick={onLeadClick('sticky_mobile')}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-brand-ink px-4 py-3.5 font-heading text-[15px] font-bold text-white active:scale-[0.98]"
        >
          {nav.cta}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={phoneHref}
          tabIndex={hidden ? -1 : 0}
          onClick={() => trackEvent('PhoneClick', { placement: 'sticky_mobile' })}
          aria-label={`Ring til Talio på ${contact.phone}`}
          className="flex size-[50px] shrink-0 items-center justify-center rounded-md border border-brand-border text-brand-ink active:scale-[0.98]"
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
