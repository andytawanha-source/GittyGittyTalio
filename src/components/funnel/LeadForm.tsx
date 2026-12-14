import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, ShieldCheck, Mail } from 'lucide-react'
import { contact, leadForm as copy, phoneHref } from '@/data/content'
import { getAttribution, getMetaBrowserIds, grantMarketingConsent, hasMarketingConsent, newEventId, trackEvent } from '@/lib/analytics'
import { hasMetaPixel } from '@/lib/config'
import { cn } from '@/lib/utils'

type Step = 1 | 2 | 3
type Status = 'idle' | 'submitting' | 'success' | 'mailto' | 'error'

interface LeadState {
  services: string[]
  companyType: string
  companySize: string
  currentSetup: string
  name: string
  company: string
  phone: string
  email: string
  meetingType: string
  message: string
  website: string // honeypot
}

const initialState: LeadState = {
  services: [],
  companyType: '',
  companySize: '',
  currentSetup: '',
  name: '',
  company: '',
  phone: '',
  email: '',
  meetingType: copy.meetingTypes[0],
  message: '',
  website: '',
}

const stepTitles: Record<Step, string> = { 1: copy.step1Label, 2: copy.step2Label, 3: copy.step3Label }
const stepShort: Record<Step, string> = { 1: 'Behov', 2: 'Virksomhed', 3: 'Kontaktoplysninger' }

type Errors = Partial<Record<keyof LeadState, string>>

function validate(step: Step, s: LeadState): Errors {
  const e: Errors = {}
  if (step === 1 && s.services.length === 0) e.services = 'Vælg mindst én ydelse.'
  if (step === 2) {
    if (!s.companyType) e.companyType = 'Vælg virksomhedstype.'
    if (!s.companySize) e.companySize = 'Vælg antal ansatte.'
  }
  if (step === 3) {
    if (s.name.trim().length < 2) e.name = 'Skriv jeres fulde navn.'
    if (s.phone.replace(/[^\d]/g, '').length < 8) e.phone = 'Skriv et gyldigt telefonnummer.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim())) e.email = 'Skriv en gyldig e-mailadresse.'
  }
  return e
}

function buildMailto(s: LeadState) {
  const subject = encodeURIComponent(`Booking af gratis samtale – ${s.company || s.name}`)
  const body = encodeURIComponent(
    [
      `Ydelser: ${s.services.join(', ')}`,
      `Virksomhedstype: ${s.companyType}`,
      `Antal ansatte: ${s.companySize}`,
      `Nuværende løsning: ${s.currentSetup || '–'}`,
      '',
      `Navn: ${s.name}`,
      `Virksomhed: ${s.company || '–'}`,
      `Telefon: ${s.phone}`,
      `E-mail: ${s.email}`,
      `Foretrukken samtale: ${s.meetingType}`,
      '',
      s.message,
    ].join('\n'),
  )
  return `mailto:${contact.email}?subject=${subject}&body=${body}`
}

const inputClass =
  'w-full rounded-md border border-brand-border bg-white px-3.5 py-3 text-base text-brand-ink placeholder:text-brand-copy/50 focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/15 sm:text-sm'

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-700">
      {children}
    </p>
  )
}

function ChoiceGroup({
  legend,
  options,
  value,
  onChange,
  name,
  error,
  columns = 2,
}: {
  legend: string
  options: string[]
  value: string
  onChange: (v: string) => void
  name: string
  error?: string
  columns?: 2 | 3 | 4
}) {
  const errId = `${name}-error`
  return (
    <fieldset aria-describedby={error ? errId : undefined}>
      <legend className="mb-2.5 text-sm font-semibold text-brand-ink">{legend}</legend>
      <div className={cn('grid gap-2', columns === 4 ? 'grid-cols-4' : columns === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2')}>
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              'flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-3 py-2.5 text-center text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-brand-ink/20',
              value === o ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-border text-brand-ink hover:border-brand-ink/40',
            )}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      <FieldError id={errId}>{error}</FieldError>
    </fieldset>
  )
}

