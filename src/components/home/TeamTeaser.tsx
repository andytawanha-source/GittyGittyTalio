import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { teamTeaser } from '@/data/content'
import { team } from '@/data/team'
import { sanityImg } from '@/lib/image'

export function TeamTeaser() {
  return (
    <section className="bg-brand-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionBadge className="mb-5">{teamTeaser.eyebrow}</SectionBadge>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
              {teamTeaser.heading}
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-brand-copy lg:justify-self-end">{teamTeaser.body}</p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {team.map((m) => (
            <li key={m.slug}>
              <Link to={`/team/${m.slug}`} className="group grid grid-cols-[7.5rem_1fr] gap-5 rounded-xl border border-brand-border bg-white p-4 transition-colors hover:border-brand-ink/30 sm:grid-cols-[9rem_1fr]">
                <img
                  src={sanityImg(m.photo, 300)}
                  alt={m.name}
                  width={300}
                  height={400}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-lg object-cover object-top"
                />
                <div className="flex flex-col py-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-copy">{m.role}</p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-brand-ink">{m.name}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-copy">{m.bio}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-semibold text-brand-ink">
                    Mød {m.name.split(' ')[0]}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
