import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { hasMetaPixel } from '@/lib/config'

// ---------------------------------------------------------------------------
// Consent bar at the bottom of the screen. It does not block the page, so ad
// visitors see the offer first. "Kun nødvendige" and "Tillad alle" are equally
// prominent; "Tilpas" shows the category toggles.
// Reopened from the footer ("Cookie-indstillinger").
// Stored as localStorage.cookie_consent = 'accepted' | 'rejected'.
// ---------------------------------------------------------------------------

type ConsentState = 'accepted' | 'rejected' | null

const OPEN_EVENT = 'talio:open-cookie-settings'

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
    window.localStorage.setItem('cookie_consent_at', new Date().toISOString())
  } catch {
    // Consent still applies for this page view if storage is unavailable.
  }
}

/** Opens the dialog again (used by "Cookie-indstillinger" in the footer). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function Toggle({ checked, disabled, onChange, label }: { checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-8 w-[60px] shrink-0 items-center rounded-full transition-colors ${
        disabled ? 'cursor-not-allowed bg-brand-ink/25' : checked ? 'cursor-pointer bg-brand-ink' : 'cursor-pointer bg-slate-400'
      }`}
    >
      <span className={`inline-block size-6 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[30px]' : 'translate-x-1'}`} />
    </button>
  )
}

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState>(readStoredConsent)
  const [open, setOpen] = useState(() => readStoredConsent() === null)
  const [marketing, setMarketing] = useState(() => readStoredConsent() === 'accepted')
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const reopen = () => {
      setMarketing(readStoredConsent() === 'accepted')
      setExpanded(true)
      setOpen(true)
    }
    const sync = () => setConsent(readStoredConsent())
    window.addEventListener(OPEN_EVENT, reopen)
    window.addEventListener('talio:cookie-consent-changed', sync)
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen)
      window.removeEventListener('talio:cookie-consent-changed', sync)
    }
  }, [])

  const save = (value: Exclude<ConsentState, null>) => {
    const withdrawn = consent === 'accepted' && value === 'rejected'
    storeConsent(value)
    setConsent(value)
    setOpen(false)
    window.dispatchEvent(new Event('talio:cookie-consent-changed'))
    // A loaded pixel cannot be unloaded – reload so it is gone.
    if (withdrawn) window.location.reload()
  }

  if (!open) return null

  const btn = 'w-full rounded-md px-3 py-3 text-sm font-semibold transition-colors'

  // Non-blocking bottom bar: the page stays visible and usable behind it.
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex justify-center p-2 sm:p-4">
      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-title"
        className="pointer-events-auto w-full max-w-3xl rounded-xl border border-slate-200 bg-white text-brand-ink shadow-[0_-10px_40px_-10px_rgba(4,14,30,0.35)]"
      >
        <div className="px-4 pt-4 pb-3 sm:px-6 sm:pt-5">
          <h2 id="cookie-title" className="font-heading text-base font-bold sm:text-lg">
            Vi passer på dine data
          </h2>
          <p className="mt-1 text-[13px] leading-snug text-slate-600 sm:text-sm">
            Vi bruger nødvendige cookies, så siden virker{hasMetaPixel ? ', og – hvis du tillader det – marketing-cookies til at måle, hvilke af vores annoncer der virker' : ''}.{' '}
            <Link to="/cookiepolitik" onClick={() => setOpen(false)} className="font-semibold underline">
              Om cookies
            </Link>
            {hasMetaPixel && (
              <>
                {' · '}
                <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-semibold underline">
                  Metas privatlivspolitik <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </>
            )}
          </p>

          {expanded && (
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
                <span className="text-sm">Nødvendige</span>
                <Toggle checked disabled label="Nødvendige cookies (altid slået til)" />
              </div>
              {hasMetaPixel && (
                <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
                  <span className="text-sm">Marketing</span>
                  <Toggle checked={marketing} onChange={setMarketing} label="Marketing-cookies" />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 px-4 py-3 sm:grid-cols-3 sm:px-6">
          {expanded ? (
            <button
              type="button"
              onClick={() => save(marketing ? 'accepted' : 'rejected')}
              className={`${btn} col-span-1 border border-slate-300 bg-white hover:bg-slate-50`}
            >
              Gem valg
            </button>
          ) : (
            <button type="button" onClick={() => save('rejected')} className={`${btn} border border-slate-300 bg-white hover:bg-slate-50`}>
              Kun nødvendige
            </button>
          )}
          <button type="button" onClick={() => save('accepted')} className={`${btn} bg-brand-ink text-white hover:bg-brand-navy`}>
            Tillad alle
          </button>
          {!expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="col-span-2 py-1 text-xs font-semibold text-slate-500 underline sm:col-span-1 sm:py-3 sm:text-sm"
            >
              Tilpas
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
