import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Boots Lenis and keeps ScrollTrigger in sync with it.
 * Disabled entirely when the user prefers reduced motion — native scroll
 * is the correct "fallback animation" in that case.
 *
 * Returns a ref whose .current is the Lenis instance (or null), so the
 * nav can drive smooth anchor scrolling through it.
 */
export function useSmoothScroll(enabled) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    // Lenis drives ScrollTrigger; GSAP's ticker drives Lenis. One clock.
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [enabled])

  return lenisRef
}

/** Smoothly scroll to a section id, via Lenis when available. */
export function scrollToId(lenisRef, id) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisRef?.current) lenisRef.current.scrollTo(el, { offset: -8 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
