export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/gallery'
  | '/videos'
  | '/events'
  | '/contact';

export const BUSINESS_INFO = {
  name: 'Gulshan Decorators & Caterers',
  shortName: 'GULSHAN',
  subBrand: 'DECORATORS & CATERERS',
  phoneDisplay: '+92 313 2422049',
  phoneHref: 'tel:+923132422049',
  whatsappNumber: '923132422049',
  whatsappUrl: 'https://wa.me/923132422049',
  addressShort: 'Gulshan-e-Iqbal, Karachi, Pakistan',
  addressFull:
    'Shop #1, Memon Arcade, Plot # SB-56, Main University Road, Gulshan 13-B, Gulshan-e-Iqbal, Karachi, Pakistan.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Memon+Arcade+Plot+SB-56+Main+University+Road+Gulshan+13-B+Gulshan-e-Iqbal+Karachi+Pakistan',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Memon+Arcade,+Main+University+Road,+Gulshan+13-B,+Gulshan-e-Iqbal,+Karachi,+Pakistan&output=embed',
  tagline: 'Turning Your Special Moments Into Beautiful Memories.',
  trustStatement: 'Your Celebration. Our Passion. Unforgettable Memories.',
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroStage: '/src/assets/images/hero_wedding_stage_1796064721814.jpg',
  mehndiSetup: '/src/assets/images/service_mehndi_setup_1796064722774.jpg',
  baratWalima: '/src/assets/images/service_barat_walima_1796064723528.jpg',
  cateringFeast: '/src/assets/images/catering_royal_feast_1796064723922.jpg',
  floralEntrance: '/src/assets/images/floral_entrance_walkway_1796064724147.jpg',
  banquetHall: '/src/assets/images/private_corporate_banquet_1796064724461.jpg',
} as const;

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
  enquiryNote: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'wedding-decoration',
    number: '01',
    title: 'Wedding Decoration',
    subtitle: 'Bespoke Stage & Venue Styling',
    description:
      'Architectural floral backdrops, bridal stages, welcoming walkways, and refined guest seating concepts tailored to your venue across Karachi.',
    image: IMAGES.heroStage,
    imageAlt:
      'Luxury Pakistani wedding stage with cascading ivory floral arches, chandeliers, and carved velvet seating',
    items: [
      'Wedding stage decoration',
      'Bridal stage setups',
      'Floral decoration',
      'Wedding entrance decoration',
      'Wedding seating arrangements',
      'Reception decoration',
    ],
    enquiryNote: 'Please confirm availability and custom design options directly with our team.',
  },
  {
    id: 'mehndi-events',
    number: '02',
    title: 'Mehndi Events',
    subtitle: 'Vibrant Festive Traditions',
    description:
      'Warm marigold garlands, handcrafted canopies, brass lanterns, and inviting bolster seating designed for memorable Mehndi and Dholki nights.',
    image: IMAGES.mehndiSetup,
    imageAlt:
      'Traditional Pakistani Mehndi and Dholki event stage with marigold garlands, colorful silk canopies, and lanterns',
    items: [
      'Traditional Mehndi decoration',
      'Colorful floral arrangements',
      'Dholki event setups',
      'Mehndi stage decoration',
      'Traditional seating concepts',
    ],
    enquiryNote: 'Available for indoor halls, lawns, and home courtyard setups.',
  },
  {
    id: 'barat-walima',
    number: '03',
    title: 'Barat & Walima',
    subtitle: 'Royal Ceremony & Reception Backdrops',
    description:
      'Regal gilded arches, crystal candelabras, orchid and rose installations, and coordinated reception table styling for your milestone nights.',
    image: IMAGES.baratWalima,
    imageAlt:
      'Royal Pakistani Barat and Walima stage with white orchids, crimson roses, gilded arches, and mirrored aisle',
    items: [
      'Royal Barat stage decoration',
      'Elegant Walima decoration',
      'Luxury floral backdrops',
      'Reception table arrangements',
    ],
    enquiryNote: 'Custom color palettes and floral densities arranged upon consultation.',
  },
  {
    id: 'catering-services',
    number: '04',
    title: 'Catering Services',
    subtitle: 'Authentic Cuisine & Refined Service',
    description:
      'Thoughtfully prepared Pakistani dishes, live BBQ stations, well-paced buffet service, and organized guest dining presentations.',
    image: IMAGES.cateringFeast,
    imageAlt:
      'Pakistani wedding catering buffet in hammered copper handis with saffron biryani, live BBQ station, and traditional desserts',
    items: [
      'Wedding catering',
      'Buffet arrangements',
      'Pakistani traditional cuisine',
      'BBQ and live food stations',
      'Menu customization',
      'Guest dining arrangements',
    ],
    enquiryNote: 'Final menus, guest counts, and package details are confirmed during consultation.',
  },
  {
    id: 'birthday-private',
    number: '05',
    title: 'Birthday & Private Events',
    subtitle: 'Intimate Family Celebrations',
    description:
      'Curated theme styling, floral table accents, and warm dining arrangements for birthdays, anniversaries, and cherished family gatherings.',
    image: IMAGES.floralEntrance,
    imageAlt:
      'Illuminated floral entrance walkway with champagne roses and warm hanging lanterns for private celebrations',
    items: [
      'Birthday party decoration',
      'Anniversary celebrations',
      'Family gatherings',
      'Private parties',
    ],
    enquiryNote: 'Scaled thoughtfully for intimate indoor gatherings or marquee lawns.',
  },
  {
    id: 'corporate-special',
    number: '06',
    title: 'Corporate & Special Events',
    subtitle: 'Formal & Executive Gatherings',
    description:
      'Polished banquet seating, crisp linen dressing, formal stage framing, and reliable catering coordination for corporate dinners and launches.',
    image: IMAGES.banquetHall,
    imageAlt:
      'Formal banquet hall with ivory linens, gold flatware, crystal glassware, and low floral table centerpieces',
    items: [
      'Corporate event arrangements',
      'Business celebrations',
      'Formal event decoration',
      'Special occasion arrangements',
    ],
    enquiryNote: 'Tailored seating plans and formal dining schedules confirmed directly.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Elegant Decorations',
    description:
      'Thoughtfully composed floral arches, warm chandeliers, and cohesive color palettes crafted to elevate every venue.',
  },
  {
    number: '02',
    title: 'Quality Catering',
    description:
      'Classic Pakistani hospitality expressed through aromatic dishes, live BBQ stations, and attentive buffet presentation.',
  },
  {
    number: '03',
    title: 'Professional Event Arrangements',
    description:
      'Coordinated stage, entrance, lighting, and dining layouts handled smoothly so hosts can stay present with their guests.',
  },
  {
    number: '04',
    title: 'Memorable Celebrations',
    description:
      'Every detail—from the welcoming walkway to the final dessert course—is styled to leave lasting impressions.',
  },
];

