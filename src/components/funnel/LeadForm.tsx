import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, ArrowRight, Check, Lock, Mail } from 'lucide-react'
import { contact, leadForm as copy, phoneHref } from '@/data/content'
import { getAttribution, getMetaBrowserIds, hasMarketingConsent, newEventId, trackEvent } from '@/lib/analytics'
import { leadServices, serviceLabelFromSlug } from '@/lib/site'
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// 3-step lead form (POST /api/lead).
//   Step 1: one click, auto-advance  – which service
//   Step 2: two clicks, auto-advance – company type + size
//   Step 3: name, phone, e-mail      – submit
// Meeting type and a free-text message are asked for on /tak afterwards.
// A service can be pre-selected via `preset` (the ?ydelse= slug); the form
// then opens on step 2.
// ---------------------------------------------------------------------------

type Step = 1 | 2 | 3
type Status = 'idle' | 'submitting' | 'mailto' | 'error'

interface LeadState {
  services: string[]
  companyType: string
  companySize: string
  name: string
  phone: string
  email: string
  website: string // honeypot
}

const initialState: LeadState = {
  services: [],
  companyType: '',
  companySize: '',
  name: '',
  phone: '',
  email: '',
  website: '',
}

const stepTitles: Record<Step, string> = { 1: copy.step1Label, 2: copy.step2Label, 3: copy.step3Label }
const step1Options = leadServices.filter((s) => s.step1)

/** Key under which the last successful lead is kept for /tak (this tab only). */
export const LAST_LEAD_KEY = 'talio_last_lead'

export interface StoredLead {
  leadId: string
  source: string
  services: string[]
  companyType: string
  companySize: string
  name: string
  phone: string
  email: string
}

type Errors = Partial<Record<keyof LeadState, string>>

function validateContact(s: LeadState): Errors {
  const e: Errors = {}
  if (s.name.trim().length < 2) e.name = 'Skriv dit fulde navn.'
  if (s.phone.replace(/[^\d]/g, '').length < 8) e.phone = 'Skriv et gyldigt telefonnummer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim())) e.email = 'Skriv en gyldig e-mailadresse.'
  return e
}

function buildMailto(s: LeadState) {
  const subject = encodeURIComponent(`Gratis samtale – ${s.name}`)
  const body = encodeURIComponent(
    [
      `Ydelse: ${s.services.join(', ')}`,
      `Virksomhedstype: ${s.companyType}`,
      `Antal ansatte: ${s.companySize}`,
      '',
      `Navn: ${s.name}`,
      `Telefon: ${s.phone}`,
      `E-mail: ${s.email}`,
    ].join('\n'),
  )
  return `mailto:${contact.email}?subject=${subject}&body=${body}`
}

