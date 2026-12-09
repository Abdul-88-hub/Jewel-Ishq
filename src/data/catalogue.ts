import type { CollectionCategory, ShowcaseProduct } from '../types/jewellery.ts';

export const HERO_EDITORIAL_IMAGE = '/src/assets/images/hero_bridal_editorial_1796825062194.jpg';
export const BRIDAL_CAMPAIGN_IMAGE = '/src/assets/images/bridal_edit_campaign_1796825062243.jpg';

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  {
    slug: 'bridal-jewellery',
    title: 'Bridal Jewellery',
    shortTitle: 'Bridal',
    description: 'Signature bridal statements crafted in spirit for wedding ceremonies and pheras.',
    editorialLead:
      'Every bridal silhouette is composed to frame your lehenga or saree with balanced radiance, pairing sculptural necklaces with harmonious ear and forehead accents.',
    image: '/src/assets/images/bridal_edit_campaign_1796825062243.jpg',
    featuredOnHome: true,
    displayOrder: 1,
  },
  {
    slug: 'wedding-jewellery',
    title: 'Wedding Jewellery',
    shortTitle: 'Wedding',
    description: 'Regal chokers and festive ensembles suited for wedding guests and family celebrations.',
    editorialLead:
      'Designed for mehendi mornings, sangeet nights, and wedding receptions where rich heritage styling meets comfortable all-evening wearability.',
    image: '/src/assets/images/collection_wedding_choker_1796825062869.jpg',
    featuredOnHome: true,
    displayOrder: 2,
  },
  {
    slug: 'necklace-sets',
    title: 'Necklace Sets',
    shortTitle: 'Necklace Sets',
    description: 'Coordinated necklace and earring silhouettes with refined stone and pearl-inspired drops.',
    editorialLead:
      'Thoughtfully proportioned collar, choker, and haar sets paired with matching earrings so your neckline styling feels effortlessly complete.',
    image: '/src/assets/images/collection_necklace_set_1796825062361.jpg',
    featuredOnHome: true,
    displayOrder: 3,
  },
  {
    slug: 'earrings',
    title: 'Statement Earrings',
    shortTitle: 'Earrings',
    description: 'Chandbalis, tiered jhumkas, and sculpted drops that illuminate every turn.',
    editorialLead:
      'From heirloom-inspired chandbalis to lightweight contemporary drops, discover earrings that stand beautifully on their own or complete a bridal suite.',
    image: '/src/assets/images/collection_statement_earrings_1796825062367.jpg',
    featuredOnHome: true,
    displayOrder: 4,
  },
  {
    slug: 'party-wear',
    title: 'Party-Wear Jewellery',
    shortTitle: 'Party Wear',
    description: 'Sleek architectural collars and luminous drops for cocktail evenings and receptions.',
    editorialLead:
      'Modern Indian celebration pieces featuring clean silhouettes, subtle sparkle, and effortless transition from evening drapes to Indo-western tailoring.',
    image: '/src/assets/images/collection_party_contemporary_1796825062934.jpg',
    featuredOnHome: true,
    displayOrder: 5,
  },
  {
    slug: 'fashion-jewellery',
    title: 'Fashion Jewellery',
    shortTitle: 'Fashion',
    description: 'Contemporary occasion designs curated for modern wardrobes and thoughtful gifting.',
    editorialLead:
      'Expressive fashion jewellery selections celebrating modern Indian styling—ideal for festive gatherings, milestone gifts, and elevated everyday looks.',
    image: '/src/assets/images/hero_bridal_editorial_1796825062194.jpg',
    featuredOnHome: true,
    displayOrder: 6,
  },
  {
    slug: 'bridal-sets',
    title: 'Bridal Sets',
    shortTitle: 'Bridal Sets',
    description: 'Complete coordinated bridal suites uniting neckpieces, earrings, and headpieces.',
    editorialLead:
      'Harmonious multi-piece bridal pairings curated to simplify wedding trousseau selection at our Malad West boutique.',
    plateType: 'royal-bridal-choker',
    featuredOnHome: false,
    displayOrder: 7,
  },
  {
    slug: 'imitation-jewellery',
    title: 'Imitation Jewellery',
    shortTitle: 'Imitation',
    description: 'Accessible fashion and occasion-wear jewellery prized for detailing and value.',
    editorialLead:
      'Explore finely finished imitation jewellery designs appreciated by our shoppers for attractive craftsmanship and approachable pricing.',
    plateType: 'layered-wedding-haar',
    featuredOnHome: false,
    displayOrder: 8,
  },
];

