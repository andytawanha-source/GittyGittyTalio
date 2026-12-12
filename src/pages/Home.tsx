import { HeroSection } from '@/components/HeroSection'
import {
  AudienceTabs,
  BeforeAfter,
  GettingStarted,
  HomeFaq,
  HomeFinalCta,
  ServiceCards,
  SocialProof,
  SystemsBar,
} from '@/components/home/HomeSections'
import { TeamTeaser } from '@/components/home/TeamTeaser'
import { funnel } from '@/data/content'
import { useJsonLd, useSeo, talioOrganization } from '@/lib/seo'

export function Home() {
  useSeo({
    title: 'Revisor & bogholder til din virksomhed | Talio – Rødovre/København',
    description:
      'Få styr på bogføring, regnskab og løn med din egen faste revisor. Gratis, uforpligtende samtale – svar inden for 24 timer. Vi arbejder i e-conomic, Dinero, Billy og Uniconta.',
    canonical: '/',
  })

  useJsonLd('home', [
    { '@context': 'https://schema.org', ...talioOrganization, '@type': 'AccountingService' },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: funnel.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ])

  return (
    <main>
      <HeroSection />
      <SystemsBar />
      <ServiceCards />
      <AudienceTabs />
      <BeforeAfter />
      <GettingStarted />
      <TeamTeaser />
      <SocialProof />
      <HomeFaq />
      <HomeFinalCta />
    </main>
  )
}
