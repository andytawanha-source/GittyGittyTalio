import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { SectionBadge } from '@/components/shared/page-primitives'
import { HeroPattern } from '@/components/shared/HeroPattern'
import { blogPage } from '@/data/content'
import { articles } from '@/data/blog'
import { useSeo } from '@/lib/seo'

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' })

export function Blog() {
  useSeo({
    title: 'Blog om bogføring, moms og regnskab | Talio',
    description: 'Praktiske råd om bogføring, moms, regnskab og økonomistyring til selvstændige og små virksomheder.',
    canonical: '/blog',
  })
  const [first, ...rest] = articles

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <HeroPattern barsClassName="h-14 sm:h-20" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <SectionBadge className="text-white/70">{blogPage.eyebrow}</SectionBadge>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{blogPage.heading}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{blogPage.body}</p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {first && (
            <Link
              to={`/blog/${first.slug}`}
              className="group grid overflow-hidden rounded-2xl ring-1 ring-brand-border transition-shadow hover:shadow-xl lg:grid-cols-2"
            >
              <div className="relative isolate flex min-h-56 items-end overflow-hidden bg-brand-navy p-8">
                <HeroPattern barsClassName="h-16" />
                <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-bold text-brand-ink">{first.category}</span>
              </div>
              <div className="flex flex-col p-8 lg:p-10">
                <p className="text-sm text-brand-copy">{formatDate(first.date)} · {first.readMinutes} min. læsning</p>
                <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-brand-ink sm:text-3xl">{first.title}</h2>
                <p className="mt-3 text-brand-copy">{first.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-ink">
                  Læs artiklen <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}

          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <li key={a.slug}>
                <Link
                  to={`/blog/${a.slug}`}
                  className="group flex h-full flex-col rounded-2xl p-6 ring-1 ring-brand-border transition-shadow hover:shadow-lg"
                >
                  <span className="self-start rounded-full bg-brand-surface px-3 py-1 text-xs font-semibold text-brand-copy">{a.category}</span>
                  <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-brand-ink">{a.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-copy">{a.description}</p>
                  <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-brand-copy">
                      <Clock className="size-3.5" aria-hidden="true" /> {a.readMinutes} min.
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                      Læs <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
