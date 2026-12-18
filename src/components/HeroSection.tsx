import { CheckCircle2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { LeadForm } from '@/components/funnel/LeadForm'
import { hero } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'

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
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img src={VIDEO.poster} alt="" fetchPriority="high" className="size-full object-cover" />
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
          >
            <source src={VIDEO.webm} type="video/webm" />
            <source src={VIDEO.mp4} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-[#0D2042]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D2042]/80 via-[#0D2042]/30 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-10 sm:px-6 md:pt-16 lg:min-h-[86vh] lg:grid-cols-12 lg:gap-16 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-7">
          <SectionBadge className="mb-6 text-white/75">{hero.eyebrow}</SectionBadge>
          <h1 className="font-heading text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{hero.sub}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {hero.credentials.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[13px] font-semibold text-white backdrop-blur-sm">
                <CheckCircle2 className="size-3.5 text-emerald-400" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>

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

        <div id="lead" className="w-full scroll-mt-24 lg:col-span-5">
          <LeadForm source="home_hero" className="text-brand-ink shadow-[0_30px_70px_-20px_rgba(4,14,30,0.6)]" />
        </div>
      </div>
    </section>
  )
}
