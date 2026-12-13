import { SectionBadge } from '@/components/shared/page-primitives'
import { LeadForm } from '@/components/funnel/LeadForm'
import { hero } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'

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

        <div id="lead" className="w-full scroll-mt-24 lg:col-span-5">
          <LeadForm source="home_hero" className="border border-brand-border shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)]" />
        </div>
      </div>
    </section>
  )
}
