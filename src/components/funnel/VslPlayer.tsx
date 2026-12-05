import { useRef, useState } from 'react'
import { Play, Volume2, VolumeX } from 'lucide-react'
import { config, hasVsl } from '@/lib/config'
import { trackEvent } from '@/lib/analytics'

/**
 * Video sales letter player. Renders nothing unless an approved Talio video
 * is configured via VITE_VSL_SRC, so the live site never shows a broken
 * player. The video file is only requested after the visitor presses play
 * (preload="none"), keeping the page fast.
 */
export function VslPlayer({ label = 'Se før I booker' }: { label?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const milestones = useRef(new Set<number>())

  if (!hasVsl) return null

  function start() {
    const v = videoRef.current
    if (!v) return
    v.muted = false
    setMuted(false)
    void v.play()
    setStarted(true)
    trackEvent('VideoStart', { video: 'vsl' }, 'vsl')
  }

  function onTimeUpdate() {
    const v = videoRef.current
    if (!v || !v.duration) return
    const pct = (v.currentTime / v.duration) * 100
    for (const m of [25, 50, 75, 95]) {
      if (pct >= m && !milestones.current.has(m)) {
        milestones.current.add(m)
        trackEvent('VideoProgress', { video: 'vsl', percent: m })
      }
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
        {label}
      </span>
      <video
        ref={videoRef}
        className="aspect-video w-full bg-black"
        src={config.vslSrc}
        poster={config.vslPoster || undefined}
        preload="none"
        playsInline
        controls={started}
        onTimeUpdate={onTimeUpdate}
        onVolumeChange={() => setMuted(videoRef.current?.muted ?? false)}
      >
        Jeres browser understøtter ikke video.
      </video>

      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex items-center justify-center bg-brand-ink/30 transition-colors hover:bg-brand-ink/20"
          aria-label="Afspil video med lyd"
        >
          <span className="flex items-center gap-3 rounded-full bg-white px-6 py-4 font-heading font-semibold text-brand-ink shadow-xl transition-transform group-hover:scale-105">
            <Play className="size-5 fill-current" aria-hidden="true" />
            Afspil med lyd
          </span>
        </button>
      )}

      {started && (
        <button
          type="button"
          onClick={() => {
            const v = videoRef.current
            if (v) v.muted = !v.muted
          }}
          className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-black/70 text-white"
          aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}
        >
          {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
        </button>
      )}
    </div>
  )
}
