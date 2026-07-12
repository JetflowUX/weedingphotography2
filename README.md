# Wedding Studio Portfolio

A premium, cinematic single-page portfolio for a wedding photography studio.
React + Vite, Three.js (React Three Fiber), GSAP ScrollTrigger, and Lenis.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Where everything lives

| Path | What it is |
|---|---|
| `src/config/site.js` | **The only file the client edits.** All copy, images, pricing, contact details, nav. Every placeholder is marked `PLACEHOLDER`. |
| `index.html` | Page title, meta description, Open Graph tags, LocalBusiness structured data, fonts. Placeholders marked. |
| `src/styles/global.css` | Design tokens (colors, type scale, spacing) at the top, then per-section styles. |
| `src/components/` | One component per section, plus shared pieces. |
| `src/hooks/useMotionPrefs.js` | Detects `prefers-reduced-motion`, touch, and low-power devices — drives every fallback. |
| `src/hooks/useSmoothScroll.js` | Lenis ↔ ScrollTrigger wiring (single GSAP ticker clock). |

## Replacing placeholder content

1. Open `src/config/site.js` and work top to bottom — studio name, city,
   tagline, contact details, every section's copy and images.
2. Swap `picsum.photos` URLs for real photos. Recommended sizes:
   hero/floating 640×800, featured 1200×1500, portfolio ~900px wide (varied
   heights create the masonry rhythm), testimonial backdrops 1600×1000.
   Export WebP or AVIF. The site lazy-loads everything below the fold.
3. Update `index.html` title/description/OG image/structured data.
4. Wire the form: create a (free) Formspree form and paste its endpoint into
   `contact.formEndpoint` in `site.js`. Until then the form runs in demo
   mode — it validates and shows the success state without sending.

## How the graceful degradation works

`useMotionPrefs()` produces three flags used everywhere:

- **`reducedMotion`** — user asked for less motion. Preloader is skipped,
  Lenis is off (native scroll), GSAP reveals are skipped (content is simply
  visible), grain/cursor/carousel auto-advance are disabled.
- **`lowPower`** — small touch devices or weak CPU/RAM. The 3D hero is
  replaced by a lightweight CSS collage; the horizontal showcase becomes a
  native snap-scroller; WebGL hover effects fall back to plain `<img>` with
  CSS hover. **three.js is never even downloaded on this path** (it's
  dynamically imported only where needed).
- **`fancy`** — full experience: R3F hero with mouse parallax, pinned
  horizontal scroll, shader hover distortion, Lenis smoothing.

## Performance notes

- `three` / `gsap` are split into separate chunks; `three` loads on demand.
- Every `DistortionImage` keeps a real `<img>` underneath (SEO alt text,
  lazy loading, no-WebGL fallback) and only runs its render loop while the
  hover effect is actually animating — idle images cost zero GPU.
- WebGL layers initialize via IntersectionObserver (200px before viewport).
- Pixel ratios are clamped (≤1.75) on all canvases.
- All animation uses transforms/opacity only.

## Accessibility

- Semantic landmarks (`header/main/nav/footer`), labelled form fields with
  inline error messages (`role="alert"`), visible `:focus-visible` outlines.
- Lightbox: `role="dialog"`, focus moves in on open, Esc/←/→ keyboard
  support, swipe on touch.
- Custom cursor and grain never mount for touch or reduced-motion users.
