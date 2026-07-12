/* ============================================================================
   SITE CONFIG — THE ONLY FILE THE CLIENT NEEDS TO EDIT
   ----------------------------------------------------------------------------
   Every piece of copy, every image, every price and contact detail lives here.
   Anything marked PLACEHOLDER must be replaced with the client's real content.
   Images currently point at picsum.photos; swap `src` values for real,
   optimized images (WebP/AVIF, ~1600px long edge for gallery, 2400px for hero).
   ========================================================================== */

// Helper for correctly-sized placeholder images (remove once real photos exist)
const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const site = {
  /* ------------------------------------------------------------------ BRAND */
  studioName: 'Aurelle', // PLACEHOLDER: [BUSINESS NAME] — short form used in the logo/hero
  studioNameFull: 'Aurelle Studio', // PLACEHOLDER: full legal/brand name (footer, titles)
  city: 'Lagos', // PLACEHOLDER: [CITY]
  tagline: 'Weddings, remembered the way they felt.', // PLACEHOLDER: brand tagline
  established: '2016', // PLACEHOLDER

  /* ---------------------------------------------------------------- CONTACT */
  contact: {
    email: 'hello@aurellestudio.com', // PLACEHOLDER
    phone: '+234 800 000 0000', // PLACEHOLDER
    whatsapp: 'https://wa.me/2348000000000', // PLACEHOLDER: wa.me link with real number
    instagram: 'https://instagram.com/aurellestudio', // PLACEHOLDER
    instagramHandle: '@aurellestudio', // PLACEHOLDER
    pinterest: 'https://pinterest.com/aurellestudio', // PLACEHOLDER (optional — remove if unused)
    // Where the inquiry form posts. Options:
    //  - Formspree: create a form at formspree.io and paste the endpoint
    //  - Netlify Forms / your own API endpoint
    // Leave empty ('') to run in demo mode (simulated success, no network call).
    formEndpoint: '', // PLACEHOLDER: e.g. 'https://formspree.io/f/xxxxxxx'
  },

  /* ------------------------------------------------------------------- HERO */
  hero: {
    // Words shown under the name; keep them short — they animate letter by letter
    eyebrow: 'Wedding photography — Lagos & destination', // PLACEHOLDER
    scrollCue: 'Scroll to begin',
    // Photographs floating in the 3D hero scene (5 recommended, portrait-leaning)
    floatingImages: [
      ph('aurelle-hero-1', 640, 800),
      ph('aurelle-hero-2', 640, 800),
      ph('aurelle-hero-3', 640, 800),
      ph('aurelle-hero-4', 640, 800),
      ph('aurelle-hero-5', 640, 800),
    ], // PLACEHOLDER: 5 signature images
  },

  /* -------------------------------------------------- FEATURED WORK (horiz) */
  featured: {
    heading: 'Selected weddings',
    sub: 'A few days we were lucky to witness.',
    items: [
      // PLACEHOLDER: 6–8 hero images. `couple` + `venue` render as captions.
      { src: ph('feat-1', 1200, 1500), couple: 'Adaeze & Tobi', venue: 'The Monarch Event Centre', alt: 'Bride and groom during first dance under string lights' },
      { src: ph('feat-2', 1200, 1500), couple: 'Zainab & Emeka', venue: 'Landmark Beach', alt: 'Couple walking along the shoreline at golden hour' },
      { src: ph('feat-3', 1200, 1500), couple: 'Funmi & David', venue: 'Ikoyi, private estate', alt: 'Bride laughing during traditional ceremony' },
      { src: ph('feat-4', 1200, 1500), couple: 'Chiamaka & Sean', venue: 'Cape Town, South Africa', alt: 'Destination wedding portrait against mountains' },
      { src: ph('feat-5', 1200, 1500), couple: 'Amara & Kunle', venue: 'Oriental Hotel', alt: 'Groom seeing bride for the first time' },
      { src: ph('feat-6', 1200, 1500), couple: 'Tolu & Chidi', venue: 'Jara Beach Resort', alt: 'Couple portrait in evening light on the beach' },
      { src: ph('feat-7', 1200, 1500), couple: 'Nneka & Femi', venue: 'Harbour Point, Victoria Island', alt: 'Confetti exit through a crowd of guests' },
    ],
  },

  /* ------------------------------------------------------------------ ABOUT */
  about: {
    eyebrow: 'The studio',
    heading: 'We photograph the in-between moments.',
    portrait: ph('about-portrait', 900, 1200), // PLACEHOLDER: photographer portrait
    portraitAlt: 'Portrait of the lead photographers', // PLACEHOLDER
    // Each string renders as a scroll-revealed paragraph. Keep 3–4 short paras.
    paragraphs: [
      // PLACEHOLDER: the studio's real story — this is where the brand voice lives
      'Aurelle began with two cameras, one borrowed lens, and a conviction that the best photograph of a wedding is rarely the posed one. It is your father adjusting your veil. Your friends mid-laugh before the doors open.',
      'We work quietly. Most of the day you will forget we are there — and that is the point. We plan carefully with you beforehand so that on the day itself, nothing feels staged and nothing gets missed.',
      'Ten years, three hundred weddings, and we still get nervous the night before every single one. We hope we never stop.',
    ],
    signature: '— Ade & Simi, founders', // PLACEHOLDER: founder names
    stats: [
      { value: '300+', label: 'Weddings photographed' }, // PLACEHOLDER
      { value: '12', label: 'Countries travelled' }, // PLACEHOLDER
      { value: '48h', label: 'Sneak peek delivery' }, // PLACEHOLDER
    ],
  },

  /* -------------------------------------------------------------- PORTFOLIO */
  portfolio: {
    heading: 'Portfolio',
    sub: 'Browse by celebration.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'weddings', label: 'Weddings' },
      { id: 'traditional', label: 'Traditional' },
      { id: 'engagements', label: 'Engagements' },
      { id: 'prewedding', label: 'Pre-wedding' },
    ],
    // PLACEHOLDER: real gallery. `h` varies to create the editorial masonry rhythm.
    images: [
      { src: ph('pf-1', 900, 1200), category: 'weddings', alt: 'Bridal party portrait on hotel stairs' },
      { src: ph('pf-2', 900, 700), category: 'traditional', alt: 'Groom prostrating before elders at traditional engagement' },
      { src: ph('pf-3', 900, 1100), category: 'engagements', alt: 'Proposal moment at rooftop restaurant' },
      { src: ph('pf-4', 900, 900), category: 'weddings', alt: 'Cathedral ceremony wide shot' },
      { src: ph('pf-5', 900, 1250), category: 'prewedding', alt: 'Couple in matching outfits at the beach' },
      { src: ph('pf-6', 900, 800), category: 'traditional', alt: 'Bride in aso-oke during traditional ceremony' },
      { src: ph('pf-7', 900, 1150), category: 'weddings', alt: 'First kiss as husband and wife' },
      { src: ph('pf-8', 900, 750), category: 'engagements', alt: 'Ring detail on engagement day' },
      { src: ph('pf-9', 900, 1200), category: 'prewedding', alt: 'Editorial couple portrait in the city' },
      { src: ph('pf-10', 900, 950), category: 'weddings', alt: 'Reception dance floor celebration' },
      { src: ph('pf-11', 900, 1100), category: 'traditional', alt: 'Family blessing during igba nkwu ceremony' },
      { src: ph('pf-12', 900, 850), category: 'engagements', alt: 'Couple toasting champagne after saying yes' },
    ],
  },

  /* --------------------------------------------------------------- SERVICES */
  services: {
    eyebrow: 'Services',
    heading: 'Three ways to work together',
    sub: 'Every collection includes a pre-wedding consultation, a private online gallery, and full-resolution files.',
    // PLACEHOLDER: real packages & pricing. Set `price: null` to show "Request pricing".
    tiers: [
      {
        name: 'The Elopement',
        price: '₦850,000', // PLACEHOLDER (or null → "Request pricing")
        blurb: 'For intimate ceremonies and courthouse days.',
        includes: ['Up to 4 hours coverage', 'One photographer', '250+ edited images', 'Online gallery for 12 months'],
        featured: false,
      },
      {
        name: 'The Signature',
        price: '₦1,900,000', // PLACEHOLDER
        blurb: 'Our most-booked collection for full wedding days.',
        includes: ['Up to 10 hours coverage', 'Two photographers', '700+ edited images', 'Engagement session included', 'Fine-art album (30 pages)'],
        featured: true, // rendered larger, with the gold treatment
      },
      {
        name: 'The Heirloom',
        price: null, // null → "Request pricing" CTA
        blurb: 'Multi-day celebrations, traditional + white wedding, destination.',
        includes: ['Multi-day / destination coverage', 'Two photographers + assistant', 'Everything in Signature', 'Same-week sneak film', 'Parent albums'],
        featured: false,
      },
    ],
  },

  /* ----------------------------------------------------------- TESTIMONIALS */
  testimonials: {
    eyebrow: 'Kind words',
    items: [
      // PLACEHOLDER: real client quotes + a backdrop image from their wedding
      { quote: 'We barely noticed them all day, and yet somehow they caught everything — including moments we didn\u2019t see ourselves. My mother cried at the gallery.', name: 'Adaeze & Tobi', detail: 'Married December 2025', image: ph('tm-1', 1600, 1000), alt: 'Wedding reception backdrop' },
      { quote: 'The photos feel like our day sounded, if that makes sense. Warm and loud and full. Worth every naira, twice over.', name: 'Zainab & Emeka', detail: 'Landmark Beach', image: ph('tm-2', 1600, 1000), alt: 'Beach wedding backdrop' },
      { quote: 'They flew to Cape Town for us and handled everything like locals. Our sneak peek arrived before we finished our honeymoon breakfast.', name: 'Chiamaka & Sean', detail: 'Destination wedding', image: ph('tm-3', 1600, 1000), alt: 'Destination wedding backdrop' },
    ],
    autoAdvanceMs: 6000,
  },

  /* ---------------------------------------------------------------- CONTACT */
  contactSection: {
    eyebrow: 'Enquire',
    heading: 'Tell us about your day',
    sub: 'We take a limited number of weddings each year so every couple gets our full attention. Dates are confirmed on a first-come basis.',
    packageOptions: ['The Elopement', 'The Signature', 'The Heirloom', 'Not sure yet'], // keep in sync with services.tiers
    sourceOptions: ['Instagram', 'Google search', 'A friend or family member', 'A planner or vendor', 'Attended a wedding we shot', 'Other'],
    successHeading: 'Thank you — we\u2019ve got it.',
    successBody: 'We reply to every enquiry within 24 hours, usually much faster. If your date is soon, feel free to WhatsApp us directly.',
  },

  /* ------------------------------------------------------------------ FOOTER */
  footer: {
    // Instagram strip — PLACEHOLDER: replace with a real feed embed or latest posts
    instagramImages: [
      { src: ph('ig-1', 400, 400), alt: 'Recent wedding photograph' },
      { src: ph('ig-2', 400, 400), alt: 'Recent couple portrait' },
      { src: ph('ig-3', 400, 400), alt: 'Recent ceremony detail' },
      { src: ph('ig-4', 400, 400), alt: 'Recent reception moment' },
      { src: ph('ig-5', 400, 400), alt: 'Recent traditional ceremony' },
      { src: ph('ig-6', 400, 400), alt: 'Recent bridal portrait' },
    ],
    smallPrint: 'Fine-art wedding photography. Based in Lagos, travelling worldwide.', // PLACEHOLDER
  },

  /* -------------------------------------------------------------- NAVIGATION */
  nav: [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Enquire' },
  ],
}

export default site