export const GALLERY_CATEGORIES = [
  'All Events',
  'Weddings',
  'Mehndi',
  'Barat',
  'Walima',
  'Stage Decoration',
  'Floral Decoration',
  'Catering',
  'Birthday Events',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Events'>;
  tags: Exclude<GalleryCategory, 'All Events'>[];
  image: string;
  aspectClass: string;
  caption: string;
  conceptNote: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Royal Ivory & Maroon Chandelier Stage',
    category: 'Weddings',
    tags: ['Weddings', 'Stage Decoration', 'Floral Decoration'],
    image: IMAGES.heroStage,
    aspectClass: 'aspect-[16/10]',
    caption: 'Sample Showcase Concept · Cascading ivory roses framed by deep maroon velvet drapery.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-2',
    title: 'Marigold & Silk Canopy Mehndi Lounge',
    category: 'Mehndi',
    tags: ['Mehndi', 'Stage Decoration', 'Floral Decoration'],
    image: IMAGES.mehndiSetup,
    aspectClass: 'aspect-[4/3]',
    caption: 'Sample Showcase Concept · Traditional wooden swing seating with brass lanterns and florals.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-3',
    title: 'Gilded Arch Barat & Walima Backdrop',
    category: 'Barat',
    tags: ['Barat', 'Walima', 'Stage Decoration', 'Weddings'],
    image: IMAGES.baratWalima,
    aspectClass: 'aspect-[4/5]',
    caption: 'Sample Showcase Concept · Mirrored aisle runner paired with white orchids and crimson roses.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-4',
    title: 'Copper Handi & Live Charcoal BBQ Buffet',
    category: 'Catering',
    tags: ['Catering', 'Weddings'],
    image: IMAGES.cateringFeast,
    aspectClass: 'aspect-[16/10]',
    caption: 'Sample Showcase Concept · Saffron biryani, live seekh kabab station, and traditional desserts.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-5',
    title: 'Champagne Rose & Crystal Entrance Tunnel',
    category: 'Floral Decoration',
    tags: ['Floral Decoration', 'Walima', 'Weddings'],
    image: IMAGES.floralEntrance,
    aspectClass: 'aspect-[4/3]',
    caption: 'Sample Showcase Concept · Illuminated floral walkway welcoming guests into the main hall.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-6',
    title: 'Candlelit Formal Banquet & Private Dining',
    category: 'Birthday Events',
    tags: ['Birthday Events', 'Walima', 'Catering'],
    image: IMAGES.banquetHall,
    aspectClass: 'aspect-[4/5]',
    caption: 'Sample Showcase Concept · Crisp ivory linens, gold flatware, and floral table runners.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-7',
    title: 'Grand Crystal Candelabra Walima Arrangement',
    category: 'Walima',
    tags: ['Walima', 'Stage Decoration', 'Weddings'],
    image: IMAGES.baratWalima,
    aspectClass: 'aspect-[4/3]',
    caption: 'Sample Showcase Concept · Warm golden architectural lighting across tiered stage arches.',
    conceptNote: 'Sample Showcase Concept',
  },
  {
    id: 'gal-8',
    title: 'Intimate Milestone & Anniversary Table Styling',
    category: 'Stage Decoration',
    tags: ['Stage Decoration', 'Birthday Events', 'Floral Decoration'],
    image: IMAGES.floralEntrance,
    aspectClass: 'aspect-[4/5]',
    caption: 'Sample Showcase Concept · Soft lantern glow and layered rose arrangements for private evenings.',
    conceptNote: 'Sample Showcase Concept',
  },
];

