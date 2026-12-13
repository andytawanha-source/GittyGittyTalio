import { keyFigures, systems } from '@/data/content'

export function KeyFigures() {
  return (
    <section aria-label="Nøgletal" className="bg-brand-surface pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 border-b-2 border-brand-ink bg-white lg:grid-cols-4">
          {keyFigures.map((f, i) => (
            <div
              key={f.label}
              className={
                'border-brand-border px-5 py-6 sm:px-7 sm:py-8 ' +
                (i % 2 === 0 ? 'border-r ' : 'lg:border-r ') +
                (i < 2 ? 'border-b lg:border-b-0 ' : '') +
                (i === 3 ? 'lg:border-r-0' : '')
              }
            >
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-heading text-3xl font-bold text-brand-ink sm:text-4xl">{f.value}</span>
                <span className="mt-2 block text-sm leading-snug text-brand-copy">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 text-center">
          <p className="text-sm text-brand-copy">{systems.heading}</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {systems.items.map((name) => (
              <li
                key={name}
                className="flex items-center gap-2.5 rounded-lg border border-brand-border bg-white px-5 py-3 font-heading text-base font-semibold text-brand-ink"
              >
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded bg-brand-ink text-[11px] font-bold uppercase text-white"
                >
                  {name[0]}
                </span>
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-brand-copy/80">{systems.note}</p>
        </div>
      </div>
    </section>
  )
}
