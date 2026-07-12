import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import site from '../config/site'
import { scrollToId } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

export default function Services({ fancy, lenisRef }) {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!fancy) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card',
        { opacity: 0, y: 46 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'power4.out',
          scrollTrigger: { trigger: '.services__grid', start: 'top 82%' },
        })
    }, rootRef)
    return () => ctx.revert()
  }, [fancy])

  const enquire = (tierName) => (e) => {
    e.preventDefault()
    // Prefill the package selector in the form, then glide down to it
    window.dispatchEvent(new CustomEvent('prefill-package', { detail: tierName }))
    scrollToId(lenisRef, 'contact')
  }

  return (
    <section id="services" className="services" ref={rootRef}>
      <div className="container">
        <div className="services__head">
          <span className="eyebrow">{site.services.eyebrow}</span>
          <h2 className="h2">{site.services.heading}</h2>
          <p className="services__sub">{site.services.sub}</p>
        </div>

        <div className="services__grid">
          {site.services.tiers.map((tier) => (
            <article className={`service-card ${tier.featured ? 'service-card--featured' : ''}`} key={tier.name}>
              {tier.featured && <span className="service-card__flag">Most booked</span>}
              <h3 className="service-card__name">{tier.name}</h3>
              <p className="service-card__blurb">{tier.blurb}</p>
              <div className="service-card__price">
                {tier.price ? (
                  <>
                    {tier.price}
                    <small>starting from</small>
                  </>
                ) : (
                  <>
                    Bespoke
                    <small>tailored to your celebration</small>
                  </>
                )}
              </div>
              <ul className="service-card__list">
                {tier.includes.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <a className="service-card__cta" href="#contact" onClick={enquire(tier.name)} data-cursor="true">
                {tier.price ? 'Check your date' : 'Request pricing'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
