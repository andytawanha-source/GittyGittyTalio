import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { hero } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'
import { phoneHref } from '@/data/content'
import { trackEvent } from '@/lib/analytics'

// Background loop cut from Talio's own footage (public/video/).
const VIDEO = { mp4: '/video/hero.mp4', webm: '/video/hero.webm', poster: '/video/hero-poster.jpg' }

/** No autoplay for "reduce motion" or data-saver visitors – they see the poster. */
function useCanPlayVideo() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    const update = () => setOk(!reduce.matches && !saveData)
    update()
    reduce.addEventListener('change', update)
    return () => reduce.removeEventListener('change', update)
  }, [])
  return ok
}

export function HeroSection() {
  const play = useCanPlayVideo()
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (play) videoRef.current?.play().catch(() => undefined)
  }, [play])

  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      {/* Background: fluted vertical stripes + soft glow + equaliser bars at the bottom */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(900px 500px at 75% 10%, rgba(52,211,153,0.10), transparent 60%), radial-gradient(700px 500px at 0% 0%, rgba(255,255,255,0.05), transparent 60%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.0) 10px, rgba(0,0,0,0.10) 22px, rgba(255,255,255,0.0) 34px, rgba(255,255,255,0.045) 44px)',
            maskImage: 'linear-gradient(to bottom, black, black 60%, transparent)',
          }}
        />
        <HeroBars className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-32 lg:h-36" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-28 pt-10 sm:px-6 md:pt-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-36 lg:pt-16">
        <div className="lg:col-span-7">
          <SectionBadge className="mb-5 text-white/75">{hero.eyebrow}</SectionBadge>
          <h1 className="font-heading text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{hero.sub}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {hero.credentials.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[13px] font-semibold text-white backdrop-blur-sm">
                <CheckCircle2 className="size-3.5 text-emerald-400" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#kontakt"
              onClick={() => trackEvent('CTAClick', { placement: 'hero' })}
              className="group inline-flex items-center gap-6 rounded-md bg-emerald-300 px-5 py-3.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-emerald-200"
            >
              Book gratis samtale
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={phoneHref}
              onClick={() => trackEvent('PhoneClick', { placement: 'hero' })}
              className="group inline-flex items-center gap-6 rounded-md border border-white/60 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Ring til os
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {team.map((m) => (
                <img
                  key={m.slug}
                  src={sanityImg(m.photo, 96)}
                  alt={m.name}
                  width={48}
                  height={48}
                  className="size-12 rounded-full border-2 border-white object-cover object-top"
                />
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold">{hero.trustTitle}</p>
              <p className="text-sm text-white/75">{hero.trustBody}</p>
            </div>
          </div>
        </div>

        {/* Video in a tall frame */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md sm:aspect-[4/5] overflow-hidden rounded-xl bg-brand-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10 lg:max-w-none">
            <img src={VIDEO.poster} alt="Ali Ul-Hassan, indehaver af Talio" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
            {play && (
              <video
                ref={videoRef}
                className="absolute inset-0 size-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={VIDEO.poster}
                disablePictureInPicture
                aria-hidden="true"
              >
                <source src={VIDEO.webm} type="video/webm" />
                <source src={VIDEO.mp4} type="video/mp4" />
              </video>
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white/95 px-3.5 py-2 text-brand-ink shadow-lg backdrop-blur">
              <p className="text-sm font-bold">Ali Ul-Hassan</p>
              <p className="text-xs text-brand-copy">Indehaver · tidligere EY</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Equaliser-style bars along the bottom edge (deterministic, no randomness between renders). */
function HeroBars({ className }: { className?: string }) {
  const n = 160
  const bars = Array.from({ length: n }, (_, i) => {
    const t = i / n
    const h =
      0.35 +
      0.25 * Math.sin(i * 0.9) * Math.sin(i * 0.13) +
      0.2 * Math.sin(i * 2.7 + 1) +
      0.2 * Math.abs(Math.sin(t * Math.PI * 3))
    return Math.max(0.12, Math.min(1, h))
  })
  const w = 1600 / n
  return (
    <svg className={className} viewBox="0 0 1600 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="heroBarFill" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#061427" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#0a1c36" stopOpacity="0.7" />
          <stop offset="1" stopColor="#0f2747" stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars.map((h, i) => (
        <rect key={i} x={i * w + w * 0.25} y={100 - h * 100} width={w * 0.5} height={h * 100} fill="url(#heroBarFill)" />
      ))}
    </svg>
  )
}
