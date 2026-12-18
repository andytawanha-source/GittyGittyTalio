import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, MessageCircle, Phone, ShieldCheck, UserRound, Laptop, FileSearch } from 'lucide-react'
import { LeadForm } from '@/components/funnel/LeadForm'
import { openCookieSettings } from '@/components/ConsentBanner'
import { contact, phoneHref, systems } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'
import { getAttribution, trackEvent } from '@/lib/analytics'

// ---------------------------------------------------------------------------
// /start: landing page for paid social traffic. No main menu, so there are no
// exits. The headline follows the ad the visitor clicked (?v=… or utm_content)
// so the page continues the promise from the ad.
// ---------------------------------------------------------------------------

type Angle = 'moms' | 'penge' | 'investering' | 'default'

const ANGLES: Record<Angle, { h1: string; sub: string }> = {
  moms: {
    h1: 'Momsfristen nærmer sig. Er jeres bogføring klar?',
    sub: 'Vi gennemgår jeres bogføring og indberetter momsen korrekt og til tiden, så I undgår bøder, renter og et brev fra Skattestyrelsen.',
  },
  penge: {
    h1: 'Små fejl i bogføringen koster dyrt',
    sub: 'Forkert moms, glemte fradrag og sene indberetninger er penge ud ad vinduet. Vi finder fejlene, før Skattestyrelsen gør.',
  },
  investering: {
    h1: 'En god revisor er en investering, ikke en udgift',
    sub: 'Få en fast revisor, der kender jeres tal og rådgiver jer løbende, ikke kun når årsregnskabet skal laves.',
  },
  default: {
    h1: 'Jeres faste revisor, med erfaring fra EY',
    sub: 'Bogføring, moms, løn og årsregnskab, korrekt og til tiden. Så I kan bruge tiden på forretningen.',
  },
}

function detectAngle(): Angle {
  const q = new URLSearchParams(window.location.search)
  const a = getAttribution() as Record<string, string | undefined>
  const hay = [q.get('v'), q.get('utm_content'), a.utm_content, q.get('utm_campaign')].filter(Boolean).join(' ').toLowerCase()
  if (/moms/.test(hay)) return 'moms'
  if (/penge|vindue/.test(hay)) return 'penge'
  if (/invest|tjener/.test(hay)) return 'investering'
  return 'default'
}

const PROOF = ['Erfaring fra EY', 'Svar inden for 24 timer', 'Fast kontaktperson']

const STEPS = [
  { icon: FileSearch, title: 'Udfyld formularen', body: 'Det tager under et minut. Fortæl kort, hvad I har brug for hjælp til.' },
  { icon: Phone, title: 'Vi ringer jer op', body: 'Inden for 24 timer på hverdage ringer en af vores revisorer, så I kan tale om jeres situation.' },
  { icon: MessageCircle, title: 'Gratis gennemgang', body: 'Vi ser på jeres nuværende bogføring og proces, og I får et konkret bud. Helt uforpligtende.' },
]

const WHY = [
  { icon: UserRound, title: 'Én fast revisor', body: 'I taler med den samme person hver gang. Ingen callcenter, ingen ventetid.' },
  { icon: ShieldCheck, title: 'Erfaring fra store revisionshuse', body: 'Ali har erfaring fra bl.a. EY. I får samme faglighed, med personlig betjening.' },
  { icon: Laptop, title: '100 % digitalt', body: 'Bilag, rapporter og møder klares online. I behøver ikke skifte bogføringssystem.' },
  { icon: Clock, title: 'Styr på fristerne', body: 'Moms, løn og årsregnskab bliver indberettet korrekt og til tiden.' },
]

const FAQ = [
  {
    q: 'Hvad koster det?',
    a: 'Den første samtale og gennemgang er gratis. Bagefter får I et konkret prisoverslag, der passer til jeres virksomhed, før vi går i gang.',
  },
  {
    q: 'Skal vi skifte bogføringssystem?',
    a: 'Nej. Vi arbejder i e-conomic, Dinero, Billy, Uniconta og andre systemer. I fortsætter, som I plejer.',
  },
  {
    q: 'Vi har allerede en revisor. Kan vi skifte midt i året?',
    a: 'Ja. Vi hjælper med hele skiftet, også overdragelsen fra jeres nuværende revisor.',
  },
  {
    q: 'Hvor hurtigt hører vi fra jer?',
    a: 'Vi vender tilbage inden for 24 timer på hverdage, typisk samme dag.',
  },
]

