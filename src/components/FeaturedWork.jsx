import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import site from '../config/site'
import DistortionImage from './DistortionImage'

gsap.registerPlugin(ScrollTrigger)

/**
 * Horizontal-scroll showcase: the section pins while vertical scroll
 * translates the track sideways — the "walking a gallery wall" moment.
 * On touch / low-power / reduced-motion, it becomes a native horizontal
 * scroller with snap points instead (cheap and familiar on phones).
 */
export default function FeaturedWork({ fancy }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (!fancy) return undefined
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const distance = () => track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [fancy])

  return (
    <section id="work" className={`featured ${fancy ? '' : 'featured--native'}`} ref={sectionRef}>
      <div className="featured__head">
        <div>
          <span className="eyebrow">Featured work</span>
          <h2 className="h2" style={{ marginTop: '0.8rem' }}>{site.featured.heading}</h2>
        </div>
        <p className="featured__sub">{site.featured.sub}</p>
      </div>

      <div className="featured__viewport">
        <div className="featured__track" ref={trackRef}>
          {site.featured.items.map((item, i) => (
            <figure className="featured__item" key={item.src}>
              <span className="featured__index">{String(i + 1).padStart(2, '0')} / {String(site.featured.items.length).padStart(2, '0')}</span>
              <div className="featured__media" data-cursor="View">
                <DistortionImage src={item.src} alt={item.alt} enabled={fancy} />
              </div>
              <figcaption className="featured__caption">
                <span className="featured__couple">{item.couple}</span>
                <span className="featured__venue">{item.venue}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
