import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import site from '../config/site'

gsap.registerPlugin(ScrollTrigger)

export default function About({ fancy }) {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!fancy) return undefined
    const ctx = gsap.context(() => {
      // Heading lines rise out of their masks
      gsap.to('.about .reveal-line > span', {
        y: 0,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.about__heading', start: 'top 82%' },
      })

      // Paragraphs fade up one by one as they enter
      gsap.utils.toArray('.about__para, .about__signature').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 26 }, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // Portrait parallax: image drifts slower than the page
      gsap.fromTo('.about__portrait', { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.about__portrait-wrap', start: 'top bottom', end: 'bottom top', scrub: true },
      })

      // Stats count-in
      gsap.fromTo('.about__stats > div', { opacity: 0, y: 18 }, {
        opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.about__stats', start: 'top 90%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [fancy])

  // Split the heading into two masked lines for the reveal
  const words = site.about.heading.split(' ')
  const mid = Math.ceil(words.length / 2)
  const lines = [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]

  return (
    <section id="about" className="about" ref={rootRef}>
      <div className="container about__grid">
        <div className="about__portrait-wrap">
          <img
            className="about__portrait"
            src={site.about.portrait}
            alt={site.about.portraitAlt}
            loading="lazy"
            decoding="async"
          />
          <div className="about__portrait-frame" aria-hidden="true" />
        </div>

        <div className="about__body">
          <span className="eyebrow">{site.about.eyebrow}</span>
          <h2 className="h2 about__heading">
            {lines.map((line, i) => (
              <span className="reveal-line" key={i}><span>{line}</span></span>
            ))}
          </h2>

          {site.about.paragraphs.map((p, i) => (
            <p className="about__para" key={i}>{p}</p>
          ))}
          <p className="about__signature">{site.about.signature}</p>

          <div className="about__stats">
            {site.about.stats.map((s) => (
              <div key={s.label}>
                <div className="about__stat-value">{s.value}</div>
                <div className="about__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
