import { useEffect, useRef, useState } from 'react'
import site from '../config/site'

/**
 * Auto-advancing testimonial carousel. Each quote crossfades over a
 * dimmed photograph from that couple's wedding. Auto-advance pauses on
 * hover/focus and is disabled for reduced-motion users (dots still work).
 */
export default function Testimonials({ reducedMotion }) {
  const { items, autoAdvanceMs } = site.testimonials
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (reducedMotion || paused) return undefined
    timer.current = setTimeout(() => setActive((a) => (a + 1) % items.length), autoAdvanceMs)
    return () => clearTimeout(timer.current)
  }, [active, paused, reducedMotion, items.length, autoAdvanceMs])

  return (
    <section
      className="testimonials"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ '--dot-ms': `${autoAdvanceMs}ms` }}
    >
      <div className="testimonials__bg" aria-hidden="true">
        {items.map((t, i) => (
          <img key={t.image} src={t.image} alt="" loading="lazy" decoding="async" className={i === active ? 'is-active' : ''} />
        ))}
      </div>

      <div className="testimonials__inner">
        <span className="eyebrow">{site.testimonials.eyebrow}</span>

        <div style={{ position: 'relative' }}>
          {items.map((t, i) => (
            <blockquote
              key={t.name}
              className={`testimonials__slide ${i === active ? 'is-active' : ''}`}
              aria-hidden={i !== active}
            >
              <p className="testimonials__quote">{t.quote}</p>
              <footer>
                <div className="testimonials__name">{t.name}</div>
                <div className="testimonials__detail">{t.detail}</div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="testimonials__dots">
          {items.map((t, i) => (
            <button
              key={t.name}
              className={`testimonials__dot ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Show testimonial from ${t.name}`}
              aria-pressed={i === active}
            >
              <span className="fill" key={i === active ? `run-${active}` : 'idle'} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
