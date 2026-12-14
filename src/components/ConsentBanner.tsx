import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cookieConsent } from '@/data/content'
import { hasMetaPixel } from '@/lib/config'

type ConsentState = 'accepted' | 'rejected' | null

function readStoredConsent(): ConsentState {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem('cookie_consent')
    return stored === 'accepted' || stored === 'rejected' ? stored : null
  } catch {
    return null
  }
}

function storeConsent(value: Exclude<ConsentState, null>) {
  try {
    window.localStorage.setItem('cookie_consent', value)
  } catch {
    // Consent state still updates for this session if storage is unavailable.
  }
}

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState>(readStoredConsent)

  // Consent can also be given in the lead form – hide the banner then.
  useEffect(() => {
    const sync = () => setConsent(readStoredConsent())
    window.addEventListener('talio:cookie-consent-changed', sync)
    return () => window.removeEventListener('talio:cookie-consent-changed', sync)
  }, [])

  const accept = () => {
    storeConsent('accepted')
    setConsent('accepted')
    window.dispatchEvent(new Event('talio:cookie-consent-changed'))
  }

  const reject = () => {
    storeConsent('rejected')
    setConsent('rejected')
    window.dispatchEvent(new Event('talio:cookie-consent-changed'))
  }

  if (consent !== null) return null

  // Mobile: one compact bar at the very bottom (never covers hero, text or
  // form). Desktop: small card in the bottom-left corner.
  return (
    <div
      role="region"
      aria-label="Cookie-samtykke"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-[#0f2747] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(4,14,30,0.25)] md:inset-x-auto md:bottom-5 md:left-5 md:max-w-md md:rounded-xl md:border md:p-5"
    >
      <div className="flex items-center gap-3 md:flex-col md:items-stretch">
        <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-slate-200 md:text-sm">
          <span className="hidden font-heading font-bold text-white md:mb-1 md:block">{cookieConsent.heading}</span>
          {hasMetaPixel ? cookieConsent.bodyMarketing : cookieConsent.body}{' '}
          <Link to="/cookiepolitik" className="whitespace-nowrap text-[#c9d6ea] underline hover:text-white">
            Læs mere
          </Link>
        </p>
        <div className="flex shrink-0 gap-2 md:justify-end">
          <button
            onClick={reject}
            className="rounded-md border border-white/25 px-3 py-2 text-[13px] font-medium text-white hover:bg-white/10 md:px-4 md:text-sm"
          >
            {cookieConsent.rejectLabel}
          </button>
          <button
            onClick={accept}
            className="rounded-md bg-white px-3 py-2 text-[13px] font-bold text-[#0b1f3a] hover:bg-white/90 md:px-4 md:text-sm"
          >
            {cookieConsent.acceptLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
