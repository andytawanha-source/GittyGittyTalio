// ---------------------------------------------------------------------------
// Site-wide constants and helpers for the lead pipeline.
//
// Every CTA on the site leads to ONE place: the 3-step form in the home
// hero (anchor #lead). A service can be pre-selected with the `ydelse`
// query parameter, e.g. /?ydelse=bogfoering#lead
// ---------------------------------------------------------------------------

/** Canonical origin. Must match the primary domain in Vercel. */
export const SITE_URL = 'https://www.talio.dk'

export function absoluteUrl(path: string) {
  if (path === '/' || path === '') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/+$/, '')
}

/**
 * Services that can be pre-selected via ?ydelse=<slug>. The first five are
 * the visible step-1 options; the others can only arrive via a preset (a
 * service card or sub page) and are then shown as the chosen service.
 */
export const leadServices = [
  { slug: 'bogfoering', label: 'Bogføring', step1: true },
  { slug: 'regnskab', label: 'Regnskab', step1: true },
  { slug: 'lonadministration', label: 'Lønadministration', step1: true },
  { slug: 'skattesager', label: 'Skattesag', step1: true },
  { slug: 'skift-af-revisor', label: 'Skift af revisor', step1: true },
  { slug: 'raadgivning', label: 'Rådgivning', step1: false },
  { slug: 'bogholder-til-haandvaerkere', label: 'Bogholder til håndværkere', step1: false },
] as const

export type LeadServiceSlug = (typeof leadServices)[number]['slug']

export function serviceLabelFromSlug(slug: string | null | undefined): string | null {
  if (!slug) return null
  return leadServices.find((s) => s.slug === slug)?.label ?? null
}

/** Link target for any "get a free call" CTA. */
export function leadHref(slug?: string) {
  return slug ? `/?ydelse=${encodeURIComponent(slug)}#lead` : '/#lead'
}

/**
 * Scrolls to the lead form on the current page if there is one (home hero,
 * /book-samtale, /kontakt, craftsmen page). Returns false when the page has
 * no form, so the caller can navigate to /#lead instead.
 */
export function scrollToLeadTarget(): boolean {
  if (typeof document === 'undefined') return false
  const el = document.querySelector<HTMLElement>('[data-lead-target]')
  if (!el) return false
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

// NOTE: vercel.json only rewrites known routes to the SPA; every other URL
// gets dist/404.html with a real 404 status. Add new routes/slugs there too.
