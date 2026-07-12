import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Film-grain overlay — pure CSS animation, pointer-events: none. */
export function Grain() {
  return <div className="grain" aria-hidden="true" />
}

/**
 * Custom cursor: a gold dot that tracks instantly + a ring that lags with
 * a soft lerp. Elements marked data-cursor="view" (etc.) enlarge the ring
 * and show a label. Mounted only on fine-pointer, motion-friendly devices.
 */
export function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('has-cursor')
    const dot = dotRef.current
    const ring = ringRef.current

    // gsap.quickTo = GPU-friendly transform updates without re-tweening
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })

    const onMove = (e) => {
      dotX(e.clientX); dotY(e.clientY)
      ringX(e.clientX); ringY(e.clientY)
    }

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]')
      if (target) {
        ring.classList.add('is-active')
        labelRef.current.textContent = target.dataset.cursor === 'true' ? '' : target.dataset.cursor
      } else {
        ring.classList.remove('is-active')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-ring__label" ref={labelRef} />
      </div>
    </>
  )
}
