// ---------------------------------------------------------------------------
// Runtime configuration for the conversion funnel.
//
// Every integration that needs an account, link or key is read from a
// Vite environment variable (set in Vercel → Project → Settings →
// Environment Variables). When a value is missing, the matching component
// degrades gracefully: no broken video player, no fake calendar slots.
//
//   VITE_CAL_LINK              Cal.com booking link, e.g. "talio/gratis-samtale"
//   VITE_CAL_ORIGIN            Optional, defaults to "https://cal.com"
//   VITE_BOOKING_DURATION_MIN  Length of the free call in minutes (shown in UI)
//   VITE_VSL_SRC               URL to an approved Talio marketing video (.mp4)
//   VITE_VSL_POSTER            Poster image for the video
//   VITE_META_PIXEL_ID         Meta (Facebook) Pixel ID – loaded only after consent
// ---------------------------------------------------------------------------

const env = import.meta.env

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export const config = {
  calLink: clean(env.VITE_CAL_LINK).replace(/^https?:\/\/[^/]+\//, ''),
  calOrigin: clean(env.VITE_CAL_ORIGIN) || 'https://cal.com',
  bookingDurationMin: Number.parseInt(clean(env.VITE_BOOKING_DURATION_MIN), 10) || null,
  vslSrc: clean(env.VITE_VSL_SRC),
  vslPoster: clean(env.VITE_VSL_POSTER),
  metaPixelId: clean(env.VITE_META_PIXEL_ID),
  timeZone: 'Europe/Copenhagen',
}

export const hasCalendar = config.calLink.length > 0
export const hasVsl = config.vslSrc.length > 0
export const hasMetaPixel = /^\d{6,20}$/.test(config.metaPixelId)
