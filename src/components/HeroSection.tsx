import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { LeadForm } from '@/components/funnel/LeadForm'
import { hero } from '@/data/content'
import { config, hasHeroVideo } from '@/lib/config'
import { sanityImg, sanitySrcSet } from '@/lib/image'

/**
 * Plays the background video only where it makes sense: tablet/desktop,
 * no "reduce motion" and no data-saver. Phones get the poster image, which
 * keeps the mobile hero fast (LCP) and saves the visitor's data.
 */
function useShouldPlayVideo() {
  const [play, setPlay] = useState(false)
  useEffect(() => {
    if (!hasHeroVideo) return
    const wide = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    const update = () => setPlay(wide.matches && !reduce.matches && !saveData)
    update()
    wide.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])
  return play
}

function HeroBackground() {
  const play = useShouldPlayVideo()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Some browsers ignore the autoplay attribute after hydration.
    if (play) videoRef.current?.play().catch(() => undefined)
  }, [play])

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {config.heroPoster ? (
        <img src={config.heroPoster} alt="" fetchPriority="high" className="size-full object-cover" />
      ) : (
        <img
          src={sanityImg(hero.image, 1600, 70)}
          srcSet={sanitySrcSet(hero.image, [768, 1280, 1920])}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="size-full object-cover object-[70%_30%]"
        />
      )}
      {play && (
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={config.heroPoster || undefined}
          disablePictureInPicture
          disableRemotePlayback
        >
          {config.heroVideoWebm && <source src={config.heroVideoWebm} type="video/webm" />}
          {config.heroVideoMp4 && <source src={config.heroVideoMp4} type="video/mp4" />}
        </video>
      )}
      {/* Navy overlay (#0D2042) so the text always stands out */}
      <div className="absolute inset-0 bg-[#0D2042]/[0.66]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D2042]/70 via-[#0D2042]/20 to-transparent" />
    </div>
  )
}

export function HeroSection() {
  const [params] = useSearchParams()
  const preset = params.get('ydelse')

  return (
    <section className="relative isolate flex min-h-[100svh] items-center text-white lg:min-h-[92vh]">
      <HeroBackground />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 px-5 pb-14 pt-24 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-28">
        <div className="lg:col-span-7">
          <p className="mb-4 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/75 sm:inline-flex">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 className="max-w-2xl font-heading text-[2rem] font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl lg:text-[3.6rem]">
            {hero.heading}
          </h1>
          <p className="mt-4 text-base font-medium text-white/85 sm:mt-6 sm:text-xl">{hero.sub}</p>
          <ul className="mt-8 hidden gap-3 sm:grid sm:grid-cols-2 lg:max-w-xl">
            {hero.trustPoints.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15px] font-medium text-white/90">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-400" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop: the whole hero fits the screen, so #lead scrolls to the very
            top (huge scroll margin, clamped to 0). Mobile: lands on the card. */}
        <div id="lead" data-lead-target className="w-full scroll-mt-20 lg:col-span-5 lg:scroll-mt-[100vh]">
          <LeadForm source="home_hero" preset={preset} />
        </div>
      </div>
    </section>
  )
}
