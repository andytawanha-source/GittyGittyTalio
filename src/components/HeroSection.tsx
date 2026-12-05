import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ctaButtonClasses } from '@/components/shared/page-classes'
import { SectionBadge } from '@/components/shared/page-primitives'
import { hero, bookingPath } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg, sanitySrcSet } from '@/lib/image'
import { trackEvent } from '@/lib/analytics'

export function HeroSection() {
  return (
    <section className="bg-brand-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <SectionBadge className="mb-6">{hero.eyebrow}</SectionBadge>
          <h1 className="font-heading text-[2.6rem] font-bold leading-[1.05] tracking-tight text-brand-ink sm:text-6xl lg:text-[4.25rem]">
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-copy">{hero.sub}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to={bookingPath}
              onClick={() => trackEvent('CTAClick', { placement: 'hero_primary' })}
              className={ctaButtonClasses.primary}
            >
              {hero.cta1}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/services" className={ctaButtonClasses.secondary}>
              {hero.cta2}
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4">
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
              <p className="text-sm font-semibold text-brand-ink">{hero.trustTitle}</p>
              <p className="text-sm text-brand-copy">{hero.trustBody}</p>
            </div>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <img
            src={sanityImg(hero.image, 800)}
            srcSet={sanitySrcSet(hero.image, [480, 720, 960])}
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
            alt={hero.imageAlt}
            width={1086}
            height={1448}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-xl object-cover shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 rounded-b-xl bg-gradient-to-t from-brand-ink/85 to-transparent px-5 pb-5 pt-16 text-white">
            <span>
              <span className="block font-heading font-semibold">{hero.imageCaptionName}</span>
              <span className="block text-sm text-white/75">{hero.imageCaptionBody}</span>
            </span>
            <span className="text-sm text-white/75">{hero.imageCaptionRole}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
