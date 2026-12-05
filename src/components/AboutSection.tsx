import { Link } from 'react-router-dom'
import { ArrowRight, Cloud, Tag, User, Zap, type LucideIcon } from 'lucide-react'
import { whyTalio } from '@/data/content'
import { sanityImg } from '@/lib/image'

const icons: Record<string, LucideIcon> = { user: User, zap: Zap, tag: Tag, cloud: Cloud }

export function AboutSection() {
  return (
    <section className="bg-brand-navy py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <img
          src={sanityImg(whyTalio.image, 1000)}
          alt={whyTalio.imageAlt}
          width={1000}
          height={667}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-[4/5]"
        />

        <div>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            {whyTalio.eyebrow}
          </span>
          <h2 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{whyTalio.heading}</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/75">{whyTalio.body}</p>

          <ul className="mt-10 grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">
            {whyTalio.points.map((p) => {
              const Icon = icons[p.icon] ?? User
              return (
                <li key={p.title} className="border-b border-r border-white/15 p-6">
                  <Icon className="mb-4 size-5 text-white/80" aria-hidden="true" />
                  <h3 className="font-heading font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{p.body}</p>
                </li>
              )
            })}
          </ul>

          <Link to={whyTalio.link} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline">
            {whyTalio.linkLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
