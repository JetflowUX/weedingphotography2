import { useEffect, useState } from 'react'
import site from '../config/site'
import { scrollToId } from '../hooks/useSmoothScroll'

export default function Nav({ lenisRef }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(lenisRef, id)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="#top" className="nav__logo" onClick={go('top')} aria-label={`${site.studioNameFull} — home`}>
          {site.studioName}<span>.</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {site.nav.filter((n) => n.id !== 'contact').map((n) => (
            <a key={n.id} className="nav__link" href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
          ))}
        </nav>

        <a className="nav__cta" href="#contact" onClick={go('contact')} data-cursor="true">
          Check your date
        </a>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span /><span /><span />
        </button>
      </header>

      <nav className={`mobile-menu ${open ? 'is-open' : ''}`} aria-label="Mobile" aria-hidden={!open}>
        {site.nav.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} tabIndex={open ? 0 : -1}>
            <em>{String(i + 1).padStart(2, '0')}</em>{n.label}
          </a>
        ))}
      </nav>
    </>
  )
}
