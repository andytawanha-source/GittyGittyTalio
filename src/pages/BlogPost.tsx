import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Lightbulb } from 'lucide-react'
import { HeroPattern } from '@/components/shared/HeroPattern'
import { articles, getArticle, type Block } from '@/data/blog'
import { getServiceBySlug } from '@/data/services'
import { useSeo } from '@/lib/seo'
import { formatDate } from '@/pages/Blog'

function renderBlock(b: Block, i: number) {
  switch (b.t) {
    case 'h2':
      return <h2 key={i} className="mt-10 font-heading text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">{b.text}</h2>
    case 'p':
      return <p key={i} className="mt-4 text-[17px] leading-relaxed text-brand-copy">{b.text}</p>
    case 'ul':
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-brand-copy marker:text-emerald-600">
          {b.items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      )
    case 'ol':
      return (
        <ol key={i} className="mt-4 list-decimal space-y-2.5 pl-6 text-[17px] leading-relaxed text-brand-copy marker:font-bold marker:text-brand-ink">
          {b.items.map((x) => <li key={x}>{x}</li>)}
        </ol>
      )
    case 'tip':
      return (
        <aside key={i} className="mt-8 flex gap-4 rounded-xl border-l-4 border-emerald-400 bg-emerald-50 p-5">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-heading font-bold text-brand-ink">{b.title}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-brand-copy">{b.text}</p>
          </div>
        </aside>
      )
  }
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const a = slug ? getArticle(slug) : undefined
  useSeo({
    title: a ? `${a.title} | Talio` : 'Artikel | Talio',
    description: a?.description ?? '',
    canonical: a ? `/blog/${a.slug}` : '/blog',
    ogType: 'article',
  })
  if (!a) return <Navigate to="/404" replace />
  const service = a.related ? getServiceBySlug(a.related) : undefined
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3)

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <HeroPattern barsClassName="h-14 sm:h-20" />
        <div className="mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-6 lg:pb-24 lg:pt-12">
          <nav aria-label="Brødkrumme" className="flex items-center gap-1.5 text-xs text-white/60">
            <Link to="/" className="hover:text-white">Forside</Link>
            <ChevronRight className="size-3" aria-hidden="true" />
            <Link to="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <span className="mt-8 inline-block rounded-full bg-emerald-300 px-3 py-1 text-xs font-bold text-brand-ink">{a.category}</span>
          <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{a.description}</p>
          <p className="mt-6 text-sm text-white/60">Talio · {formatDate(a.date)} · {a.readMinutes} min. læsning</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-6 lg:py-16">
        {a.body.map(renderBlock)}

        <div className="mt-14 rounded-2xl bg-brand-navy p-8 text-white">
          <p className="font-heading text-2xl font-bold">Vil du have hjælp til det her?</p>
          <p className="mt-2 text-white/75">
            Book en gratis og uforpligtende samtale. Vi svarer inden for 24 timer.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/book-samtale" className="inline-flex items-center gap-2 rounded-md bg-emerald-300 px-5 py-3 text-sm font-semibold text-brand-ink hover:bg-emerald-200">
              Book gratis samtale <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            {service && (
              <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10">
                Læs om {service.title.toLowerCase()}
              </Link>
            )}
          </div>
        </div>

        <Link to="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Alle artikler
        </Link>
      </article>

      <section className="bg-brand-surface py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-brand-ink">Læs også</h2>
          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link to={`/blog/${m.slug}`} className="group flex h-full flex-col rounded-xl bg-white p-6 ring-1 ring-brand-border hover:shadow-lg">
                  <span className="text-xs font-semibold text-brand-copy">{m.category}</span>
                  <span className="mt-2 font-heading text-lg font-bold leading-snug text-brand-ink">{m.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-ink">
                    Læs <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
