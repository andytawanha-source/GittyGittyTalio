// ---------------------------------------------------------------------------
// Analytics & conversion tracking.
//
// 1. Every event is pushed to `window.dataLayer` (Google Tag Manager style
//    queue). No cookies are set by this — a tag manager would have to be
//    installed and configured separately to do anything with it.
// 2. If VITE_META_PIXEL_ID is configured AND the visitor has accepted
//    cookies in the consent banner, the Meta Pixel is loaded and the funnel
//    events are mirrored to it. Without consent, nothing is sent to Meta.
// 3. Conversion events (Lead, Schedule) are only fired from real success
//    handlers and are de-duplicated per page session with an event ID.
//
// Never pass personally identifiable form values (name, email, phone,
// free text) as event payloads — only non-sensitive metadata.
// ---------------------------------------------------------------------------

import { config, hasMetaPixel } from '@/lib/config'

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue?: unknown[]
  loaded?: boolean
  version?: string
  push?: unknown
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    fbq?: Fbq
    _fbq?: Fbq
  }
}

type Payload = Record<string, string | number | boolean>

// --- Legacy events used by the craftsmen landing page (kept as-is) ---------
export type CraftsLandingEvent =
  | 'crafts_landing_view'
  | 'crafts_cta_hero_click'
  | 'crafts_cta_midpage_click'
  | 'crafts_cta_sticky_click'
  | 'crafts_phone_click'
  | 'crafts_form_start'
  | 'crafts_form_step_complete'
  | 'crafts_form_submit'
  | 'crafts_form_success'
  | 'crafts_form_error'

// --- Funnel events -----------------------------------------------------------
export type FunnelEvent =
  | 'PageView'
  | 'ViewContent'
  | 'CTAClick'
  | 'PhoneClick'
  | 'VideoStart'
  | 'VideoProgress'
  | 'FormStart'
  | 'FormStepComplete'
  | 'FormComplete'
  | 'FormError'
  | 'BookingInitiated'
  | 'Lead'
  | 'Schedule'

const META_STANDARD = new Set<FunnelEvent>(['PageView', 'ViewContent', 'Lead', 'Schedule'])
const ONCE_PER_SESSION = new Set<FunnelEvent>(['Lead', 'Schedule', 'BookingInitiated', 'FormStart', 'VideoStart'])

const fired = new Set<string>()
let lastLegacyEvent: string | null = null

// --- Consent ----------------------------------------------------------------
export function hasMarketingConsent(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem('cookie_consent') === 'accepted'
  } catch {
    return false
  }
}

/**
 * Records an explicit opt-in given somewhere other than the banner (e.g. the
 * unticked checkbox in the lead form) and loads the pixel right away.
 */
export function grantMarketingConsent() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem('cookie_consent', 'accepted')
  } catch {
    // Storage unavailable – consent applies to this page view only.
  }
  window.dispatchEvent(new Event('talio:cookie-consent-changed'))
}

let pixelLoaded = false

function loadMetaPixel() {
  if (pixelLoaded || !hasMetaPixel || !hasMarketingConsent()) return
  pixelLoaded = true

  // Standard Meta Pixel bootstrap (without the inline <noscript> image).
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue!.push(args)
  } as Fbq
  if (!window._fbq) window._fbq = fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  window.fbq('init', config.metaPixelId)
  window.fbq('track', 'PageView')
}

/** Call once at app start; also re-checks when consent changes. */
export function initTracking() {
  if (typeof window === 'undefined') return
  captureAttribution()
  loadMetaPixel()
  window.addEventListener('talio:cookie-consent-changed', loadMetaPixel)
}

// --- Attribution (UTM / click IDs) -------------------------------------------
const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'] as const
const ATTRIBUTION_STORAGE = 'talio_attribution'

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number] | 'landing_page', string>>

