import { keyFigures, systems } from '@/data/content'

export function KeyFigures() {
  return (
    <section aria-label="Nøgletal" className="bg-brand-surface pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Glidende bånd med nøgletal */}
        <div
          className="-mx-5 overflow-hidden border-b-2 border-brand-ink bg-white sm:-mx-6 lg:mx-0"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
        >
          <dl className="talio-marquee flex w-max">
            {[...keyFigures, ...keyFigures, ...keyFigures, ...keyFigures].map((f, i) => (
              <div
                key={i}
                aria-hidden={i >= keyFigures.length || undefined}
                className="w-56 shrink-0 border-r border-brand-border px-6 py-6 lg:w-80 lg:px-8 lg:py-8"
              >
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-heading text-3xl font-bold text-brand-ink lg:text-4xl">{f.value}</span>
                  <span className="mt-2 block text-sm leading-snug text-brand-copy">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 text-center">
          <p className="text-sm text-brand-copy">{systems.heading}</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {systems.items.map((name) => (
              <li
                key={name}
                className="flex h-16 w-40 items-center justify-center rounded-lg border border-brand-border bg-white px-6"
              >
                <img
                  src={`/logos/${name.toLowerCase()}.svg`}
                  alt={name}
                  width={120}
                  height={28}
                  loading="lazy"
                  className="h-7 w-auto max-w-[7.5rem] object-contain"
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-brand-copy/80">{systems.note}</p>
        </div>
      </div>
    </section>
  )
}
