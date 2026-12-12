import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CookieBanner } from '@/components/ConsentBanner'
import { Home } from '@/pages/Home'
import { Services } from '@/pages/Services'
import { ServiceDetail } from '@/pages/ServiceDetail'
import { CraftsmenLanding } from '@/pages/CraftsmenLanding'
import { About } from '@/pages/About'
import { Team } from '@/pages/Team'
import { Blog } from '@/pages/Blog'
import { Contact } from '@/pages/Contact'
import { Privacy } from '@/pages/Privacy'
import { Terms } from '@/pages/Terms'
import { Cookies } from '@/pages/Cookies'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { BookSamtale } from '@/pages/BookSamtale'
import { ThankYou } from '@/pages/ThankYou'
import { MobileCtaBar } from '@/components/MobileCtaBar'
import { trackPageView } from '@/lib/analytics'
import { setDefaultHead } from '@/lib/seo'

function RouteEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    setDefaultHead(pathname)
    trackPageView(pathname)
  }, [pathname])

  // Scroll: to the #anchor if there is one (also on repeated clicks on the
  // same /?ydelse=…#lead link), otherwise to the top on a new page.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    const tick = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: tries === 0 && key === 'default' ? 'auto' : 'smooth', block: 'start' })
      else if (tries++ < 20) window.setTimeout(tick, 50)
    }
    tick()
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/bogholder-til-haandvaerkere" element={<CraftsmenLanding />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/om-os" element={<About />} />
        <Route path="/team/:slug" element={<Team />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/book-samtale" element={<BookSamtale />} />
        <Route path="/tak" element={<ThankYou />} />
        <Route path="/privatlivspolitik" element={<Privacy />} />
        <Route path="/handelsbetingelser" element={<Terms />} />
        <Route path="/cookiepolitik" element={<Cookies />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <MobileCtaBar />
      <CookieBanner />
    </>
  )
}
