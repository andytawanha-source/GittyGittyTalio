import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { contact, phoneHref } from '@/data/content'
import { getAttribution, getMetaBrowserIds, hasMarketingConsent, newEventId, trackEvent } from '@/lib/analytics'

const SOURCE = 'footer_callback'

type Fields = { name: string; phone: string; email: string; company: string; message: string }
const EMPTY: Fields = { name: '', phone: '', email: '', company: '', message: '' }

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Skriv dit navn'
  if (f.phone.replace(/[^\d]/g, '').length < 8) e.phone = 'Skriv et gyldigt telefonnummer'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Skriv en gyldig e-mail'
  if (f.company.trim().length < 2) e.company = 'Skriv virksomhedens navn eller CVR-nr.'
  return e
}

const input =
  'w-full rounded-md border bg-white px-4 py-3.5 text-[15px] text-brand-ink placeholder:text-slate-400 outline-none transition focus:border-brand-ink focus:ring-2 focus:ring-brand-ink/10'

/** "Bliv ringet op" – short callback form at the top of the footer. */
export function CallbackSection() {
  const { pathname } = useLocation()
  const [f, setF] = useState<Fields>(EMPTY)
  const [hp, setHp] = useState('')
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [started, setStarted] = useState(false)

  // Pages that already are a contact form don't need a second one.
  if (pathname === '/kontakt' || pathname === '/book-samtale') return null

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    if (!started) {
      setStarted(true)
      trackEvent('FormStart', { form: SOURCE }, SOURCE)
    }
    setF((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('sending')
    const eventId = newEventId('Lead')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...f,
          services: [],
          website: hp,
          source: SOURCE,
          page: window.location.pathname,
          attribution: getAttribution(),
          eventId,
          consent: hasMarketingConsent(),
          ...getMetaBrowserIds(),
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean }
      if (!res.ok || !data.ok) throw new Error('failed')
      trackEvent('FormComplete', { form: SOURCE, method: 'api' }, SOURCE)
      trackEvent('Lead', { content_name: SOURCE }, SOURCE, eventId)
      setStatus('ok')
    } catch {
      trackEvent('FormError', { form: SOURCE })
      setStatus('error')
    }
  }

  const err = (k: keyof Fields) =>
    errors[k] ? <p className="mt-1 text-left text-xs font-medium text-red-600">{errors[k]}</p> : null
  const border = (k: keyof Fields) => (errors[k] ? 'border-red-400' : 'border-slate-200')

  return (
    <section aria-labelledby="callback-heading" className="bg-[#f2f3f1] py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <h2 id="callback-heading" className="text-center font-heading text-3xl font-bold tracking-tight text-brand-ink sm:text-5xl">
          Bliv ringet op. Så hjælper vi dig videre.
        </h2>

        {status === 'ok' ? (
          <div role="status" className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto size-10 text-emerald-600" aria-hidden="true" />
            <p className="mt-3 font-heading text-xl font-bold text-brand-ink">Tak! Vi ringer dig op inden for 24 timer.</p>
            <p className="mt-1 text-brand-copy">På hverdage typisk samme dag.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_200px]">
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <input aria-label="Navn" placeholder="Navn" autoComplete="name" value={f.name} onChange={set('name')} className={`${input} ${border('name')}`} />
                  {err('name')}
                </div>
                <div>
                  <input aria-label="Telefonnummer" placeholder="Telefonnummer" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} className={`${input} ${border('phone')}`} />
                  {err('phone')}
                </div>
                <div>
                  <input aria-label="E-mail" placeholder="E-mail" type="email" autoComplete="email" value={f.email} onChange={set('email')} className={`${input} ${border('email')}`} />
                  {err('email')}
                </div>
                <div>
                  <input aria-label="Virksomhedsnavn eller CVR-nr." placeholder="Virksomhedsnavn eller CVR-nr." autoComplete="organization" value={f.company} onChange={set('company')} className={`${input} ${border('company')}`} />
                  {err('company')}
                </div>
              </div>
              <textarea aria-label="Besked (valgfrit)" placeholder="Besked (valgfrit)" rows={3} value={f.message} onChange={set('message')} className={`${input} border-slate-200 resize-y`} />
              {/* Honeypot – hidden from people */}
              <input type="text" name="talio_cb_x" tabIndex={-1} autoComplete="new-password" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden="true" />
              <div className="flex flex-col items-center gap-3 pt-1 sm:flex-row sm:justify-center">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-w-[200px] items-center justify-between gap-6 rounded-md bg-emerald-300 px-5 py-3.5 font-semibold text-brand-ink transition-colors hover:bg-emerald-400 disabled:opacity-70"
                >
                  {status === 'sending' ? 'Sender …' : 'Send'}
                  {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-center text-sm text-red-600">
                  Noget gik galt. Prøv igen, eller ring på{' '}
                  <a href={phoneHref} className="font-semibold underline">{contact.phone}</a>.
                </p>
              )}
            </div>
            <p className="text-center text-xs leading-relaxed text-brand-copy lg:pt-3 lg:text-left">
              Vi behandler dine oplysninger fortroligt og deler dem aldrig med tredjeparter.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
