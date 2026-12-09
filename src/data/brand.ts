import type { EnquiryType, ReviewTheme } from '../types/jewellery.ts';

export const BRAND_INFO = {
  name: 'Jewel Ishq',
  tagline: 'Discover Jewellery for Your Most Beautiful Moments.',
  category: 'Jewellery Store',
  officialWebsite: 'https://jewelishq.com',
  phoneDisplay: '+91 96531 15512',
  phoneHref: 'tel:+919653115512',
  address: {
    line1: 'Ground Floor, Mahavir Gully, Natraj Market',
    line2: 'Shop No. 19 and 20, Malad West',
    cityStatePostal: 'Mumbai, Maharashtra 400064, India',
    full: 'Ground Floor, Mahavir Gully, Natraj Market, Shop No. 19 and 20, Mumbai, Maharashtra 400064, India',
  },
  googleRating: '4.9',
  googleReviewCount: 192,
  hoursNote: 'Open today · Closes at 9:30 PM',
  hoursDisclaimer:
    'Listing indicates closing at 9:30 PM. Please call +91 96531 15512 to confirm weekly or festive hours before visiting.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jewel+Ishq+Mahavir+Gully+Natraj+Market+Shop+19+20+Malad+West+Mumbai+400064',
  mapsEmbedQuery:
    'https://maps.google.com/maps?q=Natraj+Market,+Malad+West,+Mumbai,+Maharashtra+400064&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const WHY_JEWEL_ISHQ_PILLARS = [
  {
    index: '01',
    title: 'Beautiful Collection',
    description:
      'Explore a wide range of attractive and unique jewellery designs curated for contemporary tastes and traditional celebrations.',
  },
  {
    index: '02',
    title: 'Wedding & Bridal Focus',
    description:
      'Discover jewellery styles suited for wedding shopping, bridal ceremonies, sangeet evenings, and family celebrations.',
  },
  {
    index: '03',
    title: 'Helpful & Patient Staff',
    description:
      'Customers highlight our polite, patient sales team who take the time to assist you while exploring different designs.',
  },
  {
    index: '04',
    title: 'Quality-Focused Selection',
    description:
      'Guests consistently appreciate the finish, detailing, and visual presentation of pieces across our showcase.',
  },
  {
    index: '05',
    title: 'Value & Reasonable Pricing',
    description:
      'Multiple customer reviews note reasonable pricing paired with a warm, unhurried in-store shopping experience.',
  },
] as const;

export const VERIFIED_FEEDBACK_THEMES: ReviewTheme[] = [
  {
    id: 'theme-collection',
    title: 'Beautiful & Unique Jewellery Collection',
    summary:
      'Reviewers frequently mention the wide variety of expressive jewellery styles, from bridal ensembles to fashion pieces.',
    categoryLabel: 'Collection Variety',
  },
  {
    id: 'theme-bridal',
    title: 'Wedding & Bridal Shopping Destination',
    summary:
      'Bridal jewellery and wedding shopping appear consistently across customer reviews for Malad and Mumbai shoppers.',
    categoryLabel: 'Bridal & Wedding',
  },
  {
    id: 'theme-staff',
    title: 'Polite, Patient Customer Assistance',
    summary:
      'Customers appreciate sales staff who offer calm, attentive guidance and give shoppers unhurried time to choose.',
    categoryLabel: 'In-Store Service',
  },
  {
    id: 'theme-quality',
    title: 'Attractive Designs & Finishing',
    summary:
      'Shoppers highlight appealing silhouettes and careful visual presentation across necklace sets, earrings, and fashion pieces.',
    categoryLabel: 'Design & Finish',
  },
  {
    id: 'theme-pricing',
    title: 'Reasonable Pricing & Value',
    summary:
      'Multiple reviews praise the thoughtful balance between visual elegance and accessible pricing for occasion wear.',
    categoryLabel: 'Value',
  },
  {
    id: 'theme-experience',
    title: 'Memorable Shopping Experience',
    summary:
      'Overall satisfaction with the welcoming store atmosphere at Natraj Market earns Jewel Ishq a 4.9/5 rating across 192 reviews.',
    categoryLabel: 'Customer Trust',
  },
];

export const ENQUIRY_TYPES: EnquiryType[] = [
  'Bridal Jewellery',
  'Wedding Jewellery',
  'Product Information',
  'Collection Enquiry',
  'Store Visit',
  'Other',
];

export interface NavLinkItem {
  label: string;
  to: string;
  hasMegaMenu?: boolean;
}

export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Collections', to: '/collections', hasMegaMenu: true },
  { label: 'Bridal Edit', to: '/bridal-edit' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];