export function LeadForm({ source, className }: { source: string; className?: string }) {
  const uid = useId()
  const [step, setStep] = useState<Step>(1)
  // Only when the banner was never answered – a "Nej tak" is respected.
  const [askConsent] = useState(() => {
    if (!hasMetaPixel || hasMarketingConsent()) return false
    try {
      return window.localStorage.getItem('cookie_consent') === null
    } catch {
      return true
    }
  })
  const [optIn, setOptIn] = useState(false)
  const [state, setState] = useState<LeadState>(initialState)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const started = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  function set<K extends keyof LeadState>(key: K, value: LeadState[K]) {
    if (!started.current) {
      started.current = true
      trackEvent('FormStart', { form: source }, source)
    }
    setState((p) => ({ ...p, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function toggleService(name: string) {
    set('services', state.services.includes(name) ? state.services.filter((s) => s !== name) : [...state.services, name])
  }

  function goTo(next: Step) {
    setStep(next)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  function handleNext(e: FormEvent) {
    e.preventDefault()
    const errs = validate(step, state)
    setErrors(errs)
    if (Object.keys(errs).length) return
    trackEvent('FormStepComplete', { form: source, step })
    goTo((step + 1) as Step)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(3, state)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('submitting')
    if (askConsent && optIn) grantMarketingConsent()
    const eventId = newEventId('Lead')
    const payload = {
      ...state,
      source,
      page: window.location.pathname,
      attribution: getAttribution(),
      eventId,
      consent: hasMarketingConsent(),
      ...getMetaBrowserIds(),
    }

    let result: 'ok' | 'not_configured' | 'error' = 'error'
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const isJson = (res.headers.get('content-type') ?? '').includes('application/json')
      if (!isJson) result = 'not_configured'
      else {
        const data = (await res.json()) as { ok?: boolean; error?: string }
        if (res.ok && data.ok) result = 'ok'
        else if (data.error === 'not_configured') result = 'not_configured'
      }
    } catch {
      result = 'error'
    }

    const meta = { form: source, services: state.services.join('|'), meeting_type: state.meetingType }
    if (result === 'ok') {
      trackEvent('FormComplete', { ...meta, method: 'api' }, source)
      trackEvent('Lead', { content_name: source }, source, eventId)
      setStatus('success')
    } else if (result === 'not_configured') {
      // No server-side delivery configured: hand over to the mail client.
      // We cannot know whether the e-mail is actually sent, so no Lead event.
      trackEvent('FormComplete', { ...meta, method: 'mailto' }, source)
      window.location.href = buildMailto(state)
      setStatus('mailto')
    } else {
      trackEvent('FormError', { form: source })
      setStatus('error')
    }
  }

  if (status === 'success' || status === 'mailto') {
    const ok = status === 'success'
    return (
      <div className={cn('rounded-xl bg-white p-8 text-center shadow-sm sm:p-10', className)} role="status" aria-live="polite">
        {ok ? (
          <CheckCircle2 className="mx-auto mb-4 size-12 text-emerald-600" aria-hidden="true" />
        ) : (
          <Mail className="mx-auto mb-4 size-12 text-brand-ink" aria-hidden="true" />
        )}
        <h3 className="font-heading text-2xl font-bold text-brand-ink">{ok ? copy.successHeading : copy.mailtoHeading}</h3>
        <p className="mt-3 leading-relaxed text-brand-copy">{ok ? copy.successBody : copy.mailtoBody}</p>
        <a href={phoneHref} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
          Ring til os: {contact.phone}
        </a>
      </div>
    )
  }

  const progress = (step / 3) * 100
  const headingId = `${uid}-heading`

  return (
    <div className={cn('rounded-xl bg-white p-6 shadow-sm sm:p-8', className)}>
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-3 grid grid-cols-3 gap-2" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={cn('h-1 rounded-full', n <= step ? 'bg-brand-ink' : 'bg-brand-border')} />
          ))}
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-copy">
          Trin {step} af 3 · {stepShort[step]}
        </p>
        <div className="sr-only" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-label="Formularens fremskridt" />
      </div>

      <h3 id={headingId} ref={headingRef} tabIndex={-1} className="mb-5 font-heading text-xl font-bold text-brand-ink outline-none sm:text-2xl">
        {stepTitles[step]}
      </h3>

      {status === 'error' && (
        <div role="alert" className="mb-5 flex items-start gap-3 rounded-md bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            {copy.errorBody}{' '}
            <a href={phoneHref} className="font-semibold underline">
              {contact.phone}
            </a>
            .
          </p>
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleNext} noValidate aria-labelledby={headingId}>
          <fieldset aria-describedby={errors.services ? `${uid}-services-error` : undefined}>
            <legend className="sr-only">{copy.step1Label} (vælg en eller flere)</legend>
            <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
              {copy.services.map((s) => {
                const checked = state.services.includes(s)
                return (
                  <label
                    key={s}
                    className={cn(
                      'flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3.5 py-3 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-brand-ink/20',
                      checked ? 'border-brand-ink bg-brand-surface text-brand-ink' : 'border-brand-border text-brand-ink hover:border-brand-ink/40',
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(s)}
                      className="size-4 shrink-0 accent-[#0b1f3a]"
                    />
                    {s}
                  </label>
                )
              })}
            </div>
            <FieldError id={`${uid}-services-error`}>{errors.services}</FieldError>
          </fieldset>
          <div className="mt-6 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-brand-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy">
              {copy.next}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleNext} noValidate aria-labelledby={headingId} className="flex flex-col gap-6">
          <ChoiceGroup
            legend={copy.companyTypeLabel}
            options={copy.companyTypes}
            value={state.companyType}
            onChange={(v) => set('companyType', v)}
            name={`${uid}-companyType`}
            error={errors.companyType}
          />
          <ChoiceGroup
            legend={copy.companySizeLabel}
            options={copy.companySizes}
            value={state.companySize}
            onChange={(v) => set('companySize', v)}
            name={`${uid}-companySize`}
            error={errors.companySize}
            columns={4}
          />
          <ChoiceGroup
            legend={`${copy.currentSetupLabel} (valgfrit)`}
            options={copy.currentSetups}
            value={state.currentSetup}
            onChange={(v) => set('currentSetup', v)}
            name={`${uid}-currentSetup`}
            columns={3}
          />
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => goTo(1)} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-copy hover:text-brand-ink">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </button>
            <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-brand-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy">
              {copy.next}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleSubmit} noValidate aria-labelledby={headingId} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
                Fulde navn
              </label>
              <input
                id={`${uid}-name`}
                type="text"
                autoComplete="name"
                placeholder="Fulde navn"
                value={state.name}
                onChange={(e) => set('name', e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                className={inputClass}
              />
              <FieldError id={`${uid}-name-error`}>{errors.name}</FieldError>
            </div>
            <div>
              <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
                Telefon
              </label>
              <input
                id={`${uid}-phone`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+45"
                value={state.phone}
                onChange={(e) => set('phone', e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
                className={inputClass}
              />
              <FieldError id={`${uid}-phone-error`}>{errors.phone}</FieldError>
            </div>
          </div>
          <div>
            <label htmlFor={`${uid}-email`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
              E-mail
            </label>
            <input
              id={`${uid}-email`}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="navn@virksomhed.dk"
              value={state.email}
              onChange={(e) => set('email', e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              className={inputClass}
            />
            <FieldError id={`${uid}-email-error`}>{errors.email}</FieldError>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-company`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
                Virksomhed <span className="font-normal text-brand-copy">(valgfrit)</span>
              </label>
              <input
                id={`${uid}-company`}
                type="text"
                autoComplete="organization"
                value={state.company}
                onChange={(e) => set('company', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-meeting`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
                Foretrukken samtale
              </label>
              <select
                id={`${uid}-meeting`}
                value={state.meetingType}
                onChange={(e) => set('meetingType', e.target.value)}
                className={inputClass}
              >
                {copy.meetingTypes.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`${uid}-message`} className="mb-1.5 block text-sm font-semibold text-brand-ink">
              {copy.messageLabel}
            </label>
            <textarea
              id={`${uid}-message`}
              rows={3}
              value={state.message}
              onChange={(e) => set('message', e.target.value)}
              className={inputClass}
            />
          </div>
          {/* Honeypot – hidden from people and assistive tech */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input tabIndex={-1} name="talio_hp_x" autoComplete="new-password" value={state.website} onChange={(e) => set('website', e.target.value)} />
            </label>
          </div>

          {askConsent && (
            <label className="flex items-start gap-2.5 rounded-md bg-brand-surface/60 p-3 text-xs leading-snug text-brand-copy">
              <input
                type="checkbox"
                checked={optIn}
                onChange={(e) => setOptIn(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-brand-ink"
              />
              <span>
                Ja, Talio må bruge cookies fra Meta til at måle, at min henvendelse kom via en annonce. (Valgfrit – I kan altid trække det tilbage i{' '}
                <a href="/cookiepolitik" className="underline hover:text-brand-ink">cookiepolitikken</a>.)
              </span>
            </label>
          )}

          <div className="mt-2 flex items-center justify-between gap-4">
            <button type="button" onClick={() => goTo(2)} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-copy hover:text-brand-ink">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </button>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center gap-2 rounded-md bg-brand-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy disabled:opacity-60"
            >
              {status === 'submitting' ? copy.submitting : copy.submit}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-brand-copy">
            Ved at sende accepterer I, at vi kontakter jer om jeres henvendelse. Læs vores{' '}
            <a href="/privatlivspolitik" className="underline hover:text-brand-ink">
              privatlivspolitik
            </a>
            .
          </p>
        </form>
      )}

      <p className="mt-6 flex items-center gap-2 border-t border-brand-border pt-4 text-xs text-brand-copy">
        <ShieldCheck className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
        {copy.microcopy}
      </p>
    </div>
  )
}