/**
 * Stores campaign parameters from the landing URL for the rest of the
 * browser session (sessionStorage, not a cookie) so they can travel with a
 * form submission or calendar booking even after internal navigation.
 * First touch in the session wins.
 */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search)
    // Ad platforms sometimes append parameters after the fragment
    // (e.g. "/#lead?utm_source=facebook&fbclid=…") – read those too.
    const hashQuery = window.location.hash.split('?')[1]
    if (hashQuery) new URLSearchParams(hashQuery).forEach((v, k) => { if (!params.has(k)) params.set(k, v) })
    const found: Attribution = {}
    for (const key of ATTRIBUTION_KEYS) {
      const v = params.get(key)
      if (v) found[key] = v.slice(0, 200)
    }
    if (Object.keys(found).length === 0) return
    if (window.sessionStorage.getItem(ATTRIBUTION_STORAGE)) return
    found.landing_page = window.location.pathname
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE, JSON.stringify(found))
  } catch {
    // Storage unavailable – attribution is best effort.
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE)
    return raw ? (JSON.parse(raw) as Attribution) : {}
  } catch {
    return {}
  }
}

// --- Event API ---------------------------------------------------------------
export function newEventId(event: string) {
  const rand =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`
  return `${event}-${rand}`
}

function readCookie(name: string): string {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
    return m ? decodeURIComponent(m[1]) : ''
  } catch {
    return ''
  }
}

/**
 * Browser identifiers for the server-side Conversions API. Only returned
 * when the visitor has accepted marketing cookies; otherwise empty.
 * `fbc` is rebuilt from a stored fbclid when the _fbc cookie is missing
 * (e.g. the pixel loaded after the click), as Meta recommends.
 */
export function getMetaBrowserIds(): { fbp?: string; fbc?: string } {
  if (!hasMarketingConsent()) return {}
  const fbp = readCookie('_fbp')
  let fbc = readCookie('_fbc')
  const fbclid = getAttribution().fbclid
  if (!fbc && fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`
  return { ...(fbp ? { fbp } : {}), ...(fbc ? { fbc } : {}) }
}

/**
 * Track a funnel event. Returns false if the event was suppressed as a
 * duplicate (for once-per-session conversion events). Pass `eventId` when
 * the same event is also sent server-side (Conversions API), so Meta can
 * de-duplicate the two.
 */
export function trackEvent(
  event: FunnelEvent,
  payload: Payload = {},
  dedupeKey?: string,
  eventIdOverride?: string,
): boolean {
  if (typeof window === 'undefined') return false

  if (ONCE_PER_SESSION.has(event)) {
    const key = `${event}:${dedupeKey ?? ''}`
    if (fired.has(key)) return false
    fired.add(key)
  }

  const eventId = eventIdOverride || newEventId(event)
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event: `talio_${event}`, event_id: eventId, ...payload })

  if (window.fbq && hasMarketingConsent() && event !== 'PageView') {
    if (META_STANDARD.has(event)) window.fbq('track', event, payload, { eventID: eventId })
    else window.fbq('trackCustom', event, payload, { eventID: eventId })
  }
  return true
}

/** SPA route change → PageView (the initial one is sent by the pixel init). */
let firstPageView = true
export function trackPageView(path: string) {
  trackEvent('PageView', { path })
  if (firstPageView) {
    firstPageView = false
    return
  }
  if (window.fbq && hasMarketingConsent()) window.fbq('track', 'PageView')
}

/** Legacy helper used by the craftsmen landing page. */
export function track(event: CraftsLandingEvent, payload?: Payload) {
  if (typeof window === 'undefined') return
  const key = `${event}:${JSON.stringify(payload ?? {})}`
  if (event === 'crafts_landing_view' && lastLegacyEvent === key) return
  lastLegacyEvent = key

  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event, ...payload })

  // Mirror the meaningful ones into the shared funnel events.
  if (event === 'crafts_landing_view') trackEvent('ViewContent', { content_name: 'bogholder-til-haandvaerkere' })
  if (event === 'crafts_form_start') trackEvent('FormStart', { form: 'craftsmen' }, 'craftsmen')
}
