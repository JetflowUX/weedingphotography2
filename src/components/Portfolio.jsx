import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import site from '../config/site'

/* ------------------------------------------------------------- Lightbox */
function Lightbox({ images, index, onClose, onStep }) {
  const touchStart = useRef(null)
  const closeBtnRef = useRef(null)

  // Keyboard: ← → navigate, Esc closes
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus() // move focus into the dialog
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onStep])

  // Touch: swipe left/right
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const dx = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(dx) > 48) onStep(dx < 0 ? 1 : -1)
    touchStart.current = null
  }

  const img = images[index]
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${images.length}: ${img.alt}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <img className="lightbox__img" src={img.src} alt={img.alt} />
      <button ref={closeBtnRef} className="lightbox__close" onClick={onClose}>Close ✕</button>
      <button className="lightbox__btn lightbox__btn--prev" onClick={() => onStep(-1)} aria-label="Previous photo">←</button>
      <button className="lightbox__btn lightbox__btn--next" onClick={() => onStep(1)} aria-label="Next photo">→</button>
      <div className="lightbox__count">{String(index + 1).padStart(2, '0')} — {String(images.length).padStart(2, '0')}</div>
    </div>
  )
}

/* ------------------------------------------------------------ Portfolio */
export default function Portfolio({ fancy }) {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null) // index into `visible` or null
  const gridRef = useRef(null)

  const visible = useMemo(
    () => site.portfolio.images.filter((img) => filter === 'all' || img.category === filter),
    [filter]
  )

  const catLabel = (id) => site.portfolio.categories.find((c) => c.id === id)?.label || id

  // Soft fade-in when the filter changes
  useEffect(() => {
    if (!fancy || !gridRef.current) return
    gsap.fromTo(gridRef.current.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.04, ease: 'power2.out', overwrite: true })
  }, [filter, fancy])

  const step = useCallback((dir) => {
    setLightbox((i) => (i === null ? null : (i + dir + visible.length) % visible.length))
  }, [visible.length])

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio__head">
          <div>
            <span className="eyebrow">{site.portfolio.heading}</span>
            <h2 className="h2" style={{ marginTop: '0.8rem' }}>{site.portfolio.sub}</h2>
          </div>
          <div className="portfolio__filters" role="tablist" aria-label="Filter galleries by category">
            {site.portfolio.categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                className={`portfolio__filter ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio__grid" ref={gridRef}>
          {visible.map((img, i) => (
            <button
              key={img.src}
              className="portfolio__item"
              onClick={() => setLightbox(i)}
              aria-label={`Open photo: ${img.alt}`}
              data-cursor="Open"
            >
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
              <span className="portfolio__item-cat">{catLabel(img.category)}</span>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox images={visible} index={lightbox} onClose={() => setLightbox(null)} onStep={step} />
      )}
    </section>
  )
}
