export interface CelebrationCard {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  eventValue: string;
}

export interface SignatureSetup {
  id: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  highlights: [string, string, string];
  image: string;
  eventValue: string;
}

export interface EventReelItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  location: string;
  caption: string;
  frames: string[];
  eventValue: string;
}

export interface ExperienceCatalogItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  scale: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface CeremonyRitual {
  id: string;
  title: string;
  timing: string;
  summary: string;
  decorFocus: string[];
  image: string;
}

export interface PackageTier {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  priceHint: string;
  guestRange: string;
  recommended?: boolean;
  features: string[];
}

export interface PackageTabGroup {
  id: string;
  label: string;
  subtitle: string;
  tiers: PackageTier[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  image: string;
  eventValue: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Weddings & Mandaps' | 'Theme Stages' | 'Catering' | 'Haldi & Mehendi' | 'Special Entry & DJ';
  location: string;
  image: string;
}

export interface BrochurePage {
  heading: string;
  summary: string;
  bullets: { title: string; detail: string }[];
}

export interface BrochureItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  pageCount: string;
  description: string;
  highlights: string[];
  coverImage: string;
  pages: BrochurePage[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  event: string;
  venue: string;
  quote: string;
  rating: number;
}

export const BUSINESS_INFO = {
  brandName: 'Mahotsav Events',
  legalName: 'Mahotsav Events Management',
  tagline: 'You Dream It, We Make It',
  city: 'Davangere, Karnataka',
  address: '2nd Main, Shamanur Shoppe Road, Opp. Reliance Office, Siddaveerappa Layout, Davangere - 577005',
  shortAddress: 'Siddaveerappa Layout, Davangere',
  phoneDisplay: '+91 70410 31593',
  phoneHref: 'tel:+917041031593',
  whatsappNumber: '917041031593',
  hours: 'Mon – Sun, 6:00 AM – 10:00 PM',
  instagramHandle: '@mahotsav_event',
  instagramUrl: 'https://www.instagram.com/mahotsav_event/',
  rating: '5.0 ★ Rated',
  capacity: '150 – 2,500+ Guests',
  splashColor: '#1a0f3b',
};

export const CELEBRATIONS_GRID: CelebrationCard[] = [
  {
    id: 'weddings-mandaps',
    title: 'Royal Weddings & Mandaps',
    category: 'Muhurtham & Reception',
    description:
      'Temple-carved pillars, fresh jasmine cascades, and bespoke mandap architecture crafted for Davangere convention halls.',
    image: '/images/cel-weddings.webp',
    eventValue: 'Wedding & Mandap Production',
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi, Mehendi & Naming',
    category: 'Pre-Wedding & Family',
    description:
      'Sunlit marigold backdrops, floral swings, cradle naming pavilions, and intimate family celebration styling.',
    image: '/images/cel-haldi.webp',
    eventValue: 'Haldi / Mehendi / Naming Ceremony',
  },
  {
    id: 'catering-feasts',
    title: 'Heritage Banana-Leaf & Buffets',
    category: 'Culinary & Hospitality',
    description:
      'Authentic Karnataka festive banana-leaf service, live counters, and curated royal banquet spreads with uniformed hospitality.',
    image: '/images/cel-catering.webp',
    eventValue: 'Wedding & Event Catering',
  },
  {
    id: 'sangeet-entry',
    title: 'Sangeet, DJ & Grand Entries',
    category: 'Sound, Light & SFX',
    description:
      'Concert-grade truss lighting, LED dance floors, cold pyro walkways, low-fog clouds, and curated live music production.',
    image: '/images/cel-sangeet.webp',
    eventValue: 'DJ, Light Music & Special Entry',
  },
];

export const SIGNATURE_SHOWCASE: SignatureSetup[] = [
  {
    id: 'turq-lotus-stage',
    title: 'Illuminated Lotus Horizon Stage',
    category: 'Signature Reception Stage',
    location: 'Davangere Convention Center',
    summary:
      'Sculpted backlit lotus petals framed by twin gold arch alcoves, suspended crystal chandeliers, and cascading foliage.',
    highlights: ['Backlit 3D Lotus Panels', 'Twin Gold Mirror Arches', 'Hanging Crystal Rings'],
    image: '/images/spot-1.webp',
    eventValue: 'Theme Stage & Reception Decor',
  },
  {
    id: 'marigold-dome-mandap',
    title: 'Saffron & Jasmine Bell Canopy',
    category: 'Traditional Muhurtham Mandap',
    location: 'Shamanur Road Lawn, Davangere',
    summary:
      'Hand-strung marigold and mallige dome suspended above brass temple bells, deepam stands, and heritage wooden seating.',
    highlights: ['Fresh Marigold & Jasmine', 'Brass Temple Bells', 'Sacred Deepam Ensemble'],
    image: '/images/spot-2.webp',
    eventValue: 'Wedding & Mandap Production',
  },
  {
    id: 'monogram-arch-stage',
    title: 'Imperial Gold Monogram Pavilion',
    category: 'Royal Engagement & Reception',
    location: 'Siddaveerappa Layout Venue',
    summary:
      'Custom brass-gold couple monogram nestled inside a luminous floral arch with carved royal diwan and geometric gold wings.',
    highlights: ['Custom Couple Monogram', 'Carved Royal Diwan', 'Warm Uplighting Array'],
    image: '/images/spot-3.webp',
    eventValue: 'Theme Stage & Reception Decor',
  },
  {
    id: 'emerald-chandelier-stage',
    title: 'Botanical Crystal Chandelier Stage',
    category: 'Contemporary Luxury',
    location: 'Bapuji Auditorium, Davangere',
    summary:
      'Tiered crystal chandeliers floating above cascading ivory blooms, lush green vines, and lantern-lit aisle styling.',
    highlights: ['Tiered Crystal Chandeliers', 'Fresh Rose & Greenery Wall', 'Lantern Floral Aisle'],
    image: '/images/spot-4.webp',
    eventValue: 'Wedding & Mandap Production',
  },
  {
    id: 'twilight-garden-gala',
    title: 'Twilight Lawn Gala & Concert Rig',
    category: 'Outdoor Reception & Sangeet',
    location: 'Davangere Heritage Lawns',
    summary:
      'Complete outdoor transformation pairing fairy-lit floral walkways, round candlelit banquet dining, and a full truss DJ arena.',
    highlights: ['Fairy-Lit Floral Pergola', 'Candlelit Banquet Tables', 'Pro Concert Truss & DJ'],
    image: '/images/spot-5.webp',
    eventValue: 'DJ, Light Music & Special Entry',
  },
];

export const EVENT_REELS: EventReelItem[] = [
  {
    id: 'reel-cold-pyro',
    title: 'Cloud-Walk & Cold Pyro Entry',
    category: 'Special Entry SFX',
    duration: '0:28 Highlight',
    location: 'Davangere Grand Ballroom',
    caption: 'Low-lying dry-ice clouds synchronized with 12 smokeless cold pyro fountains for the couple entrance.',
    frames: ['/images/reel-1.webp', '/images/gal-sfx-fog.webp', '/images/gal-sfx-mirror.webp'],
    eventValue: 'DJ, Light Music & Special Entry',
  },
  {
    id: 'reel-muhurtham-morning',
    title: 'Mallige & Marigold Muhurtham',
    category: 'Sacred Wedding',
    duration: '0:35 Highlight',
    location: 'Shamanur Road Mandap',
    caption: 'Traditional Karnataka wedding styling bathed in fresh jasmine strands, golden silks, and temple percussion.',
    frames: ['/images/reel-2.webp', '/images/gal-ritual-homa.webp', '/images/gal-ritual-family.webp'],
    eventValue: 'Wedding & Mandap Production',
  },
  {
    id: 'reel-haldi-shower',
    title: 'Golden Marigold Haldi Shower',
    category: 'Haldi & Traditions',
    duration: '0:24 Highlight',
    location: 'Siddaveerappa Courtyard',
    caption: 'Joyful turmeric blessings, floral bangles, and vibrant yellow marigold walls built for candid family joy.',
    frames: ['/images/reel-3.webp', '/images/gal-haldi-couple.webp', '/images/gal-decor-marigold.webp'],
    eventValue: 'Haldi / Mehendi / Naming Ceremony',
  },
  {
    id: 'reel-sangeet-led',
    title: 'Sangeet Concert & LED Floor',
    category: 'Light Music & DJ',
    duration: '0:40 Highlight',
    location: 'Davangere Convention Hall',
    caption: 'High-energy Sangeet night featuring an 18-ft dynamic LED wall, beam movers, and live DJ percussion.',
    frames: ['/images/reel-4.webp', '/images/gal-dj-ballroom.webp', '/images/cel-sangeet.webp'],
    eventValue: 'DJ, Light Music & Special Entry',
  },
  {
    id: 'reel-mehendi-circle',
    title: 'Bridal Mehendi & Folk Lounge',
    category: 'Mehendi Celebration',
    duration: '0:30 Highlight',
    location: 'Davangere Garden Pavilion',
    caption: 'Intimate pastel-draped lounge seating, artisan henna stations, and festive floral arches.',
    frames: ['/images/reel-5.webp', '/images/gal-mehendi-circle.webp', '/images/gal-decor-lounge.webp'],
    eventValue: 'Haldi / Mehendi / Naming Ceremony',
  },
];

export const ABOUT_METRICS = [
  { label: 'Client Rating', value: '5.0 ★', detail: 'Verified Davangere Reviews' },
  { label: 'Guest Scale', value: '150 – 2,500+', detail: 'Intimate to Convention Halls' },
  { label: 'Turnkey Scope', value: 'End-to-End', detail: 'Decor, Catering, SFX & DJ' },
  { label: 'Studio Hours', value: '6 AM – 10 PM', detail: 'Open All 7 Days' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Personal Consultation',
    description:
      'Meet us at Siddaveerappa Layout or over WhatsApp to share your venue, muhurtham dates, guest count, and vision.',
  },
  {
    step: '02',
    title: 'Bespoke Concept & Quote',
    description:
      'We curate stage moodboards, floral palettes, catering menus, and transparent itemized packages tailored to your budget.',
  },
  {
    step: '03',
    title: 'In-House Production',
    description:
      'Our artisans craft carved mandap structures, source fresh blooms, and coordinate culinary & SFX rigs ahead of schedule.',
  },
  {
    step: '04',
    title: 'Seamless Execution',
    description:
      'On-ground supervisors manage timing from early-morning rituals to late-night reception exits so your family enjoys every moment.',
  },
];

export const EXPERIENCE_CATALOG: ExperienceCatalogItem[] = [
  {
    id: 'exp-royal-mandap',
    title: 'Carved Temple Mandap & Muhurtham Styling',
    subtitle: 'Traditional South Indian Architecture',
    duration: 'Full Muhurtham Morning',
    scale: '300 – 2,000 Guests',
    description:
      'Hand-carved pillars draped in fresh crimson roses, jasmine garlands, brass kuthuvilakku lamps, and coordinated ceremony seating.',
    deliverables: [
      '4-Pillar or 6-Pillar Carved Mandap Structure',
      'Fresh Mallige, Rose & Marigold Garlands',
      'Brass Urulis, Deepams & Traditional Pooja Backdrop',
      'VIP Family Seating & Floral Aisle Runner',
    ],
    image: '/images/gal-white-mandap.webp',
  },
  {
    id: 'exp-reception-stage',
    title: 'Custom Theme Stages & Lotus Backdrops',
    subtitle: 'Architectural Evening Productions',
    duration: 'Evening Reception',
    scale: '400 – 2,500+ Guests',
    description:
      'Monumental reception stages featuring illuminated lotus petals, custom couple monograms, warm ambient chandeliers, and mirror walkways.',
    deliverables: [
      '24-ft to 40-ft Sculpted Theme Stage',
      'Custom Laser-Cut Couple Monogram',
      'Royal Carved Couple Sofa & Floral Side Stands',
      'Stage Wash Lights & Warm Chandelier Canopy',
    ],
    image: '/images/spot-1.webp',
  },
  {
    id: 'exp-feast-catering',
    title: 'Authentic Banana-Leaf & Banquet Catering',
    subtitle: 'Hygienic Culinary Excellence',
    duration: 'Breakfast, Lunch & Dinner',
    scale: '150 – 2,500+ Plates',
    description:
      'From traditional Karnataka Oota served on fresh banana leaves to lavish multi-cuisine reception buffets with uniformed servers.',
    deliverables: [
      'Traditional Karnataka Banana-Leaf Feast',
      'Live Chaat, Dosa, Sweet & Beverage Counters',
      'Brass & Gold-Rim Chafing Buffet Presentation',
      'Dedicated Hygiene & Hospitality Supervisors',
    ],
    image: '/images/cel-catering.webp',
  },
  {
    id: 'exp-sfx-dj',
    title: 'Special Entry, Cold Pyro & Concert DJ',
    subtitle: 'High-Impact Celebration Production',
    duration: 'Sangeet & Reception',
    scale: 'All Venue Sizes',
    description:
      'Choreographed couple grand entries with smokeless cold sparklers, low-lying cloud fog, concert truss lighting, and curated DJ sets.',
    deliverables: [
      'Smokeless Cold Pyro & Low-Fog Cloud Walk',
      'Mirror Walkways & Sparkler Guard Escorts',
      'Pro DJ Console, Subwoofers & LED Wall',
      'Intelligent Moving-Head & Beam Lighting',
    ],
    image: '/images/srv-sfx.webp',
  },
];

export const CEREMONY_RITUALS: CeremonyRitual[] = [
  {
    id: 'ritual-haldi',
    title: 'Haldi & Nalangu Morning',
    timing: 'Morning Ceremony  •  Courtyard / Hall',
    summary:
      'Vibrant marigold curtains, brass urli baths, floral umbrellas, and cheerful yellow-ivory photo corners built for playful turmeric traditions.',
    decorFocus: ['Fresh Marigold Backdrop Curtains', 'Brass Uruli & Traditional Palki Seating', 'Floral Jewellery & Prop Accents'],
    image: '/images/gal-haldi-couple.webp',
  },
  {
    id: 'ritual-mehendi',
    title: 'Mehendi & Sangeet Lounge',
    timing: 'Afternoon to Dusk  •  Lawn / Ballroom',
    summary:
      'Pastel drapes, comfortable cushioned diwans, overhead floral hoops, and lively folk or DJ acoustics for bridesmaids and family.',
    decorFocus: ['Custom Lounge & Diwan Clusters', 'Floral Ceiling Hoops & Drapes', 'Ambient Sound & Mic Setup'],
    image: '/images/gal-mehendi-circle.webp',
  },
  {
    id: 'ritual-muhurtham',
    title: 'Kalyana Muhurtham & Homa',
    timing: 'Auspicious Morning  •  Main Mandap',
    summary:
      'A serene, sacred mandap setting designed around the homa fire with breathable ventilation, clear guest sightlines, and fresh aromatic blooms.',
    decorFocus: ['Carved Temple Mandap & Canopy', 'Homa-Safe Fresh Floral Placement', 'Elevated Stage & Traditional Seating'],
    image: '/images/gal-ritual-homa.webp',
  },
  {
    id: 'ritual-naming-baby',
    title: 'Naming Ceremony & Baby Shower',
    timing: 'Daytime Family Gathering',
    summary:
      'Soft pastel backdrops, floral-draped traditional wooden cradles (Tottilu), and warm family dining curated for milestone blessings.',
    decorFocus: ['Floral-Draped Traditional Cradle', 'Pastel Arch & Balloon / Floral Accent', 'Custom Name Monogram'],
    image: '/images/gal-decor-lounge.webp',
  },
  {
    id: 'ritual-reception',
    title: 'Grand Evening Reception & Gala',
    timing: 'Evening to Late Night',
    summary:
      'Showstopping illuminated lotus stages, crystal chandeliers, cold-pyro couple walk-ins, and effortless buffet hospitality.',
    decorFocus: ['Illuminated Theme Stage & Monogram', 'Cold Pyro & Low-Fog Entry', 'Multi-Counter Reception Banquet'],
    image: '/images/gal-couple-reception.webp',
  },
];

export const PACKAGE_TABS: PackageTabGroup[] = [
  {
    id: 'weddings',
    label: 'Weddings & Receptions',
    subtitle: 'Turnkey mandap, reception stage, and family ceremony production across Davangere venues.',
    tiers: [
      {
        id: 'wed-essential',
        name: 'Essential Elegance',
        tagline: 'Refined mandap & stage styling for intimate weddings',
        priceHint: 'Custom Tailored Quote',
        guestRange: '150 – 350 Guests',
        features: [
          'Traditional Mandap with Fresh Marigold & Jasmine',
          'Reception Backdrop with Royal Couple Sofa',
          'Entrance Welcome Arch & Brass Lamps',
          'Warm Stage Wash & Ambient Lighting',
          'On-Site Coordinator Throughout Function',
        ],
      },
      {
        id: 'wed-signature',
        name: 'Signature Mahotsav',
        badge: 'Recommended',
        recommended: true,
        tagline: 'Our flagship wedding & reception production suite',
        priceHint: 'Most Popular Choice',
        guestRange: '350 – 1,000 Guests',
        features: [
          'Carved Temple Mandap + Custom Theme Reception Stage',
          'Custom Couple Monogram & Crystal Chandelier Canopy',
          'Haldi OR Mehendi Setup Included',
          'Cold Pyro & Low-Fog Couple Grand Entry',
          'Floral Aisle Walkway & Photo Booth Corner',
          'Dedicated 3-Member Production Team',
        ],
      },
      {
        id: 'wed-royal',
        name: 'Royal All-Inclusive',
        tagline: 'Complete multi-day wedding, catering, SFX & hospitality',
        priceHint: 'Full Bespoke Production',
        guestRange: '800 – 2,500+ Guests',
        features: [
          'Multi-Day Decor (Haldi, Mehendi, Muhurtham & Reception)',
          '36-ft Architectural Theme Stage & Exotic Florals',
          'Full Banana-Leaf & Banquet Catering Coordination',
          'Concert Truss Lighting, LED Wall & Pro DJ',
          'Full SFX Suite (12+ Cold Pyros, CO2 Jets & Cloud Walk)',
          'Dedicated Hospitality & VIP Guest Concierge',
        ],
      },
    ],
  },
  {
    id: 'ceremonies',
    label: 'Haldi, Naming & Birthdays',
    subtitle: 'Bespoke floral & theme decor for intimate home courtyards, clubs, and party halls.',
    tiers: [
      {
        id: 'cer-essential',
        name: 'Essential Courtyard',
        tagline: 'Charming fresh-flower setup for home or small halls',
        priceHint: 'Custom Tailored Quote',
        guestRange: '50 – 150 Guests',
        features: [
          '10-ft Marigold / Pastel Backdrop & Name Banner',
          'Traditional Seating or Cradle Floral Drape',
          'Brass Uruli & Entry Welcome Stand',
          'Clean Setup & Post-Event Dismantling',
        ],
      },
      {
        id: 'cer-signature',
        name: 'Signature Celebration',
        badge: 'Recommended',
        recommended: true,
        tagline: 'Complete theme pavilion with photography-ready lighting',
        priceHint: 'Best Value',
        guestRange: '120 – 350 Guests',
        features: [
          '16-ft Layered Floral Arch or Theme Pavilion',
          'Custom Acrylic / Gold Cutout Signage',
          'Coordinated Centerpieces & Guest Table Styling',
          'Warm Fairy Lights & Spotlight Rig',
          'Optional Balloon-Floral Organic Garlands',
        ],
      },
      {
        id: 'cer-royal',
        name: 'Grand Milestone Gala',
        tagline: 'End-to-end decor, catering, music & kids/family entertainment',
        priceHint: 'All-In Celebration',
        guestRange: '250 – 700 Guests',
        features: [
          'Custom 3D Theme Stage + Interactive Photo Zone',
          'Curated Catering Menu & Live Snack Counters',
          'Light Music / Acoustic Band or DJ Sound System',
          'Special Entry Effects & Confetti Shower',
          'End-to-End Event Manager On Site',
        ],
      },
    ],
  },
  {
    id: 'catering-sfx',
    label: 'Catering, DJ & SFX',
    subtitle: 'Modular hospitality, sound, lighting, and special entry add-ons for any celebration.',
    tiers: [
      {
        id: 'cs-essential',
        name: 'Traditional Feast',
        tagline: 'Authentic Karnataka banana-leaf hospitality',
        priceHint: 'Per-Plate Custom Quote',
        guestRange: '150 – 1,500+ Plates',
        features: [
          'Traditional Banana-Leaf Welcome & Sit-Down Service',
          'Curated Multi-Course South Indian Festive Menu',
          'Uniformed Hygienic Serving Team',
          'Packaged Drinking Water & Dessert Service',
        ],
      },
      {
        id: 'cs-signature',
        name: 'Grand Entry & DJ Suite',
        badge: 'Recommended',
        recommended: true,
        tagline: 'Showstopping Sangeet & reception atmosphere',
        priceHint: 'Most Booked Add-On',
        guestRange: 'All Hall Sizes',
        features: [
          'Pro DJ Console with Line-Array Sound System',
          'Intelligent Moving Heads & Truss Lighting',
          '8 Smokeless Cold Pyros + Low-Fog Cloud Machine',
          'Synchronized Entry Choreography Cueing',
        ],
      },
      {
        id: 'cs-royal',
        name: 'Full Concert & Banquet',
        tagline: 'Festival-scale culinary + concert audiovisual experience',
        priceHint: 'Turnkey Production',
        guestRange: '500 – 2,500+ Guests',
        features: [
          'Multi-Cuisine Royal Buffet + Live Counters',
          '20-ft High-Brightness LED Backdrop Wall',
          'Live Singer / Percussion Ensemble + DJ',
          '16+ Cold Pyros, Sparkler Tunnel & Mirror Aisle',
          'Dedicated Sound & Hospitality Directors',
        ],
      },
    ],
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'srv-weddings',
    title: 'Weddings, Mandaps & Receptions',
    category: 'Flagship Production',
    summary:
      'Complete architectural mandaps, custom lotus reception stages, bridal pathways, and end-to-end wedding coordination across Davangere.',
    deliverables: ['Temple & Modern Mandaps', 'Custom Stage Architecture', 'Aisle & Entrance Styling'],
    image: '/images/srv-weddings.webp',
    eventValue: 'Wedding & Mandap Production',
  },
  {
    id: 'srv-decor',
    title: 'Flower Decoration & Theme Stages',
    category: 'Floral Artistry',
    summary:
      'Handcrafted fresh rose, jasmine, orchid, and marigold installations tailored with precision lighting and royal furnishings.',
    deliverables: ['Fresh Exotic Florals', 'Backlit Theme Backdrops', 'Chandeliers & Drapery'],
    image: '/images/srv-decor.webp',
    eventValue: 'Theme Stage & Reception Decor',
  },
  {
    id: 'srv-catering',
    title: 'Traditional & Banquet Catering',
    category: 'Culinary Hospitality',
    summary:
      'Authentic Karnataka banana-leaf feasts, gourmet wedding buffets, and live culinary counters served with impeccable warmth and hygiene.',
    deliverables: ['Banana-Leaf Oota', 'Royal Chafing Buffets', 'Live Chaat & Sweet Stations'],
    image: '/images/srv-catering.webp',
    eventValue: 'Wedding & Event Catering',
  },
  {
    id: 'srv-haldi-mehendi',
    title: 'Haldi, Mehendi & Naming Ceremonies',
    category: 'Pre-Wedding & Family',
    summary:
      'Vibrant marigold Haldi courtyards, cozy Mehendi lounges, baby showers, and floral-draped cradle naming setups.',
    deliverables: ['Haldi & Mehendi Backdrops', 'Cradle & Baby Shower Themes', 'Milestone Birthdays'],
    image: '/images/srv-haldi-mehendi.webp',
    eventValue: 'Haldi / Mehendi / Naming Ceremony',
  },
  {
    id: 'srv-sfx',
    title: 'Special Entry, Cold Pyro & Effects',
    category: 'Show Moments',
    summary:
      'Unforgettable couple walk-ins featuring smokeless cold sparklers, low-lying dry-ice clouds, mirror walkways, and confetti cannons.',
    deliverables: ['Cold Pyro Walkways', 'Low-Fog Cloud Effect', 'Sparkler Escort Choreography'],
    image: '/images/srv-sfx.webp',
    eventValue: 'DJ, Light Music & Special Entry',
  },
  {
    id: 'srv-dj',
    title: 'Light Music, DJ & Corporate Production',
    category: 'Sound & Lighting',
    summary:
      'Concert-grade sound arrays, intelligent truss lighting, LED walls, live light-music ensembles, and corporate gathering production.',
    deliverables: ['Pro DJ & Live Light Music', 'LED Walls & Concert Truss', 'Corporate & Private Galas'],
    image: '/images/srv-dj.webp',
    eventValue: 'Corporate / Private Gathering',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Turquoise Lotus Horizon Stage',
    category: 'Theme Stages',
    location: 'Davangere Convention Center',
    image: '/images/spot-1.webp',
  },
  {
    id: 'gal-2',
    title: 'White Carved Rose & Jasmine Mandap',
    category: 'Weddings & Mandaps',
    location: 'Davangere Hall',
    image: '/images/gal-white-mandap.webp',
  },
  {
    id: 'gal-3',
    title: 'Golden Lotus Petal Reception Stage',
    category: 'Theme Stages',
    location: 'Shamanur Road Venue',
    image: '/images/srv-weddings.webp',
  },
  {
    id: 'gal-4',
    title: 'Traditional Banana-Leaf Oota Service',
    category: 'Catering',
    location: 'Davangere Kalyana Mantapa',
    image: '/images/cel-catering.webp',
  },
  {
    id: 'gal-5',
    title: 'Saffron & Jasmine Bell Canopy',
    category: 'Weddings & Mandaps',
    location: 'Heritage Lawn, Davangere',
    image: '/images/spot-2.webp',
  },
  {
    id: 'gal-6',
    title: 'Outdoor Sangeet DJ & Dance Floor',
    category: 'Special Entry & DJ',
    location: 'Davangere Courtyard',
    image: '/images/cel-sangeet.webp',
  },
  {
    id: 'gal-7',
    title: 'Bridal Mehendi Circle Joy',
    category: 'Haldi & Mehendi',
    location: 'Siddaveerappa Layout',
    image: '/images/srv-haldi-mehendi.webp',
  },
  {
    id: 'gal-8',
    title: 'Crimson & Gold Lotus Stage',
    category: 'Theme Stages',
    location: 'Davangere Banquet Hall',
    image: '/images/srv-decor.webp',
  },
  {
    id: 'gal-9',
    title: 'Gold Arch Monogram Pavilion',
    category: 'Theme Stages',
    location: 'Davangere Convention Hall',
    image: '/images/spot-3.webp',
  },
  {
    id: 'gal-10',
    title: 'Sacred Homa Fire & Garlands',
    category: 'Weddings & Mandaps',
    location: 'Traditional Mandap',
    image: '/images/gal-ritual-homa.webp',
  },
  {
    id: 'gal-11',
    title: 'Sparkler & Cloud Couple Entry',
    category: 'Special Entry & DJ',
    location: 'Grand Reception Aisle',
    image: '/images/reel-1.webp',
  },
  {
    id: 'gal-12',
    title: 'Royal Brass Chafing Buffet',
    category: 'Catering',
    location: 'Outdoor Garden Dining',
    image: '/images/gal-catering-buffet.webp',
  },
  {
    id: 'gal-13',
    title: 'Golden Haldi Courtyard Couple',
    category: 'Haldi & Mehendi',
    location: 'Davangere Residence',
    image: '/images/gal-haldi-couple.webp',
  },
  {
    id: 'gal-14',
    title: 'Outdoor Saffron Mandap & Lawn',
    category: 'Weddings & Mandaps',
    location: 'Davangere Garden Venue',
    image: '/images/cel-weddings.webp',
  },
  {
    id: 'gal-15',
    title: 'Twilight Garden Reception & Pergola',
    category: 'Special Entry & DJ',
    location: 'Heritage Lawn Gala',
    image: '/images/spot-5.webp',
  },
  {
    id: 'gal-16',
    title: 'Magenta & Gold Floral Stage',
    category: 'Theme Stages',
    location: 'Bapuji Convention Hall',
    image: '/images/brochure-2.webp',
  },
  {
    id: 'gal-17',
    title: 'Joyful Family Banana-Leaf Buffet',
    category: 'Catering',
    location: 'Davangere Mantapa',
    image: '/images/brochure-3.webp',
  },
  {
    id: 'gal-18',
    title: 'Chandelier & Greenery Reception',
    category: 'Theme Stages',
    location: 'Davangere Pavilion',
    image: '/images/spot-4.webp',
  },
  {
    id: 'gal-19',
    title: 'Marigold & Uruli Welcome Arch',
    category: 'Haldi & Mehendi',
    location: 'Home Courtyard Setup',
    image: '/images/gal-decor-marigold.webp',
  },
  {
    id: 'gal-20',
    title: 'Mirror Aisle Fairy-Light Entry',
    category: 'Special Entry & DJ',
    location: 'Evening Lawn Reception',
    image: '/images/gal-sfx-mirror.webp',
  },
  {
    id: 'gal-21',
    title: 'Ivory Floral Swing Lounge',
    category: 'Haldi & Mehendi',
    location: 'Intimate Bridal Corner',
    image: '/images/gal-decor-lounge.webp',
  },
  {
    id: 'gal-22',
    title: 'Candid Heritage Pillar Portrait',
    category: 'Weddings & Mandaps',
    location: 'Davangere Courtyard',
    image: '/images/brochure-4.webp',
  },
  {
    id: 'gal-23',
    title: 'Grand Ballroom DJ & Spotlights',
    category: 'Special Entry & DJ',
    location: 'Sangeet Night',
    image: '/images/gal-dj-ballroom.webp',
  },
  {
    id: 'gal-24',
    title: 'South Indian Banana-Leaf Service',
    category: 'Catering',
    location: 'Muhurtham Dining Hall',
    image: '/images/gal-catering-leaf.webp',
  },
  {
    id: 'gal-25',
    title: 'Outdoor Marigold & Jasmine Aisle',
    category: 'Weddings & Mandaps',
    location: 'Davangere Heritage Lawn',
    image: '/images/gal-decor-aisle.webp',
  },
  {
    id: 'gal-26',
    title: 'Crimson & Ivory Bridal Canopy',
    category: 'Haldi & Mehendi',
    location: 'Siddaveerappa Courtyard',
    image: '/images/gal-decor-crimson.webp',
  },
  {
    id: 'gal-27',
    title: 'Crystal Shimmer & White Rose Stage',
    category: 'Theme Stages',
    location: 'Davangere Convention Center',
    image: '/images/gal-decor-shimmer.webp',
  },
  {
    id: 'gal-28',
    title: 'Sacred Wedding Rings & Henna',
    category: 'Weddings & Mandaps',
    location: 'Davangere Muhurtham',
    image: '/images/gal-rings-hands.webp',
  },
  {
    id: 'gal-29',
    title: 'Traditional Ring-Search Celebration',
    category: 'Weddings & Mandaps',
    location: 'Family Mandap Ritual',
    image: '/images/gal-ritual-games.webp',
  },
  {
    id: 'gal-30',
    title: 'Candid Family Joy & Blessings',
    category: 'Weddings & Mandaps',
    location: 'Davangere Kalyana Mantapa',
    image: '/images/gal-ritual-joy.webp',
  },
];

export const BROCHURES: BrochureItem[] = [
  {
    id: 'royal-weddings-lookbook',
    title: 'Royal Weddings & Mandap Lookbook',
    subtitle: 'Architectural Mandaps, Temple Pillars & Fresh Floral Canopies',
    category: 'Weddings',
    pageCount: '4 Pages • Instant PDF',
    description:
      'Explore our signature South Indian mandap structures, marigold-jasmine canopies, and aisle concepts designed for Davangere wedding halls.',
    highlights: [
      'Carved pillar & temple mandap floorplans',
      'Fresh mallige, rose & marigold colour palettes',
      'Muhurtham timing & staging checklist',
    ],
    coverImage: '/images/brochure-1.webp',
    pages: [
      {
        heading: 'Signature Mandap Architecture',
        summary:
          'Every Mahotsav mandap is engineered for clear guest visibility, safe homa ventilation, and timeless photography.',
        bullets: [
          {
            title: 'Carved Pillar Mandaps (16ft – 24ft)',
            detail: 'Hand-finished ivory and antique-gold columns crowned with dense fresh floral arches.',
          },
          {
            title: 'Hanging Mallige & Rose Canopies',
            detail: 'Hundreds of hand-strung jasmine strands paired with crimson roses and brass temple bells.',
          },
          {
            title: 'Aisle & Entrance Storytelling',
            detail: 'Brass urulis, floral rangoli medallions, and warm deepam clusters welcoming every guest.',
          },
        ],
      },
      {
        heading: 'Pre-Wedding & Family Ceremonies',
        summary:
          'Cohesive decor transitions from morning Haldi courtyards to afternoon Mehendi lounges and naming ceremonies.',
        bullets: [
          {
            title: 'Haldi Marigold Pavilions',
            detail: 'Vibrant yellow and orange floral walls, brass baths, and comfortable family seating.',
          },
          {
            title: 'Mehendi & Cradle Naming Setups',
            detail: 'Pastel drapes, floral hoops, and custom-adorned wooden cradles for naming blessings.',
          },
          {
            title: 'Turnkey Setup & Breakdown',
            detail: 'Seamless overnight installation so ceremonies begin calmly at 6:00 AM.',
          },
        ],
      },
    ],
  },
  {
    id: 'theme-stages-catalogue',
    title: 'Reception Stages & SFX Production',
    subtitle: 'Lotus Horizon Stages, Custom Monograms, Cold Pyro & DJ',
    category: 'Stages & SFX',
    pageCount: '4 Pages • Instant PDF',
    description:
      'A curated showcase of our signature backlit lotus stages, gold arch pavilions, couple entries, and concert lighting rigs.',
    highlights: [
      '24ft to 40ft modular reception stage themes',
      'Smokeless cold pyro & low-fog entry packages',
      'Line-array DJ, light music & LED backdrop options',
    ],
    coverImage: '/images/brochure-2.webp',
    pages: [
      {
        heading: 'Illuminated Theme Stage Editions',
        summary:
          'High-contrast architectural stages crafted to make your reception portraits luminous from every angle.',
        bullets: [
          {
            title: 'Backlit Lotus & Petal Horizons',
            detail: 'Custom-fabricated layered petals with warm gold trim and programmable mood lighting.',
          },
          {
            title: 'Royal Gold Monogram Arches',
            detail: 'Bespoke couple initials framed by floral chandeliers and carved velvet diwans.',
          },
          {
            title: 'Botanical Crystal Pavilions',
            detail: 'Suspended chandeliers paired with cascading greenery and ivory floral borders.',
          },
        ],
      },
      {
        heading: 'Grand Entry & Concert Audio-Visuals',
        summary:
          'Synchronize music, smoke-free pyrotechnics, and intelligent lighting for unforgettable evening reveals.',
        bullets: [
          {
            title: 'Cloud-Walk & Cold Sparkler Aisles',
            detail: 'Indoor-safe, smokeless cold pyro fountains paired with dense low-lying dry-ice clouds.',
          },
          {
            title: 'Pro DJ & Light Music Ensembles',
            detail: 'Acoustic ensembles, percussionists, and high-energy DJs for Sangeet and reception nights.',
          },
          {
            title: 'LED Walls & Truss Lighting',
            detail: 'Seamless visual backdrops and intelligent moving-head beams for dancing.',
          },
        ],
      },
    ],
  },
  {
    id: 'catering-hospitality-guide',
    title: 'Feast & Hospitality Menu Guide',
    subtitle: 'Authentic Banana-Leaf Oota, Live Counters & Royal Buffets',
    category: 'Catering',
    pageCount: '4 Pages • Instant PDF',
    description:
      'Plan memorable wedding and milestone dining with authentic Davangere & South Indian delicacies and disciplined hospitality.',
    highlights: [
      'Traditional Karnataka Muhurtham Oota formats',
      'Live dosa, chaat & artisanal sweet counters',
      'Uniformed service & strict hygiene protocols',
    ],
    coverImage: '/images/brochure-3.webp',
    pages: [
      {
        heading: 'Traditional Banana-Leaf Feasts',
        summary:
          'Time-honoured Karnataka hospitality served hot in disciplined panktis with brass buckets and courteous staff.',
        bullets: [
          {
            title: 'Classic Muhurtham Breakfast & Lunch',
            detail: 'Traditional sweets, kosambari, palya, holige, payasa, and fragrant rice preparations.',
          },
          {
            title: 'Dedicated Elder & VIP Care',
            detail: 'Comfortable chair-table banana-leaf setups with attentive refill pacing.',
          },
          {
            title: 'Spotless Kitchen Standards',
            detail: 'RO-purified cooking water, fresh cold-pressed oils, and gloved serving teams.',
          },
        ],
      },
      {
        heading: 'Reception Buffets & Live Counters',
        summary:
          'Elegantly styled gold-rim chafing displays paired with interactive live stations for evening receptions.',
        bullets: [
          {
            title: 'Live Culinary Stations',
            detail: 'Artisanal chaats, live tandoor/tawa stations, hot jalebi-rabri, and filter coffee bars.',
          },
          {
            title: 'Scalable Capacity (150 – 2,500+)',
            detail: 'Parallel buffet islands engineered to eliminate guest queue bottlenecks.',
          },
        ],
      },
    ],
  },
  {
    id: 'complete-planning-checklist',
    title: 'Davangere Celebration Planning Dossier',
    subtitle: 'Timelines, Package Tiers & Venue Coordination Blueprint',
    category: 'Planning',
    pageCount: '4 Pages • Instant PDF',
    description:
      'Your complete roadmap from first venue walkthrough to final bidai/exit — built specifically for Davangere celebrations.',
    highlights: [
      '90-day to event-day production calendar',
      'Hall power, truss & floral load guidelines',
      'Direct WhatsApp & studio consultation guide',
    ],
    coverImage: '/images/brochure-4.webp',
    pages: [
      {
        heading: 'The 4-Stage Mahotsav Blueprint',
        summary:
          'Structured planning removes last-minute stress for parents and couples across multi-day weddings.',
        bullets: [
          {
            title: '60–90 Days Prior: Concept & Lock',
            detail: 'Reserve your date, finalize mandap & stage concepts, and lock catering guest estimates.',
          },
          {
            title: '15 Days Prior: Venue Walkthrough',
            detail: 'On-site measurement of stage dimensions, generator backups, and guest flow.',
          },
          {
            title: 'Event Eve & Morning Setup',
            detail: 'Overnight structural build and fresh-flower placement completed well before auspicious timings.',
          },
        ],
      },
      {
        heading: 'Studio Contact & Consultation',
        summary:
          'Visit our Siddaveerappa Layout studio in Davangere any day of the week for samples and bespoke quotations.',
        bullets: [
          {
            title: 'Studio Location',
            detail: BUSINESS_INFO.address,
          },
          {
            title: 'Direct Concierge',
            detail: `${BUSINESS_INFO.phoneDisplay}  •  ${BUSINESS_INFO.hours}`,
          },
        ],
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Shruti & Karthik Gowda',
    event: 'Wedding & Grand Reception',
    venue: 'Davangere Convention Hall',
    quote:
      'Mahotsav Events transformed our reception hall with the illuminated lotus stage and handled our morning temple mandap effortlessly. Our guests still talk about the fresh jasmine fragrance and punctual coordination.',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Raghavendra & Family',
    event: 'Muhurtham & Traditional Catering',
    venue: 'Shamanur Road Mantapa, Davangere',
    quote:
      'From 6 AM setup to serving over 1,200 guests on banana leaves without a single delay, the entire team was courteous, calm, and deeply respectful of our traditions.',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Ananya & Vivek Patil',
    event: 'Haldi, Sangeet DJ & Cold Pyro Entry',
    venue: 'Siddaveerappa Layout Courtyard',
    quote:
      'The cloud-walk with cold pyro gave us goosebumps! Their lighting, DJ curation, and marigold Haldi backdrop looked straight out of a magazine while staying right inside our budget.',
    rating: 5,
  },
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding & Mandap Production',
  'Theme Stage & Reception Decor',
  'Wedding & Event Catering',
  'Haldi / Mehendi / Naming Ceremony',
  'Birthday / Anniversary Celebration',
  'DJ, Light Music & Special Entry',
  'Corporate / Private Gathering',
];

export const GUEST_SCALE_OPTIONS = [
  '100 – 250 Guests (Intimate)',
  '250 – 500 Guests (Classic)',
  '500 – 1,000 Guests (Grand)',
  '1,000 – 2,500+ Guests (Royal)',
];

export const TIMELINE_OPTIONS = [
  'Within 1 Month',
  '1 – 3 Months Away',
  '3 – 6 Months Away',
  '6+ Months Away',
];
