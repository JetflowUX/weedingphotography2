import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import site from '../../config/site'

gsap.registerPlugin(ScrollTrigger)

// The 3D scene (three + R3F) is code-split so phones on the fallback
// path never download it at all.
const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero({ ready, fancy, reducedMotion }) {
  const rootRef = useRef(null)
  const contentRef = useRef(null)

  // Entrance choreography — runs once the preloader finishes
  useEffect(() => {
    if (!ready) return undefined
    const ctx = gsap.context(() => {
      const letters = rootRef.current.querySelectorAll('.hero__title .letter')

      if (reducedMotion) {
        gsap.set([letters, '.hero__eyebrow', '.hero__tagline', '.hero__scrollcue'], { opacity: 1, y: 0 })
        return
      }

      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo(letters,
          { yPercent: 120, opacity: 0, rotateX: -40 },
          { yPercent: 0, opacity: 1, rotateX: 0, duration: 1.3, stagger: 0.055 })
        .to('.hero__eyebrow', { opacity: 1, duration: 1 }, '-=0.7')
        .to('.hero__tagline', { opacity: 1, y: 0, duration: 1 }, '-=0.8')
        .to('.hero__scrollcue', { opacity: 1, duration: 1 }, '-=0.5')

      // Cinematic exit: content drifts up + fades as you scroll away
      gsap.to(contentRef.current, {
        yPercent: -30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom 35%', scrub: true },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [ready, reducedMotion])

  const letters = site.studioName.split('')

  return (
    <section className="hero" id="top" ref={rootRef}>
      {/* 3D layer — or a lightweight collage on low-end devices / WebGL failure */}
      {fancy ? (
        <div className="hero__canvas" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene reducedMotion={reducedMotion} />
          </Suspense>
        </div>
      ) : (
        <div className="hero__fallback" aria-hidden="true">
          {site.hero.floatingImages.slice(0, 4).map((src) => (
            <img key={src} src={src} alt="" loading="eager" decoding="async" />
          ))}
        </div>
      )}
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content" ref={contentRef}>
        <h1 className="hero__title" aria-label={site.studioNameFull}>
          {letters.map((ch, i) => (
            <span className="letter" key={i} aria-hidden="true" style={{ opacity: ready ? undefined : 0 }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>
        <p className="hero__eyebrow">
          {/* PLACEHOLDER copy comes from config */}
          {site.hero.eyebrow.split('—')[0]} <b>—{site.hero.eyebrow.split('—')[1] || ''}</b>
        </p>
        <p className="hero__tagline">{site.tagline}</p>
      </div>

      <div className="hero__scrollcue" aria-hidden="true">
        {site.hero.scrollCue}
        <span className="hero__scrollcue-line" />
      </div>
    </section>
  )
}
