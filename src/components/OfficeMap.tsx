import { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
import { contact } from '@/data/content'

const q = encodeURIComponent(`Talio, ${contact.address}`)
const EMBED = `https://maps.google.com/maps?q=${q}&z=15&output=embed`
const LINK = `https://www.google.com/maps/search/?api=1&query=${q}`

/** Google Maps-kort. Indlæses først ved cookie-samtykke eller klik (Google sætter cookies). */
export function OfficeMap() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const check = () => {
      try { if (localStorage.getItem('cookie_consent') === 'accepted') setShow(true) } catch { /* ignore */ }
    }
    check()
    window.addEventListener('talio:cookie-consent-changed', check)
    return () => window.removeEventListener('talio:cookie-consent-changed', check)
  }, [])

  return (
    <div className="mt-8 overflow-hidden rounded-lg border border-white/15">
      {show ? (
        <iframe
          title={`Kort: ${contact.address}`}
          src={EMBED}
          className="block h-56 w-full sm:h-64"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-56 flex-col items-center justify-center gap-3 bg-white/5 px-6 text-center sm:h-64">
          <MapPin className="size-6 text-white/70" aria-hidden="true" />
          <p className="text-sm text-white/75">{contact.address}</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-brand-ink hover:bg-white/90"
          >
            Vis kort
          </button>
          <p className="text-[11px] text-white/45">Kortet hentes fra Google Maps</p>
        </div>
      )}
      <a
        href={LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between bg-white/5 px-4 py-2.5 text-sm font-semibold hover:bg-white/10"
      >
        Åbn i Google Maps <span aria-hidden="true">→</span>
      </a>
    </div>
  )
}
