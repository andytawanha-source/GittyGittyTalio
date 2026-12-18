import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { Building2, Check, CheckCircle2, Clock, Loader2, Mail, Phone, Send, ShieldCheck, User } from 'lucide-react'
import { contact, phoneHref } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'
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
  'w-full rounded-lg border bg-slate-50 py-3.5 pl-11 pr-4 text-[15px] text-brand-ink placeholder:text-slate-400 outline-none transition focus:border-brand-ink focus:bg-white focus:ring-4 focus:ring-brand-ink/5'

const PERKS = ['Gratis og uforpligtende', 'Svar inden for 24 timer', 'Fast kontaktperson – ingen callcenter']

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

  const field = (k: keyof Fields, label: string, Icon: typeof User, type = 'text', auto?: string) => (
    <div>
      <label className="relative block">
        <span className="sr-only">{label}</span>
        <Icon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          aria-label={label}
          placeholder={label}
          type={type}
          autoComplete={auto}
          value={f[k]}
          onChange={set(k)}
          className={`${input} ${border(k)}`}
        />
      </label>
      {err(k)}
    </div>
  )

  return (
    <section aria-labelledby="callback-heading" className="bg-brand-surface py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgba(4,14,30,0.45)] ring-1 ring-brand-border lg:grid-cols-5">
          {/* Left: who calls you */}
          <div className="relative isolate overflow-hidden bg-brand-navy p-8 text-white sm:p-10 lg:col-span-2">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-90"
              style={{
                background:
                  'radial-gradient(500px 320px at 100% 0%, rgba(52,211,153,0.22), transparent 60%), radial-gradient(420px 300px at 0% 100%, rgba(242,181,68,0.14), transparent 60%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -right-24 -bottom-24 -z-10 size-72 rounded-full border border-white/10"
            />
            <div aria-hidden="true" className="absolute -right-10 -bottom-10 -z-10 size-44 rounded-full border border-white/10" />

            <div className="flex -space-x-3">
              {team.map((m) => (
                <img
                  key={m.slug}
                  src={sanityImg(m.photo, 128)}
                  alt={m.name}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="size-14 rounded-full border-2 border-brand-navy object-cover object-top"
                />
              ))}
              <span className="flex size-14 items-center justify-center rounded-full border-2 border-brand-navy bg-emerald-400 text-brand-ink">
                <Phone className="size-5" aria-hidden="true" />
              </span>
            </div>

            <h2 id="callback-heading" className="mt-7 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Bliv ringet op. <span className="text-emerald-300">Så hjælper vi dig videre.</span>
            </h2>
            <p className="mt-3 text-white/70">Skriv dit nummer, så ringer en af vores revisorer dig op.</p>

            <ul className="mt-7 space-y-3">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px] font-medium">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-9 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Eller ring direkte</p>
              <a
                href={phoneHref}
                onClick={() => trackEvent('PhoneClick', { placement: SOURCE })}
                className="mt-1 block font-heading text-2xl font-bold hover:text-emerald-300"
              >
                {contact.phone}
              </a>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/60">
                <Clock className="size-3.5" aria-hidden="true" /> Man–fre kl. 08–16
              </p>
            </div>
          </div>

          {/* Right: the form */}
          <div className="p-6 sm:p-10 lg:col-span-3">
            {status === 'ok' ? (
              <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50">
                  <CheckCircle2 className="size-9 text-emerald-600" aria-hidden="true" />
                </span>
                <p className="mt-5 font-heading text-2xl font-bold text-brand-ink">Tak! Vi ringer dig op inden for 24 timer.</p>
                <p className="mt-2 text-brand-copy">På hverdage typisk samme dag.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-3.5">
                <p className="mb-5 font-heading text-lg font-bold text-brand-ink">Dine oplysninger</p>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {field('name', 'Navn', User, 'text', 'name')}
                  {field('phone', 'Telefonnummer', Phone, 'tel', 'tel')}
                  {field('email', 'E-mail', Mail, 'email', 'email')}
                  {field('company', 'Virksomhedsnavn eller CVR-nr.', Building2, 'text', 'organization')}
                </div>
                <textarea
                  aria-label="Besked (valgfrit)"
                  placeholder="Hvad kan vi hjælpe med? (valgfrit)"
                  rows={4}
                  value={f.message}
                  onChange={set('message')}
                  className={`${input} resize-y border-slate-200 pl-4`}
                />
                {/* Honeypot – hidden from people */}
                <input type="text" name="talio_cb_x" tabIndex={-1} autoComplete="new-password" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden="true" />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-brand-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-emerald-400 hover:text-brand-ink disabled:opacity-70"
                >
                  {status === 'sending' ? 'Sender …' : 'Ring mig op'}
                  {status === 'sending' ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  )}
                </button>
                {status === 'error' && (
                  <p className="text-center text-sm text-red-600">
                    Noget gik galt. Prøv igen, eller ring på{' '}
                    <a href={phoneHref} className="font-semibold underline">{contact.phone}</a>.
                  </p>
                )}
                <p className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-brand-copy">
                  <ShieldCheck className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Vi behandler dine oplysninger fortroligt og deler dem aldrig med tredjeparter.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
