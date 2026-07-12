import site from '../config/site'
import { scrollToId } from '../hooks/useSmoothScroll'

export default function Footer({ lenisRef }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      {/* Instagram strip — links out to the profile.
          PLACEHOLDER: swap images in site.js for the client's latest posts,
          or wire in a feed service (Behold, Elfsight, etc.). */}
      <div className="footer__ig">
        {site.footer.instagramImages.map((img) => (
          <a key={img.src} href={site.contact.instagram} target="_blank" rel="noreferrer" data-cursor="Follow">
            <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            <span className="footer__ig-overlay">{site.contact.instagramHandle}</span>
          </a>
        ))}
      </div>

      <div className="footer__main">
        <div>
          <div className="footer__brand">{site.studioName}<span>.</span></div>
          <p className="footer__small">{site.footer.smallPrint}</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          {site.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => { e.preventDefault(); scrollToId(lenisRef, n.id) }}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer__legal">
        © {year} {site.studioNameFull}. All photographs are the property of the studio. {/* PLACEHOLDER: legal line */}
      </div>
    </footer>
  )
}
