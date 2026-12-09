export type CategorySlug =
  | 'bridal-jewellery'
  | 'wedding-jewellery'
  | 'necklace-sets'
  | 'earrings'
  | 'bridal-sets'
  | 'party-wear'
  | 'fashion-jewellery'
  | 'imitation-jewellery';

export type OccasionType =
  | 'Bridal Ceremony'
  | 'Wedding Celebrations'
  | 'Sangeet & Mehendi'
  | 'Reception & Cocktail'
  | 'Festive Occasions'
  | 'Party Wear'
  | 'Everyday Elegance';

export type DesignStyle =
  | 'Heritage Bridal'
  | 'Kundan & Polki Inspired'
  | 'Filigree & Pearl Drops'
  | 'Sculptural Jhumka & Chandbali'
  | 'Contemporary Collar'
  | 'Layered Festive';

export type VisualPlateType =
  | 'royal-bridal-choker'
  | 'matha-patti-jhumka'
  | 'layered-wedding-haar'
  | 'sculptural-drop-earrings';

export interface CollectionCategory {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  editorialLead: string;
  image?: string;
  plateType?: VisualPlateType;
  featuredOnHome: boolean;
  displayOrder: number;
}

export interface ShowcaseProduct {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  jewelleryType: string;
  occasion: OccasionType;
  designStyle: DesignStyle;
  tone: string;
  description: string;
  stylingNote: string;
  mainImage?: string;
  plateType?: VisualPlateType;
  tags: string[];
  featured: boolean;
  newArrival: boolean;
  displayOrder: number;
  isIllustrativeShowcase: boolean;
}

export interface ReviewTheme {
  id: string;
  title: string;
  summary: string;
  categoryLabel: string;
}

export type EnquiryType =
  | 'Bridal Jewellery'
  | 'Wedding Jewellery'
  | 'Product Information'
  | 'Collection Enquiry'
  | 'Store Visit'
  | 'Other';

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  enquiryType: EnquiryType;
  productName?: string;
  productSlug?: string;
  productUrl?: string;
  message: string;
}

export interface EnquiryResponse {
  ok: boolean;
  referenceId: string;
  submittedAt: string;
  message: string;
}