const inputClass =
  'w-full rounded-md border border-brand-border bg-white px-3.5 py-3 text-base text-brand-ink placeholder:text-brand-copy/50 focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/15'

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
  columns = 2,
}: {
  legend: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
  name: string
  columns?: 2 | 4
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-brand-ink">{legend}</legend>
      <div className={cn('grid gap-2', columns === 4 ? 'grid-cols-4' : 'grid-cols-2')}>
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              'flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-2 py-2.5 text-center text-sm font-medium leading-tight transition-colors focus-within:ring-2 focus-within:ring-brand-ink/25',
              value === o ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-border text-brand-ink hover:border-brand-ink/40',
            )}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function LeadForm({
  source,
  preset,
  className,
  title,
}: {
  source: string
  /** ?ydelse= slug that pre-selects step 1. */
  preset?: string | null
  className?: string
  /** Optional heading above the steps (e.g. in the hero card). */
  title?: ReactNode
}) {
  const uid = useId()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>(1)
  const [state, setState] = useState<LeadState>(initialState)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const started = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const advanceTimer = useRef<number | undefined>(undefined)

  // Pre-selection from ?ydelse=… (also when it changes while on the page).
  useEffect(() => {
    const label = serviceLabelFromSlug(preset)
    if (!label) return
    setState((p) => ({ ...p, services: [label] }))
    setStep((s) => (s === 1 ? 2 : s))
  }, [preset])

  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  function markStarted() {
    if (started.current) return
    started.current = true
    trackEvent('FormStart', { form: source }, source)
  }

  function set<K extends keyof LeadState>(key: K, value: LeadState[K]) {
    markStarted()
    setState((p) => ({ ...p, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function goTo(next: Step, focus = true) {
    setStep(next)
    if (focus) requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }))
  }

  function chooseService(label: string) {
    set('services', [label])
    trackEvent('FormStepComplete', { form: source, step: 1, service: label })
    window.clearTimeout(advanceTimer.current)
    advanceTimer.current = window.setTimeout(() => goTo(2), 180)
  }

  function chooseCompany(key: 'companyType' | 'companySize', value: string) {
    set(key, value)
    const next = { ...state, [key]: value }
    if (next.companyType && next.companySize) {
      trackEvent('FormStepComplete', { form: source, step: 2 })
      window.clearTimeout(advanceTimer.current)
      advanceTimer.current = window.setTimeout(() => goTo(3), 220)
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validateContact(state)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('submitting')
    const eventId = newEventId('Lead')
    const consent = hasMarketingConsent()
    const payload = {
      ...state,
      source,
      page: window.location.pathname + window.location.search,
      attribution: getAttribution(),
      eventId,
      consent,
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

    const meta = { form: source, services: state.services.join('|') }
    if (result === 'ok') {
      trackEvent('FormComplete', { ...meta, method: 'api' }, source)
      // Same eventID as the server-side Conversions API event → de-duplicated.
      trackEvent('Lead', { content_name: source, content_category: state.services.join('|') }, source, eventId)
      const stored: StoredLead = {
        leadId: eventId,
        source,
        services: state.services,
        companyType: state.companyType,
        companySize: state.companySize,
        name: state.name.trim(),
        phone: state.phone.trim(),
        email: state.email.trim(),
      }
      try {
        window.sessionStorage.setItem(LAST_LEAD_KEY, JSON.stringify(stored))
      } catch {
        // /tak still works without the optional follow-up form.
      }
      navigate('/tak')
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

  if (status === 'mailto') {
    return (
      <div className={cn('rounded-xl bg-white p-7 text-center shadow-xl sm:p-9', className)} role="status" aria-live="polite">
        <Mail className="mx-auto mb-4 size-11 text-brand-ink" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold text-brand-ink">{copy.mailtoHeading}</h3>
        <p className="mt-3 leading-relaxed text-brand-copy">{copy.mailtoBody}</p>
        <a href={phoneHref} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
          Ring til os: {contact.phone}
        </a>
      </div>
    )
  }

  const headingId = `${uid}-heading`
  const chosen = state.services[0]

  return (
    <div className={cn('rounded-xl bg-white p-5 text-brand-ink shadow-[0_30px_70px_-20px_rgba(4,14,30,0.55)] sm:p-7', className)}>
      {title}

      {/* Progress */}
      <div className="mb-5">
        <div className="mb-2.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={cn('h-1.5 rounded-full transition-colors', n <= step ? 'bg-brand-ink' : 'bg-brand-border')} />
          ))}
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-copy" aria-live="polite">
          Trin {step} af 3
        </p>
      </div>

      <h3 id={headingId} ref={headingRef} tabIndex={-1} className="mb-4 font-heading text-xl font-bold outline-none sm:text-2xl">
        {stepTitles[step]}
      </h3>

      {step > 1 && chosen && (
        <p className="-mt-2 mb-4 flex flex-wrap items-center gap-2 text-sm text-brand-copy">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface px-3 py-1 font-medium text-brand-ink">
            <Check className="size-3.5" aria-hidden="true" />
            {chosen}
          </span>
          <button type="button" onClick={() => goTo(1)} className="underline underline-offset-2 hover:text-brand-ink">
            Skift
          </button>
        </p>
      )}

      {status === 'error' && (
        <div role="alert" className="mb-4 flex items-start gap-3 rounded-md bg-red-50 p-3.5 text-sm text-red-800">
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
        <fieldset aria-labelledby={headingId}>
          <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
            {step1Options.map((o, i) => {
              const checked = chosen === o.label
              return (
                <button
                  key={o.slug}
                  type="button"
                  onClick={() => chooseService(o.label)}
                  aria-pressed={checked}
                  className={cn(
                    'group flex min-h-12 items-center justify-between gap-1.5 rounded-md border px-3 py-3 text-left text-[14.5px] font-semibold sm:px-4 sm:text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink/25',
                    i === step1Options.length - 1 && step1Options.length % 2 === 1 && 'min-[380px]:col-span-2',
                    checked ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-border hover:border-brand-ink hover:bg-brand-surface',
                  )}
                >
                  {o.label}
                  <ArrowRight className={cn('size-4 shrink-0 max-[420px]:hidden transition-transform group-hover:translate-x-0.5', checked ? 'text-white' : 'text-brand-ink/40')} aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5">
          <ChoiceGroup
            legend={copy.companyTypeLabel}
            options={copy.companyTypes}
            value={state.companyType}
            onChange={(v) => chooseCompany('companyType', v)}
            name={`${uid}-companyType`}
          />
          <ChoiceGroup
            legend={copy.companySizeLabel}
            options={copy.companySizes}
            value={state.companySize}
            onChange={(v) => chooseCompany('companySize', v)}
            name={`${uid}-companySize`}
            columns={4}
          />
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => goTo(1)} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-copy hover:text-brand-ink">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </button>
            {state.companyType && state.companySize && (
              <button type="button" onClick={() => goTo(3)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline">
                Videre
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={handleSubmit} noValidate aria-labelledby={headingId} className="flex flex-col gap-3.5">
          <div>
            <label htmlFor={`${uid}-name`} className="mb-1 block text-sm font-semibold">
              Navn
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
            <label htmlFor={`${uid}-phone`} className="mb-1 block text-sm font-semibold">
              Telefon
            </label>
            <input
              id={`${uid}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="12 34 56 78"
              value={state.phone}
              onChange={(e) => set('phone', e.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
              className={inputClass}
            />
            <FieldError id={`${uid}-phone-error`}>{errors.phone}</FieldError>
          </div>
          <div>
            <label htmlFor={`${uid}-email`} className="mb-1 block text-sm font-semibold">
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

          {/* Honeypot – hidden from people and assistive tech */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={state.website} onChange={(e) => set('website', e.target.value)} />
            </label>
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-ink px-6 py-4 font-heading text-base font-bold text-white transition-colors hover:bg-brand-accent disabled:opacity-60"
          >
            {status === 'submitting' ? copy.submitting : copy.submit}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <p className="text-center text-sm font-medium text-brand-ink">{copy.microcopy}</p>
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => goTo(2)} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-copy hover:text-brand-ink">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </button>
            <p className="flex items-center gap-1.5 text-right text-[11px] text-brand-copy">
              <Lock className="size-3 shrink-0" aria-hidden="true" />
              <span>
                {copy.privacy}{' '}
                <a href="/privatlivspolitik" className="underline hover:text-brand-ink">
                  Privatliv
                </a>
              </span>
            </p>
          </div>
        </form>
      )}

      {step < 3 && <p className="mt-5 border-t border-brand-border pt-3.5 text-center text-xs font-medium text-brand-copy">{copy.microcopy}</p>}
    </div>
  )
}
