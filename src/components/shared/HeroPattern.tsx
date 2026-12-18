/** Talio's hero background: soft glow, fluted vertical stripes and equaliser bars at the bottom. */
export function HeroPattern({ barsClassName = 'h-24 sm:h-32 lg:h-36' }: { barsClassName?: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 500px at 75% 10%, rgba(52,211,153,0.10), transparent 60%), radial-gradient(700px 500px at 0% 0%, rgba(255,255,255,0.05), transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.0) 10px, rgba(0,0,0,0.10) 22px, rgba(255,255,255,0.0) 34px, rgba(255,255,255,0.045) 44px)',
          maskImage: 'linear-gradient(to bottom, black, black 60%, transparent)',
        }}
      />
      <HeroBars className={`absolute inset-x-0 bottom-0 w-full ${barsClassName}`} />
    </div>
  )
}

/** Equaliser-style bars along the bottom edge (deterministic, no randomness between renders). */
export function HeroBars({ className }: { className?: string }) {
  const n = 160
  const bars = Array.from({ length: n }, (_, i) => {
    const t = i / n
    const h =
      0.35 +
      0.25 * Math.sin(i * 0.9) * Math.sin(i * 0.13) +
      0.2 * Math.sin(i * 2.7 + 1) +
      0.2 * Math.abs(Math.sin(t * Math.PI * 3))
    return Math.max(0.12, Math.min(1, h))
  })
  const w = 1600 / n
  return (
    <svg className={className} viewBox="0 0 1600 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="heroBarFill" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#061427" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#0a1c36" stopOpacity="0.7" />
          <stop offset="1" stopColor="#0f2747" stopOpacity="0" />
        </linearGradient>
      </defs>
      {bars.map((h, i) => (
        <rect key={i} x={i * w + w * 0.25} y={100 - h * 100} width={w * 0.5} height={h * 100} fill="url(#heroBarFill)" />
      ))}
    </svg>
  )
}
