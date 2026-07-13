/* ============================================================================
   SITE CONFIG — THE ONLY FILE THE CLIENT NEEDS TO EDIT
   ----------------------------------------------------------------------------
   Every piece of copy, every image, every price and contact detail lives here.
   Anything marked PLACEHOLDER must be replaced with the client's real content.
   Images currently point at picsum.photos; swap `src` values for real,
   optimized images (WebP/AVIF, ~1600px long edge for gallery, 2400px for hero).
   ========================================================================== */

// Helper for high-quality, themed wedding photography from Unsplash
const unsplash = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const site = {
  /* ------------------------------------------------------------------ BRAND */
  studioName: 'Aurelle', // PLACEHOLDER: [BUSINESS NAME] — short form used in the logo/hero
  studioNameFull: 'Aurelle Studio', // PLACEHOLDER: full legal/brand name (footer, titles)
  city: 'California', // PLACEHOLDER: [CITY]
  tagline: 'Weddings, remembered the way they felt.', // PLACEHOLDER: brand tagline
  established: '2016', // PLACEHOLDER

  /* ---------------------------------------------------------------- CONTACT */
  contact: {
    email: 'hello@aurellestudio.com', // PLACEHOLDER
    phone: '+1 (415) 555-0199', // PLACEHOLDER
    whatsapp: 'https://wa.me/14155550199', // PLACEHOLDER: wa.me link with real number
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
    eyebrow: 'Wedding photography — California & destination', // PLACEHOLDER
    scrollCue: 'Scroll to begin',
    // Photographs floating in the 3D hero scene (5 recommended, portrait-leaning)
    floatingImages: [
      unsplash('1511285560929-80b456fea0bc', 640, 800), // Bride & groom classic editorial
      unsplash('1532712938310-34cb3982ef74', 640, 800), // Bride & groom romantic light
      unsplash('1583939003579-730e3918a45a', 640, 800), // Beach wedding couple
      unsplash('1607190074257-dd4b7af0309f', 640, 800), // Wedding details / hands
      unsplash('1519741497674-611481863552', 640, 800), // Ceremony exit / smile
    ], // PLACEHOLDER: 5 signature images
  },

  /* -------------------------------------------------- FEATURED WORK (horiz) */
  featured: {
    heading: 'Selected weddings',
    sub: 'A few days we were lucky to witness.',
    items: [
      // PLACEHOLDER: 6–8 hero images. `couple` + `venue` render as captions.
      { src: unsplash('1519225495810-7512c696505a', 1200, 1500), couple: 'Sarah & Matthew', venue: 'Napa Valley Vineyard', alt: 'Bride and groom during first dance under string lights' },
      { src: unsplash('1583939003579-730e3918a45a', 1200, 1500), couple: 'Jessica & Daniel', venue: 'Malibu Beach', alt: 'Couple walking along the shoreline at golden hour' },
      { src: unsplash('1621616879294-4e5b2486b72a', 1200, 1500), couple: 'Lauren & Ryan', venue: 'Santa Barbara Estate', alt: 'Bride laughing during outdoor vows' },
      { src: unsplash('1515934751635-c81c6bc9a2d8', 1200, 1500), couple: 'Chloe & Tyler', venue: 'Big Sur Coast', alt: 'Destination wedding portrait against mountains' },
      { src: unsplash('1511285560929-80b456fea0bc', 1200, 1500), couple: 'Emily & Justin', venue: 'San Francisco City Hall', alt: 'Groom seeing bride for the first time' },
      { src: unsplash('1507504038482-7621c97a067a', 1200, 1500), couple: 'Olivia & Brandon', venue: 'Sonoma Valley Club', alt: 'Couple portrait in evening light on the grass' },
      { src: unsplash('1522673607200-164d1b6ce486', 1200, 1500), couple: 'Rachel & Andrew', venue: 'Yosemite Valley Lodge', alt: 'Confetti exit through a crowd of guests' },
    ],
  },

  /* ------------------------------------------------------------------ ABOUT */
  about: {
    eyebrow: 'The studio',
    heading: 'We photograph the in-between moments.',
    portrait: unsplash('1556103255-4443dbae8e5a', 900, 1200), // PLACEHOLDER: photographer portrait
    portraitAlt: 'Portrait of the lead photographers', // PLACEHOLDER
    // Each string renders as a scroll-revealed paragraph. Keep 3–4 short paras.
    paragraphs: [
      // PLACEHOLDER: the studio's real story — this is where the brand voice lives
      'Aurelle began with two cameras, one borrowed lens, and a conviction that the best photograph of a wedding is rarely the posed one. It is your father adjusting your veil. Your friends mid-laugh before the doors open.',
      'We work quietly. Most of the day you will forget we are there — and that is the point. We plan carefully with you beforehand so that on the day itself, nothing feels staged and nothing gets missed.',
      'Ten years, three hundred weddings, and we still get nervous the night before every single one. We hope we never stop.',
    ],
    signature: '— Ashley & Sam, founders', // PLACEHOLDER: founder names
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
      { id: 'elopements', label: 'Elopements' },
      { id: 'engagements', label: 'Engagements' },
      { id: 'prewedding', label: 'Pre-wedding' },
    ],
    // PLACEHOLDER: real gallery. `h` varies to create the editorial masonry rhythm.
    images: [
      { src: unsplash('1522673607200-164d1b6ce486', 900, 1200), category: 'weddings', alt: 'Bridal party portrait on hotel stairs' },
      { src: unsplash('1607190074257-dd4b7af0309f', 900, 700), category: 'elopements', alt: 'Intimate ceremony exchange in Redwood forest' },
      { src: unsplash('1537633552985-df8429e8048b', 900, 1100), category: 'engagements', alt: 'Proposal moment at rooftop restaurant' },
      { src: unsplash('1519741497674-611481863552', 900, 900), category: 'weddings', alt: 'Cathedral ceremony wide shot' },
      { src: unsplash('1583939003579-730e3918a45a', 900, 1250), category: 'prewedding', alt: 'Couple in matching outfits at the beach' },
      { src: unsplash('1621616879294-4e5b2486b72a', 900, 800), category: 'elopements', alt: 'Sunset couple portrait on Malibu cliffs' },
      { src: unsplash('1511285560929-80b456fea0bc', 900, 1150), category: 'weddings', alt: 'First kiss as husband and wife' },
      { src: unsplash('1523438885200-e635ba2c371e', 900, 750), category: 'engagements', alt: 'Ring detail on engagement day' },
      { src: unsplash('1549417229-aa67d3263c09', 900, 1200), category: 'prewedding', alt: 'Editorial couple portrait in the city' },
      { src: unsplash('1492684223066-81342ee5ff30', 900, 950), category: 'weddings', alt: 'Reception dance floor celebration' },
      { src: unsplash('1607190074257-dd4b7af0309f', 900, 1100), category: 'elopements', alt: 'Detail shot of wedding vows booklet' },
      { src: unsplash('1507504038482-7621c97a067a', 900, 850), category: 'engagements', alt: 'Couple toasting champagne after saying yes' },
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
        price: '$3,200', // PLACEHOLDER (or null → "Request pricing")
        blurb: 'For intimate ceremonies and courthouse days.',
        includes: ['Up to 4 hours coverage', 'One photographer', '250+ edited images', 'Online gallery for 12 months'],
        featured: false,
      },
      {
        name: 'The Signature',
        price: '$5,800', // PLACEHOLDER
        blurb: 'Our most-booked collection for full wedding days.',
        includes: ['Up to 10 hours coverage', 'Two photographers', '700+ edited images', 'Engagement session included', 'Fine-art album (30 pages)'],
        featured: true, // rendered larger, with the gold treatment
      },
      {
        name: 'The Heirloom',
        price: null, // null → "Request pricing" CTA
        blurb: 'Multi-day celebrations, welcome dinner coverage, destination.',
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
      { quote: 'We barely noticed them all day, and yet somehow they caught everything — including moments we didn\u2019t see ourselves. My mother cried at the gallery.', name: 'Sarah & Matthew', detail: 'Married December 2025', image: unsplash('1522673607200-164d1b6ce486', 1600, 1000), alt: 'Wedding reception backdrop' },
      { quote: 'The photos feel like our day sounded, if that makes sense. Warm and loud and full. Worth every dollar, twice over.', name: 'Jessica & Daniel', detail: 'Malibu Beach', image: unsplash('1583939003579-730e3918a45a', 1600, 1000), alt: 'Beach wedding backdrop' },
      { quote: 'They flew to Big Sur for us and handled everything like locals. Our sneak peek arrived before we finished our honeymoon breakfast.', name: 'Chloe & Tyler', detail: 'Destination wedding', image: unsplash('1515934751635-c81c6bc9a2d8', 1600, 1000), alt: 'Destination wedding backdrop' },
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
      { src: unsplash('1511285560929-80b456fea0bc', 400, 400), alt: 'Recent wedding photograph' },
      { src: unsplash('1532712938310-34cb3982ef74', 400, 400), alt: 'Recent couple portrait' },
      { src: unsplash('1607190074257-dd4b7af0309f', 400, 400), alt: 'Recent ceremony detail' },
      { src: unsplash('1519225495810-7512c696505a', 400, 400), alt: 'Recent reception moment' },
      { src: unsplash('1621616879294-4e5b2486b72a', 400, 400), alt: 'Recent elopement moment' },
      { src: unsplash('1515934751635-c81c6bc9a2d8', 400, 400), alt: 'Recent bridal portrait' },
    ],
    smallPrint: 'Fine-art wedding photography. Based in California, travelling worldwide.', // PLACEHOLDER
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
