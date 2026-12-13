import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { industries } from '@/data/content'
import { sanityImg } from '@/lib/image'
import { cn } from '@/lib/utils'

export function IndustrySection() {
  const [active, setActive] = useState(0)
  const item = industries.items[active]

  return (
    <section className="bg-brand-surface py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <SectionBadge className="mb-5">{industries.eyebrow}</SectionBadge>
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
            {industries.heading}
          </h2>
          <p className="mt-5 leading-relaxed text-brand-copy">{industries.body}</p>

          <div role="tablist" aria-label="Brancher" className="mt-10 border-t border-brand-border">
            {industries.items.map((it, i) => (
              <button
                key={it.title}
                id={`industry-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls="industry-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'flex w-full items-center justify-between border-b border-brand-border py-4 pl-4 pr-2 text-left font-heading text-base font-semibold transition-colors sm:text-lg',
                  active === i
                    ? 'border-l-2 border-l-brand-ink bg-white text-brand-ink'
                    : 'border-l-2 border-l-transparent text-brand-ink/55 hover:text-brand-ink',
                )}
              >
                {it.title}
                <ArrowRight className={cn('size-4 shrink-0', active === i ? 'opacity-100' : 'opacity-0')} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${active}`} className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-brand-border bg-white">
            <img
              key={item.image}
              src={sanityImg(item.image, 1000)}
              alt=""
              width={1000}
              height={560}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-7 lg:p-9">
              <h3 className="font-heading text-2xl font-bold text-brand-ink">{item.heading}</h3>
              <p className="mt-3 leading-relaxed text-brand-copy">{item.body}</p>
              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {item.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-brand-ink">
                    <Check className="size-4 shrink-0 text-brand-ink" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link to={item.link} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
                {item.linkLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
