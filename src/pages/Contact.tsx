import { FinalCtaSection } from '@/components/FinalCtaSection'
import { useSeo } from '@/lib/seo'

export function Contact() {
  useSeo({
    title: 'Kontakt Talio — Book en gratis samtale',
    description:
      'Kontakt Talio på telefon, e-mail eller via formularen. Vi svarer inden for 24 timer og tilbyder en gratis, uforpligtende samtale.',
    canonical: 'https://talio.dk/kontakt',
  })

  return (
    <main>
      <FinalCtaSection source="contact_page" id="kontakt" />
    </main>
  )
}
