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
//   VITE_HERO_VIDEO_MP4        Home hero background video (H.264 MP4), e.g. /video/hero.mp4
//   VITE_HERO_VIDEO_WEBM       Optional VP9/AV1 WebM version (smaller), e.g. /video/hero.webm
//   VITE_HERO_POSTER           Still image shown before/instead of the video, e.g. /video/hero-poster.jpg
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
  heroVideoMp4: clean(env.VITE_HERO_VIDEO_MP4),
  heroVideoWebm: clean(env.VITE_HERO_VIDEO_WEBM),
  heroPoster: clean(env.VITE_HERO_POSTER),
  timeZone: 'Europe/Copenhagen',
}

export const hasCalendar = config.calLink.length > 0
export const hasVsl = config.vslSrc.length > 0
export const hasMetaPixel = /^\d{6,20}$/.test(config.metaPixelId)
export const hasHeroVideo = config.heroVideoMp4.length > 0 || config.heroVideoWebm.length > 0