function scrollToForm() {
  document.getElementById('lead')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function AdLanding() {
  const angle = useMemo(detectAngle, [])
  const copy = ANGLES[angle]
  const ali = team[0]

  useEffect(() => {
    document.title = 'Talio | Book en gratis gennemgang med en revisor'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    return () => robots.remove()
  }, [])

  const source = `ad_landing_${angle}`

  return (
    <div className="bg-white text-brand-ink">
      {/* Minimal header: logo and phone only */}
      <header className="sticky top-0 z-40 border-b border-brand-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <img src="/logo.svg" alt="Talio – Regnskab & Rådgivning" className="h-9 w-auto" />
          <a
            href={phoneHref}
            onClick={() => trackEvent('PhoneClick', { placement: source })}
            className="inline-flex items-center gap-2 rounded-md border border-brand-border px-3 py-2 text-sm font-semibold"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{contact.phone}</span>
            <span className="sm:hidden">Ring</span>
          </a>
        </div>
      </header>

      {/* Hero + form */}
      <section className="bg-brand-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-8 lg:grid-cols-12 lg:gap-14 lg:py-14">
          <div className="lg:col-span-6 lg:pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-copy">Revisor i København</p>
            <h1 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-tight sm:text-5xl">{copy.h1}</h1>
            <p className="mt-3 text-base leading-relaxed text-brand-copy sm:text-[17px]">{copy.sub}</p>

            <ul className="mt-5 space-y-2">
              {PROOF.map((p) => (
                <li key={p} className="flex items-center gap-2.5 font-semibold">
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            {/* Ali: the person they will talk to */}
            <figure className="mt-6 flex items-center gap-4 rounded-xl border border-brand-border bg-white p-4">
              <img
                src={sanityImg(ali.photo, 160)}
                alt={ali.name}
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full object-cover object-top"
              />
              <div>
                <blockquote className="text-sm leading-snug text-brand-copy">"I får én fast revisor, der kender jeres tal, og som tager telefonen."</blockquote>
                <figcaption className="mt-1.5 text-sm font-semibold">
                  {ali.name} <span className="font-normal text-brand-copy">· Indehaver, tidligere EY</span>
                </figcaption>
              </div>
            </figure>
          </div>

          <div id="lead" className="scroll-mt-20 lg:col-span-6">
            <p className="mb-3 text-center text-sm font-semibold text-brand-ink lg:text-left">
              Book en gratis og uforpligtende gennemgang
            </p>
            <LeadForm source={source} className="shadow-[0_24px_60px_-24px_rgba(4,14,30,0.35)]" />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-heading text-3xl font-bold tracking-tight">Sådan foregår det</h2>
          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-brand-border p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-brand-ink text-sm font-bold text-white">{i + 1}</span>
                  <s.icon className="size-5 text-brand-copy" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-brand-copy">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Talio */}
      <section className="bg-brand-navy py-14 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-heading text-3xl font-bold tracking-tight">Hvorfor vælge Talio?</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WHY.map((w) => (
              <li key={w.title} className="flex gap-4 rounded-xl border border-white/15 p-6">
                <w.icon className="size-6 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-lg font-bold">{w.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/75">{w.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-center text-sm text-white/70">{systems.heading}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {systems.items.map((name) => (
              <li key={name} className="flex h-14 w-36 items-center justify-center rounded-lg bg-white px-5">
                <img src={`/logos/${name.toLowerCase()}.svg`} alt={name} loading="lazy" className="h-6 w-auto max-w-[6.5rem] object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-heading text-3xl font-bold tracking-tight">Ofte stillede spørgsmål</h2>
          <div className="mt-6 divide-y divide-brand-border border-y border-brand-border">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="text-xl text-brand-copy transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-copy">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-brand-surface p-6 text-center">
            <p className="font-heading text-xl font-bold">Klar til at få styr på økonomien?</p>
            <p className="mt-1 text-brand-copy">Det tager under et minut, og det er gratis.</p>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand-ink px-5 py-3 font-semibold text-white hover:bg-brand-navy"
            >
              Book gratis gennemgang <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="border-t border-brand-border pt-6 pb-28 text-center text-xs text-brand-copy lg:pb-8">
        <p>
          {contact.legalName} · CVR {contact.cvr} · {contact.address}
        </p>
        <p className="mt-2 space-x-3">
          <Link to="/privatlivspolitik" className="underline">Privatlivspolitik</Link>
          <button type="button" onClick={openCookieSettings} className="underline">Cookie-indstillinger</button>
          <Link to="/" className="underline">Til talio.dk</Link>
        </p>
      </footer>

      {/* Sticky CTA on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-border bg-white/95 p-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={scrollToForm}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-ink py-3.5 font-semibold text-white"
        >
          Book gratis gennemgang <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