export interface VideoShowcaseItem {
  id: string;
  title: string;
  category: string;
  durationLabel: string;
  thumbnail: string;
  description: string;
  youtubeUrl?: string;
  uploadedVideoUrl?: string;
  isPlaceholder: boolean;
}

export const DEFAULT_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'vid-1',
    title: 'Grand Wedding Stage Floral & Chandelier Setup',
    category: 'Wedding Decoration',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.heroStage,
    description:
      'Sample walkthrough concept illustrating ivory floral arch framing, warm ambient lighting, and bridal stage seating.',
    isPlaceholder: true,
  },
  {
    id: 'vid-2',
    title: 'Vibrant Mehndi & Dholki Courtyard Transformation',
    category: 'Mehndi Highlights',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.mehndiSetup,
    description:
      'Sample preview highlighting marigold garlands, embroidered canopies, and traditional floor bolster arrangements.',
    isPlaceholder: true,
  },
  {
    id: 'vid-3',
    title: 'Royal Walima Mirrored Aisle & Backdrop Reveal',
    category: 'Walima Stage Showcase',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.baratWalima,
    description:
      'Sample stage presentation featuring gilded arches, crystal candelabras, and crisp white floral styling.',
    isPlaceholder: true,
  },
  {
    id: 'vid-4',
    title: 'Traditional Copper Handi Buffet & Live BBQ Station',
    category: 'Catering Presentation',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.cateringFeast,
    description:
      'Sample culinary presentation showcasing aromatic biryani, freshly grilled seekh kababs, and dessert bowls.',
    isPlaceholder: true,
  },
  {
    id: 'vid-5',
    title: 'Illuminated Rose Tunnel & Venue Entrance Styling',
    category: 'Event Transformation',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.floralEntrance,
    description:
      'Sample entrance design preview combining cascading champagne roses with warm hanging brass lanterns.',
    isPlaceholder: true,
  },
  {
    id: 'vid-6',
    title: 'Formal Banquet Table Setting & Behind-the-Scenes Prep',
    category: 'Behind the Scenes',
    durationLabel: 'Showcase Preview',
    thumbnail: IMAGES.banquetHall,
    description:
      'Sample dining setup preview displaying gold tableware, crystal glassware, and low floral table runners.',
    isPlaceholder: true,
  },
];

