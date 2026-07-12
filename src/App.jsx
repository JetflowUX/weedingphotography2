import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import site from './config/site'
import { useMotionPrefs } from './hooks/useMotionPrefs'
import { useSmoothScroll } from './hooks/useSmoothScroll'

import Preloader from './components/Preloader'
import { CustomCursor, Grain } from './components/Chrome'
import Nav from './components/Nav'
import Hero from './components/hero/Hero'
import FeaturedWork from './components/FeaturedWork'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { reducedMotion, lowPower, isTouch, fancy } = useMotionPrefs()
  const [ready, setReady] = useState(false)

  // Smooth scroll only when motion is welcome; native scroll otherwise
  const lenisRef = useSmoothScroll(fancy)

  const onPreloaderDone = useCallback(() => {
    setReady(true)
    // Layout can shift once fonts/images settle — re-measure pinned sections
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  // Expose motion state to CSS (.no-motion turns off decorative animation)
  useEffect(() => {
    document.documentElement.classList.toggle('no-motion', reducedMotion)
  }, [reducedMotion])

  return (
    <>
      {!ready && <Preloader onDone={onPreloaderDone} reducedMotion={reducedMotion} />}

      {/* Desktop-only flourishes; never mounted on touch/reduced-motion */}
      {!isTouch && !reducedMotion && <CustomCursor />}
      {!reducedMotion && <Grain />}

      <Nav lenisRef={lenisRef} />

      <main>
        <Hero ready={ready} fancy={fancy} reducedMotion={reducedMotion} />
        <FeaturedWork fancy={fancy} />
        <About fancy={fancy} />
        <Portfolio fancy={fancy} />
        <Services fancy={fancy} lenisRef={lenisRef} />
        <Testimonials reducedMotion={reducedMotion} />
        <Contact />
      </main>

      <Footer lenisRef={lenisRef} />

      {/* Screen-reader page summary (visually hidden) */}
      <p style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
        {site.studioNameFull} — wedding photography in {site.city}.
      </p>
    </>
  )
}
