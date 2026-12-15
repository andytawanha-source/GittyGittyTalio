import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Cookie } from 'lucide-react'
import { hasMetaPixel } from '@/lib/config'

// ---------------------------------------------------------------------------
// Consent banner in the style of a CMP (Cookiebot-like):
// - clearly visible on first visit (dimmed backdrop, card at the bottom on
//   mobile, centred card on desktop)
// - "Afvis alle" and "Tillad alle" are equally prominent (Datatilsynet
//   requires that refusing is as easy as accepting)
// - "Tilpas" shows the categories with toggles
// - can be reopened from the footer ("Cookie-indstillinger")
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
    // Consent state still updates for this session if storage is unavailable.
  }
}

/** Opens the banner again (used by "Cookie-indstillinger" in the footer). */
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
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-brand-ink' : 'bg-slate-300'
      } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
    >
      <span className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  )
}

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState>(readStoredConsent)
  const [open, setOpen] = useState(() => readStoredConsent() === null)
  const [details, setDetails] = useState(false)
  const [marketing, setMarketing] = useState(() => readStoredConsent() === 'accepted')

  useEffect(() => {
    const reopen = () => {
      setMarketing(readStoredConsent() === 'accepted')
      setDetails(true)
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

  const btn = 'w-full rounded-lg px-4 py-3 text-[15px] font-bold transition-colors sm:w-auto sm:min-w-[150px]'

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#04101f]/55 backdrop-blur-[2px] sm:items-center sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-brand-ink shadow-2xl sm:max-w-2xl sm:rounded-2xl sm:p-7"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-ink/5">
            <Cookie className="size-5 text-brand-ink" aria-hidden="true" />
          </span>
          <h2 id="cookie-title" className="font-heading text-xl font-bold">
            Denne hjemmeside bruger cookies
          </h2>
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          Vi bruger nødvendige cookies, så siden virker.
          {hasMetaPixel
            ? ' Med dit samtykke bruger vi også cookies fra Meta (Facebook og Instagram) til at måle, hvilke af vores annoncer der virker. Du kan altid ændre dit valg under "Cookie-indstillinger" nederst på siden.'
            : ''}{' '}
          <Link to="/cookiepolitik" className="font-semibold text-brand-ink underline" onClick={() => setOpen(false)}>
            Læs vores cookiepolitik
          </Link>
          .
        </p>

        {hasMetaPixel && (
          <button
            type="button"
            onClick={() => setDetails((d) => !d)}
            aria-expanded={details}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline"
          >
            {details ? 'Skjul detaljer' : 'Vis detaljer'}
            <ChevronDown className={`size-4 transition-transform ${details ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}

        {details && hasMetaPixel && (
          <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
            <div className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">Nødvendige</p>
                <p className="mt-0.5 text-sm text-slate-600">Får siden og formularen til at virke og husker dit cookievalg. Kan ikke slås fra.</p>
              </div>
              <Toggle checked disabled label="Nødvendige cookies (altid slået til)" />
            </div>
            <div className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">Marketing</p>
                <p className="mt-0.5 text-sm text-slate-600">
                  Meta-pixel og Conversions API: måler besøg og henvendelser fra vores annoncer på Facebook og Instagram.
                </p>
              </div>
              <Toggle checked={marketing} onChange={setMarketing} label="Marketing-cookies" />
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" onClick={() => save('rejected')} className={`${btn} border-2 border-brand-ink bg-white text-brand-ink hover:bg-slate-50`}>
            Afvis alle
          </button>
          {details && hasMetaPixel && (
            <button
              type="button"
              onClick={() => save(marketing ? 'accepted' : 'rejected')}
              className={`${btn} border-2 border-brand-ink bg-white text-brand-ink hover:bg-slate-50`}
            >
              Gem valg
            </button>
          )}
          <button type="button" onClick={() => save('accepted')} className={`${btn} border-2 border-brand-ink bg-brand-ink text-white hover:bg-brand-navy`}>
            Tillad alle
          </button>
        </div>
      </div>
    </div>
  )
}
