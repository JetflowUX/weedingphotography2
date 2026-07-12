import { useEffect, useMemo, useState } from 'react'

/**
 * Central place for "how much motion can this device/user handle?"
 *
 * - reducedMotion : the user asked for less motion (prefers-reduced-motion)
 * - lowPower     : heuristic for weak/mobile hardware — we skip WebGL and
 *                  heavy pinned animations, falling back to lightweight CSS.
 * - fancy        : convenience flag — full experience allowed.
 */
export function useMotionPrefs() {
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const lowPower = useMemo(() => {
    if (typeof window === 'undefined') return false
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 760
    const fewCores = (navigator.hardwareConcurrency || 8) <= 4
    const lowMemory = (navigator.deviceMemory || 8) <= 4
    // Treat small touch devices, or any device with weak CPU+RAM, as low power.
    return (coarse && smallScreen) || (fewCores && lowMemory)
  }, [])

  const isTouch = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
    []
  )

  return { reducedMotion, lowPower, isTouch, fancy: !reducedMotion && !lowPower }
}