export const SHOWCASE_PRODUCTS: ShowcaseProduct[] = [
  {
    id: 'ji-bridal-01',
    slug: 'maharani-velvet-bridal-haar-set',
    name: 'Maharani Heritage Bridal Set',
    categorySlug: 'bridal-jewellery',
    categoryName: 'Bridal Jewellery',
    jewelleryType: 'Bridal Necklace & Jhumka Set',
    occasion: 'Bridal Ceremony',
    designStyle: 'Heritage Bridal',
    tone: 'Champagne Gold & Ruby-Emerald Hues',
    description:
      'An illustrative bridal showcase pairing an articulated crescent necklace with pearl-trimmed tiered jhumkas and delicate ear chains. Enquire with our store team to view current bridal sets in person.',
    stylingNote:
      'Pairs gracefully with deep plum, crimson, or ivory bridal lehengas with sweetheart or wide-scoop necklines.',
    mainImage: '/src/assets/images/bridal_edit_campaign_1796825062243.jpg',
    tags: ['Bridal Edit', 'Wedding Shopping', 'Statement Necklace'],
    featured: true,
    newArrival: true,
    displayOrder: 1,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-necklace-02',
    slug: 'noor-pearl-medallion-necklace-set',
    name: 'Noor Medallion Necklace Set',
    categorySlug: 'necklace-sets',
    categoryName: 'Necklace Sets',
    jewelleryType: 'Necklace & Drop Earrings Set',
    occasion: 'Festive Occasions',
    designStyle: 'Filigree & Pearl Drops',
    tone: 'Antique Champagne & Ivory Pearl Tones',
    description:
      'Intricate floral medallion links edged with luminous pearl-inspired drops and coordinated earrings. Crafted as an editorial showcase representing our heritage-inspired necklace collection.',
    stylingNote:
      'Complements Banarasi silk sarees, pastel anarkalis, and daytime wedding ceremonies.',
    mainImage: '/src/assets/images/collection_necklace_set_1796825062361.jpg',
    tags: ['Necklace Sets', 'Festive', 'Pearl Drops'],
    featured: true,
    newArrival: true,
    displayOrder: 2,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-earrings-03',
    slug: 'chandni-chandbali-jhumka-pair',
    name: 'Chandni Chandbali & Jhumka Pair',
    categorySlug: 'earrings',
    categoryName: 'Statement Earrings',
    jewelleryType: 'Statement Earrings',
    occasion: 'Sangeet & Mehendi',
    designStyle: 'Sculptural Jhumka & Chandbali',
    tone: 'Warm Gold, Turquoise & Pearl Accents',
    description:
      'Sculpted crescent chandbali framing a filigree bell jhumka finished with clustered pearl-like droplets. Designed to shine independently without a heavy neckpiece.',
    stylingNote:
      'Style with sleek low buns, braided hair adorned with fresh mogra, and embroidered dupattas.',
    mainImage: '/src/assets/images/collection_statement_earrings_1796825062367.jpg',
    tags: ['Earrings', 'Chandbali', 'Jhumka'],
    featured: true,
    newArrival: true,
    displayOrder: 3,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-wedding-04',
    slug: 'zoya-filigree-wedding-choker',
    name: 'Zoya Filigree Wedding Choker',
    categorySlug: 'wedding-jewellery',
    categoryName: 'Wedding Jewellery',
    jewelleryType: 'Choker & Stud Earrings Set',
    occasion: 'Wedding Celebrations',
    designStyle: 'Kundan & Polki Inspired',
    tone: 'Gold-Toned, Berry & Emerald Accents',
    description:
      'An airy lattice choker centered with a teardrop pendant and matching stud-drop earrings. Illustrated for families planning coordinated wedding and reception ensembles.',
    stylingNote:
      'Sits cleanly along the collarbone above high-neck blouses or structured velvet cholis.',
    mainImage: '/src/assets/images/collection_wedding_choker_1796825062869.jpg',
    tags: ['Wedding Jewellery', 'Choker', 'Bridal Guest'],
    featured: true,
    newArrival: false,
    displayOrder: 4,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-party-05',
    slug: 'aria-modern-collar-cocktail-set',
    name: 'Aria Contemporary Collar Set',
    categorySlug: 'party-wear',
    categoryName: 'Party-Wear Jewellery',
    jewelleryType: 'Collar Necklace & Linear Drops',
    occasion: 'Reception & Cocktail',
    designStyle: 'Contemporary Collar',
    tone: 'Champagne Gold & Emerald Hints',
    description:
      'Geometric sculpted collar paired with clean linear drop earrings. Highlights our contemporary party-wear direction for modern cocktail receptions and festive soirées.',
    stylingNote:
      'Ideal with draped satin sarees, monochrome organza, and contemporary Indo-western silhouettes.',
    mainImage: '/src/assets/images/collection_party_contemporary_1796825062934.jpg',
    tags: ['Party Wear', 'Cocktail', 'Contemporary'],
    featured: true,
    newArrival: true,
    displayOrder: 5,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-fashion-06',
    slug: 'meher-bridal-portrait-ensemble',
    name: 'Meher Signature Bridal Portrait Suite',
    categorySlug: 'fashion-jewellery',
    categoryName: 'Fashion Jewellery',
    jewelleryType: 'Choker, Chandbali & Maang Tikka',
    occasion: 'Bridal Ceremony',
    designStyle: 'Heritage Bridal',
    tone: 'Champagne Gold, Pearl & Deep Berry',
    description:
      'Editorial campaign pairing a layered bridal choker, statement chandbali earrings, and delicate maang tikka. Visit our Malad West store to explore coordinated bridal sets tailored to your outfit.',
    stylingNote:
      'Styled for luminous twilight ceremonies and classic royal plum bridal palettes.',
    mainImage: '/src/assets/images/hero_bridal_editorial_1796825062194.jpg',
    tags: ['Fashion Jewellery', 'Bridal Styling', 'Complete Look'],
    featured: true,
    newArrival: false,
    displayOrder: 6,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-bridal-set-07',
    slug: 'shahi-bridal-trousseau-suite',
    name: 'Shahi Trousseau Choker Suite',
    categorySlug: 'bridal-sets',
    categoryName: 'Bridal Sets',
    jewelleryType: 'Coordinated Bridal Set',
    occasion: 'Bridal Ceremony',
    designStyle: 'Heritage Bridal',
    tone: 'Champagne Gold & Soft Ivory',
    description:
      'Atelier design plate representing a structured bridal choker with balanced earring proportions. Connect with our store staff to view in-store bridal set pairings.',
    stylingNote:
      'Balanced for multi-layer bridal styling with a secondary long rani haar.',
    plateType: 'royal-bridal-choker',
    tags: ['Bridal Sets', 'Trousseau', 'In-Store Selection'],
    featured: false,
    newArrival: true,
    displayOrder: 7,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-imitation-08',
    slug: 'rangoli-layered-festive-haar',
    name: 'Rangoli Layered Festive Haar',
    categorySlug: 'imitation-jewellery',
    categoryName: 'Imitation Jewellery',
    jewelleryType: 'Layered Fashion Necklace',
    occasion: 'Festive Occasions',
    designStyle: 'Layered Festive',
    tone: 'Antique Gold & Dusty Rose Accents',
    description:
      'Atelier design plate showcasing cascading festive layers crafted for lightweight comfort and celebratory presence.',
    stylingNote:
      'Wear as a single statement focal point over solid silk kurtas or festive drapes.',
    plateType: 'layered-wedding-haar',
    tags: ['Imitation Jewellery', 'Festive', 'Lightweight'],
    featured: false,
    newArrival: false,
    displayOrder: 8,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-bridal-09',
    slug: 'kiran-maang-tikka-jhumka-pairing',
    name: 'Kiran Maang Tikka & Jhumka Pairing',
    categorySlug: 'bridal-jewellery',
    categoryName: 'Bridal Jewellery',
    jewelleryType: 'Bridal Headpiece & Earrings',
    occasion: 'Sangeet & Mehendi',
    designStyle: 'Sculptural Jhumka & Chandbali',
    tone: 'Champagne Gold & Pearl',
    description:
      'Atelier design plate highlighting forehead-framing maang tikka symmetry paired with softly suspended jhumka silhouettes.',
    stylingNote:
      'Suited for haldi and mehendi celebrations where effortless movement matters.',
    plateType: 'matha-patti-jhumka',
    tags: ['Bridal Jewellery', 'Maang Tikka', 'Mehendi'],
    featured: false,
    newArrival: true,
    displayOrder: 9,
    isIllustrativeShowcase: true,
  },
  {
    id: 'ji-earrings-10',
    slug: 'tara-sculptural-drop-earrings',
    name: 'Tara Sculptural Drop Earrings',
    categorySlug: 'earrings',
    categoryName: 'Statement Earrings',
    jewelleryType: 'Contemporary Drop Earrings',
    occasion: 'Everyday Elegance',
    designStyle: 'Contemporary Collar',
    tone: 'Champagne Gold & Ivory',
    description:
      'Atelier design plate for elongated modern drop earrings that bring subtle luminous movement to festive dinners and gifting.',
    stylingNote:
      'Effortless companion for open-hair waves or sleek contemporary silhouettes.',
    plateType: 'sculptural-drop-earrings',
    tags: ['Earrings', 'Gifting', 'Contemporary'],
    featured: false,
    newArrival: false,
    displayOrder: 10,
    isIllustrativeShowcase: true,
  },
];

export function getCategoryBySlug(slug: string): CollectionCategory | undefined {
  return COLLECTION_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProductBySlug(slug: string): ShowcaseProduct | undefined {
  return SHOWCASE_PRODUCTS.find((p) => p.slug === slug);
}