export interface EventExperience {
  id: string;
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const EVENT_EXPERIENCES: EventExperience[] = [
  {
    id: 'exp-weddings',
    title: 'Wedding Celebrations',
    kicker: 'Complete Ceremony & Reception Styling',
    description:
      'From welcoming floral walkways to focal bridal stages and coordinated guest dining, every element works in harmony to honor your family traditions.',
    highlights: ['Custom Stage Architecture', 'Coordinated Tableware & Seating', 'Warm Ambient Lighting'],
    image: IMAGES.heroStage,
    imageAlt: 'Grand Pakistani wedding stage celebration setup',
  },
  {
    id: 'exp-mehndi',
    title: 'Mehndi Nights',
    kicker: 'Color, Fragrance & Festive Warmth',
    description:
      'Playful marigold drapes, traditional jhoola swings, colorful floor bolsters, and glowing lanterns set an inviting stage for music and celebration.',
    highlights: ['Marigold & Jasmine Garlands', 'Traditional Lounge Seating', 'Festive Lantern Canopy'],
    image: IMAGES.mehndiSetup,
    imageAlt: 'Pakistani Mehndi celebration lounge with marigolds and silk canopies',
  },
  {
    id: 'exp-barat',
    title: 'Barat Celebrations',
    kicker: 'A Grand Welcome for the Groom & Guests',
    description:
      'Statement entrance arches, royal maroon and gold palettes, and dignified stage backdrops create a memorable arrival for both families.',
    highlights: ['Grand Venue Entrances', 'Royal Maroon & Gold Styling', 'Organized Buffet Flow'],
    image: IMAGES.floralEntrance,
    imageAlt: 'Grand floral entrance tunnel for a Pakistani Barat welcome',
  },
  {
    id: 'exp-walima',
    title: 'Walima Receptions',
    kicker: 'Refined Elegance & Soft Candlelight',
    description:
      'Ivory florals, mirrored aisle reflections, crystal candelabras, and crisp banquet seating deliver understated grace for your reception evening.',
    highlights: ['Ivory & Champagne Florals', 'Crystal Candelabra Centerpieces', 'Formal Reception Dining'],
    image: IMAGES.baratWalima,
    imageAlt: 'Elegant Walima reception stage with white orchids and crystal candelabras',
  },
  {
    id: 'exp-birthday',
    title: 'Birthday Parties',
    kicker: 'Milestone Evenings Styled with Care',
    description:
      'Whether hosting an intimate dinner or a lively milestone celebration, our team designs cohesive backdrops, table accents, and guest catering.',
    highlights: ['Custom Focal Backdrops', 'Dedicated Dessert & Cake Table', 'Flexible Guest Seating'],
    image: IMAGES.banquetHall,
    imageAlt: 'Elegant birthday and milestone banquet table arrangement',
  },
  {
    id: 'exp-family',
    title: 'Family Gatherings',
    kicker: 'Warm Hospitality at Home or Venue',
    description:
      'Thoughtful seating, comforting Pakistani cuisine, and effortless coordination for anniversaries, dholkis, and cherished family get-togethers.',
    highlights: ['Home & Lawn Friendly Setups', 'Customized Family Menus', 'Attentive Serving Staff'],
    image: IMAGES.cateringFeast,
    imageAlt: 'Traditional Pakistani feast and catering display for family gatherings',
  },
];

export const CATERING_SHOWCASE_ITEMS = [
  {
    title: 'Traditional Pakistani Dishes',
    description:
      'Classic regional recipes prepared with aromatic whole spices and attentive presentation suited for wedding banquets and family dinners.',
  },
  {
    title: 'Biryani & Pulao',
    description:
      'Fragrant long-grain basmati rice layered with saffron, herbs, and caramelized onions, served hot in traditional chafing vessels.',
  },
  {
    title: 'BBQ & Grilled Specialties',
    description:
      'Live charcoal stations serving freshly grilled seekh kababs, malai boti, and tikka specialties straight to your guests.',
  },
  {
    title: 'Traditional Curries',
    description:
      'Rich, slow-simmered qorma, karahi, and festive gravies paired with crisp freshly baked naan and accompaniments.',
  },
  {
    title: 'Desserts & Sweets',
    description:
      'Chilled kheer garnished with pistachios and almonds, warm traditional mithai selections, and curated sweet stations.',
  },
  {
    title: 'Buffet & Dining Arrangements',
    description:
      'Hammered copper handi displays, organized multi-lane buffet flow, dressed round tables, and courteous service teams.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types of events do you organize?',
    answer:
      'We arrange decorations and catering for weddings, Mehndi and Dholki nights, Barat and Walima receptions, birthday parties, anniversaries, family gatherings, and formal corporate events across Karachi.',
  },
  {
    question: 'Do you provide wedding stage decoration?',
    answer:
      'Yes. We design custom bridal and wedding stage setups, floral backdrops, entrance walkways, and coordinated seating concepts tailored to your venue dimensions and preferred color palette.',
  },
  {
    question: 'Can I request customized decoration?',
    answer:
      'Yes. During consultation, you can share inspiration themes, preferred floral styles, seating layouts, and color palettes, and our team will prepare a tailored arrangement plan based on venue feasibility.',
  },
  {
    question: 'Do you provide catering services?',
    answer:
      'Yes. We offer catering services alongside buffet setup and guest dining arrangements, including traditional Pakistani dishes, rice specialties, live BBQ stations, curries, and desserts.',
  },
  {
    question: 'Can I request a customized catering menu?',
    answer:
      'Yes. Menus are discussed and customized according to your event type, expected guest count, and dining preferences. Final menu selections and pricing are confirmed directly with our team.',
  },
  {
    question: 'How can I get an event quotation?',
    answer:
      'You can submit our Event Booking & Quotation Form with your event date, venue, guest count, and decoration or catering preferences, or message us directly on WhatsApp at +92 313 2422049 for a prompt consultation.',
  },
  {
    question: 'How early should I book my event?',
    answer:
      'We recommend reaching out as soon as your event date and venue are decided—especially during peak wedding seasons in Karachi—so we can check availability and plan your setup smoothly.',
  },
  {
    question: 'Do you provide services across Karachi?',
    answer:
      'Our office is located at Shop #1, Memon Arcade, Main University Road, Gulshan 13-B, Gulshan-e-Iqbal, and we serve venues, marquees, halls, and private residences across Karachi. Please confirm your specific venue location when enquiring.',
  },
];
