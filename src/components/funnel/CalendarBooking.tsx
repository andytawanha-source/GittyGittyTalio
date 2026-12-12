import { useEffect, useRef, useState } from 'react'
import { CalendarCheck2, Loader2 } from 'lucide-react'
import { config, hasCalendar } from '@/lib/config'
import { getAttribution, trackEvent } from '@/lib/analytics'
import { contact, phoneHref } from '@/data/content'

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean
  ns?: Record<string, CalApi>
  q?: unknown[]
}

declare global {
  interface Window {
    Cal?: CalApi
  }
}

const NAMESPACE = 'talio'

/** Official Cal.com embed bootstrap, written out as a typed function. */
function bootstrapCal() {
  if (window.Cal) return
  const queue = (api: CalApi, args: unknown) => api.q!.push(args)
  const cal = function (...args: unknown[]) {
    const self = window.Cal!
    if (!self.loaded) {
      self.ns = {}
      self.q = self.q || []
      const s = document.createElement('script')
      s.src = `${config.calOrigin.replace('https://cal.com', 'https://app.cal.com')}/embed/embed.js`
      s.async = true
      document.head.appendChild(s)
      self.loaded = true
    }
    if (args[0] === 'init') {
      const api = function (...a: unknown[]) {
        queue(api as CalApi, a)
      } as CalApi
      api.q = []
      const namespace = args[1]
      if (typeof namespace === 'string') {
        self.ns![namespace] = self.ns![namespace] || api
        queue(self.ns![namespace], args)
        queue(self, ['initNamespace', namespace])
      } else queue(self, args)
      return
    }
    queue(self, args)
  } as CalApi
  cal.q = []
  window.Cal = cal
}

/**
 * Inline Cal.com calendar. Only rendered when VITE_CAL_LINK is configured.
 * Availability, the booking and the confirmation e-mail all come from the
 * real Cal.com event type – nothing here is simulated.
 */
export function CalInline({
  prefillMeeting,
  prefillName,
  prefillEmail,
  countAsLead = true,
}: {
  prefillMeeting?: string
  prefillName?: string
  prefillEmail?: string
  /** false on /tak: the lead was already counted when the form was sent. */
  countAsLead?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [booked, setBooked] = useState(false)
  const elementId = 'talio-cal-inline'

  // Lazy-load when the calendar approaches the viewport.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    bootstrapCal()
    const Cal = window.Cal!
    Cal('init', NAMESPACE, { origin: config.calOrigin })

    const attribution = getAttribution()
    const metadata: Record<string, string> = {}
    for (const [k, v] of Object.entries(attribution)) if (v) metadata[`metadata[${k}]`] = v
    if (prefillMeeting) metadata['metadata[samtaleform]'] = prefillMeeting
    const prefill: Record<string, string> = {}
    if (prefillName) prefill.name = prefillName
    if (prefillEmail) prefill.email = prefillEmail

    const api = Cal.ns![NAMESPACE]
    api('inline', {
      elementOrSelector: `#${elementId}`,
      calLink: config.calLink,
      config: { layout: 'month_view', theme: 'light', ...prefill, ...metadata },
    })
    api('ui', {
      theme: 'light',
      hideEventTypeDetails: false,
      layout: 'month_view',
      cssVarsPerTheme: { light: { 'cal-brand': '#0b1f3a' } },
    })
    api('on', { action: 'linkReady', callback: () => setReady(true) })
    const onBooked = () => {
      setBooked(true)
      trackEvent('Schedule', { content_name: 'gratis-samtale' }, 'cal')
      if (countAsLead) trackEvent('Lead', { content_name: 'cal-booking' }, 'cal')
    }
    api('on', { action: 'bookingSuccessfulV2', callback: onBooked })
    api('on', { action: 'bookingSuccessful', callback: onBooked })

    // Booking Initiated = first interaction inside the calendar iframe.
    const onBlur = () => {
      const active = document.activeElement
      if (active instanceof HTMLIFrameElement && containerRef.current?.contains(active)) {
        trackEvent('BookingInitiated', { method: 'cal' }, 'cal')
      }
    }
    window.addEventListener('blur', onBlur)
    // Safety net: if the script is blocked, stop showing the spinner.
    const t = window.setTimeout(() => setReady(true), 8000)
    return () => {
      window.removeEventListener('blur', onBlur)
      window.clearTimeout(t)
    }
  }, [visible, prefillMeeting, prefillName, prefillEmail, countAsLead])

  return (
    <div ref={containerRef} className="relative min-h-[560px] overflow-hidden rounded-xl bg-white">
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-sm text-brand-copy">
          <Loader2 className="size-6 animate-spin" aria-hidden="true" />
          Indlæser kalender…
        </div>
      )}
      <div id={elementId} className="h-full w-full overflow-auto" />
      {booked && (
        <p role="status" className="flex items-center gap-2 border-t border-brand-border bg-emerald-50 px-5 py-3 text-sm text-emerald-800">
          <CalendarCheck2 className="size-4" aria-hidden="true" />
          Tak! Jeres samtale er booket – bekræftelsen er sendt til jeres e-mail.
        </p>
      )}
      <noscript>
        Kalenderen kræver JavaScript. Ring til os på {contact.phone}.
      </noscript>
    </div>
  )
}

export function CalendarBooking({ fallback }: { fallback: React.ReactNode }) {
  if (!hasCalendar) return <>{fallback}</>
  return (
    <div>
      <CalInline />
      <p className="mt-3 text-center text-xs text-white/60">
        Tidszone: {config.timeZone} (kan ændres i kalenderen). Problemer med kalenderen?{' '}
        <a href={phoneHref} className="underline hover:text-white">
          Ring {contact.phone}
        </a>
      </p>
    </div>
  )
}
