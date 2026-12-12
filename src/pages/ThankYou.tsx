import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone, Send } from 'lucide-react'
import { LAST_LEAD_KEY, type StoredLead } from '@/components/funnel/LeadForm'
import { CalInline } from '@/components/funnel/CalendarBooking'
import { contact, leadForm, phoneHref, thankYou } from '@/data/content'
import { hasCalendar } from '@/lib/config'
import { trackEvent } from '@/lib/analytics'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'

function readLead(): StoredLead | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_LEAD_KEY)
    return raw ? (JSON.parse(raw) as StoredLead) : null
  } catch {
    return null
  }
}

/** Optional follow-up: meeting type + message, appended to the same lead. */
function DetailsForm({ lead }: { lead: StoredLead }) {
  const [meetingType, setMeetingType] = useState<string>(leadForm.meetingTypes[0])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          followUp: true,
          leadId: lead.leadId,
          source: `${lead.source}_followup`,
          name: lead.name,
          phone: lead.phone,
          email: lead.email,
          services: lead.services,
          meetingType,
          message,
          page: '/tak',
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean }
      if (res.ok && data.ok) {
        setStatus('sent')
        trackEvent('FormStepComplete', { form: 'thank_you_details', step: 4 })
      } else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="flex items-center gap-2 rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
        <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
        {thankYou.detailsSent}
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-brand-ink">Foretrukken mødeform</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {leadForm.meetingTypes.map((m) => (
            <label
              key={m}
              className={cn(
                'flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-3 py-2.5 text-sm font-medium focus-within:ring-2 focus-within:ring-brand-ink/25',
                meetingType === m ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-border text-brand-ink hover:border-brand-ink/40',
              )}
            >
              <input type="radio" name="meetingType" value={m} checked={meetingType === m} onChange={() => setMeetingType(m)} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="tak-message" className="mb-1.5 block text-sm font-semibold text-brand-ink">
          {leadForm.messageLabel}
        </label>
        <textarea
          id="tak-message"
          rows={3}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-md border border-brand-border px-3.5 py-3 text-base text-brand-ink focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/15"
        />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          Oplysningerne blev ikke sendt. Din henvendelse er modtaget – du kan fortælle os det i telefonen.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 self-start rounded-md bg-brand-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand-accent disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden="true" />
        {status === 'sending' ? 'Sender…' : thankYou.detailsSubmit}
      </button>
    </form>
  )
}

export function ThankYou() {
  useSeo({
    title: 'Tak for din henvendelse | Talio',
    description: 'Vi har modtaget din henvendelse og kontakter dig inden for 24 timer.',
    canonical: '/tak',
    noindex: true,
  })
  const [lead] = useState(readLead)

  return (
    <main className="bg-brand-surface pb-24 md:pb-0">
      <section className="bg-brand-navy text-white">
        <div className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-6 lg:py-20">
          <CheckCircle2 className="mx-auto size-14 text-emerald-400" aria-hidden="true" />
          <h1 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{thankYou.heading}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            {lead ? `${lead.name.split(' ')[0]}, ${thankYou.body}` : thankYou.body.charAt(0).toUpperCase() + thankYou.body.slice(1)}
          </p>
          <p className="mt-8 text-sm text-white/60">{thankYou.callNow}</p>
          <a
            href={phoneHref}
            onClick={() => trackEvent('PhoneClick', { placement: 'thank_you' })}
            className="mt-2 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 font-heading text-lg font-bold text-brand-ink hover:bg-white/90"
          >
            <Phone className="size-5" aria-hidden="true" />
            {contact.phone}
          </a>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-5 py-14 sm:px-6 lg:py-20">
        {lead && (
          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="tak-details">
            <h2 id="tak-details" className="font-heading text-2xl font-bold text-brand-ink">
              {thankYou.detailsHeading}
            </h2>
            <p className="mb-6 mt-2 text-brand-copy">{thankYou.detailsBody}</p>
            <DetailsForm lead={lead} />
          </section>
        )}

        {hasCalendar && (
          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="tak-cal">
            <h2 id="tak-cal" className="font-heading text-2xl font-bold text-brand-ink">
              {thankYou.calHeading}
            </h2>
            <p className="mb-6 mt-2 text-brand-copy">{thankYou.calBody}</p>
            <CalInline countAsLead={false} prefillName={lead?.name} prefillEmail={lead?.email} />
          </section>
        )}

        <p className="text-center text-sm text-brand-copy">
          <Link to="/" className="font-semibold text-brand-ink underline">
            Tilbage til forsiden
          </Link>
        </p>
      </div>
    </main>
  )
}
