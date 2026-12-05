import { HeroSection } from '@/components/HeroSection'
import { KeyFigures } from '@/components/home/KeyFigures'
import { ServicesSection } from '@/components/ServicesSection'
import { IndustrySection } from '@/components/home/IndustrySection'
import { AboutSection } from '@/components/AboutSection'
import { TeamTeaser } from '@/components/home/TeamTeaser'
import { FinalCtaSection } from '@/components/FinalCtaSection'
import { useSeo } from '@/lib/seo'

export function Home() {
  useSeo({
    title: 'Talio — Regnskab & Rådgivning i København',
    description:
      'Talio leverer bogføring, regnskab, rådgivning, lønadministration og skattesager til danske virksomheder. Book en gratis, uforpligtende samtale.',
    canonical: 'https://talio.dk/',
  })

  return (
    <main>
      <HeroSection />
      <KeyFigures />
      <ServicesSection />
      <IndustrySection />
      <AboutSection />
      <TeamTeaser />
      <FinalCtaSection />
    </main>
  )
}
