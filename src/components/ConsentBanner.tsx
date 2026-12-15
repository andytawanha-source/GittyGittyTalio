import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { hasMetaPixel } from '@/lib/config'

// ---------------------------------------------------------------------------
// Consent dialog in the style of a Danish CMP (Cookie Information / luxplus):
// centred modal, friendly copy with a numbered list of purposes, two equally
// large buttons ("Gem indstillinger" / "OK") and the category toggles in a row
// underneath. "Gem indstillinger" with Marketing off = refuse in one click.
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

  useEffect(() => {
    const reopen = () => {
      setMarketing(readStoredConsent() === 'accepted')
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

  const btn = 'w-full rounded-md px-3 py-3.5 text-[13px] font-bold uppercase tracking-wide transition-colors sm:text-sm'

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-3 sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
        className="flex max-h-[94vh] w-full max-w-[600px] flex-col overflow-hidden rounded-lg bg-[#f3f4f6] text-brand-ink shadow-2xl"
      >
        <div className="overflow-y-auto px-5 pt-6 pb-4 sm:px-10 sm:pt-9 sm:pb-5">
          <h2 id="cookie-title" className="font-heading text-2xl font-bold italic sm:text-[28px]">
            Vi passer på dine data
          </h2>
          <div className="mt-3 space-y-3 text-[14px] leading-snug sm:space-y-4 sm:text-[15px] sm:leading-relaxed text-slate-700">
            <p>Når du besøger talio.dk, placerer vi og vores samarbejdspartnere små cookies på din enhed.</p>
            <div>
              <p>Cookies bruger vi til at:</p>
              <ol className="mt-1 list-inside list-decimal">
                <li>
                  Sikre at siden <strong>fungerer</strong> (Nødvendige)
                </li>
                {hasMetaPixel && (
                  <li>
                    Måle hvilke af vores <strong>annoncer der virker</strong> (Marketing)
                  </li>
                )}
              </ol>
            </div>
            {hasMetaPixel && (
              <p>
                Du kan altid selv vælge, om du vil tillade marketing-cookies eller kun de nødvendige. Slå dem til eller fra nedenfor og tryk
                "Gem indstillinger". Klikker du på "OK", tillader du dem alle.
              </p>
            )}
          </div>
          <div className="mt-4 flex flex-col items-start gap-1 text-sm">
            <Link to="/cookiepolitik" onClick={() => setOpen(false)} className="font-semibold text-brand-ink underline">
              Om cookies
            </Link>
            {hasMetaPixel && (
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-ink underline"
              >
                Metas privatlivspolitik <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 bg-white px-6 py-5 sm:gap-4 sm:px-10">
          <button
            type="button"
            onClick={() => save(marketing ? 'accepted' : 'rejected')}
            className={`${btn} border border-slate-300 bg-white text-brand-ink hover:bg-slate-50`}
          >
            Gem indstillinger
          </button>
          <button type="button" onClick={() => save('accepted')} className={`${btn} bg-brand-ink text-white hover:bg-brand-navy`}>
            OK
          </button>
        </div>

        <div className={`grid ${hasMetaPixel ? 'grid-cols-2' : 'grid-cols-1'} divide-x divide-slate-300 border-b border-slate-300 bg-[#f3f4f6]`}>
          <div className="flex flex-col items-center gap-2 py-4">
            <span className="text-sm text-slate-700">Nødvendige</span>
            <Toggle checked disabled label="Nødvendige cookies (altid slået til)" />
          </div>
          {hasMetaPixel && (
            <div className="flex flex-col items-center gap-2 py-4">
              <span className="text-sm text-slate-700">Marketing</span>
              <Toggle checked={marketing} onChange={setMarketing} label="Marketing-cookies" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between bg-[#f3f4f6] px-6 py-4 sm:px-10">
          <img src="/logo.svg" alt="Talio" className="h-9 w-auto" />
          <span className="text-right text-[11px] text-slate-500">Talio ApS · CVR 46372867</span>
        </div>
      </div>
    </div>
  )
}
