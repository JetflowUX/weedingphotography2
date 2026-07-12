import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import site from '../config/site'

/**
 * Elegant preloader: studio name + hairline progress bar.
 * Progress is real — it tracks preloading of the hero's images —
 * blended with a minimum duration so it never flashes.
 */
export default function Preloader({ onDone, reducedMotion }) {
  const rootRef = useRef(null)
  const fillRef = useRef(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    // Reduced motion: skip the ceremony, load silently.
    if (reducedMotion) {
      onDone()
      return undefined
    }

    let cancelled = false
    const urls = site.hero.floatingImages
    let loaded = 0
    let imageProgress = 0

    urls.forEach((src) => {
      const img = new Image()
      img.onload = img.onerror = () => {
        loaded += 1
        imageProgress = loaded / urls.length
      }
      img.src = src
    })

    // Time-based floor so the bar always moves, capped by image progress ceiling.
    const start = performance.now()
    const MIN_MS = 1400
    let raf
    const tick = (now) => {
      if (cancelled) return
      const timeProgress = Math.min(1, (now - start) / MIN_MS)
      const p = Math.min(timeProgress, Math.max(imageProgress, timeProgress * 0.7))
      const shown = Math.round(p * 100)
      setPct(shown)
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`
      if (p >= 1 && imageProgress >= 1) {
        exit()
      } else if (now - start > 6000) {
        exit() // safety: never trap the user behind a loader
      } else {
        raf = requestAnimationFrame(tick)
      }
    }

    const exit = () => {
      gsap.timeline({ onComplete: onDone })
        .to(rootRef.current.children, { opacity: 0, y: -14, duration: 0.45, stagger: 0.06, ease: 'power2.in' })
        .to(rootRef.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.1')
    }

    raf = requestAnimationFrame(tick)
    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [onDone, reducedMotion])

  if (reducedMotion) return null

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader__name">
        {site.studioName /* PLACEHOLDER: pulls from config */}
      </div>
      <div className="preloader__bar">
        <div className="preloader__bar-fill" ref={fillRef} />
      </div>
      <div className="preloader__pct">{pct}</div>
    </div>
  )
}
