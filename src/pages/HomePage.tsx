import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../data/brand.ts';
import { COLLECTION_CATEGORIES, SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import { CategoryGrid } from '../components/CategoryGrid.tsx';
import { CollectionBanner } from '../components/CollectionBanner.tsx';
import { HeroSection } from '../components/HeroSection.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { Newsletter } from '../components/Newsletter.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { ReviewCarousel } from '../components/ReviewCarousel.tsx';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { StoreLocationSection } from '../components/StoreLocationSection.tsx';

export function HomePage() {
  // 8 categories -> 4 rows of 2 on mobile, 2 rows of 4 on desktop
  const displayCategories = COLLECTION_CATEGORIES;

  // 4 New Arrivals -> 2x2 on mobile, 4x1 on desktop
  const newArrivals = SHOWCASE_PRODUCTS.filter((p) => p.newArrival).slice(0, 4);

  // 4 Featured Collection highlights -> 2x2 on mobile, 4x1 on desktop
  const featuredShowcase = SHOWCASE_PRODUCTS.filter((p) => !newArrivals.includes(p)).slice(0, 4);
  const storyProduct = SHOWCASE_PRODUCTS[1]; // Noor Medallion Necklace Set

  return (
    <>
      <PageSeo
        title="Jewel Ishq — Bridal, Wedding & Occasion Jewellery in Malad, Mumbai"
        description="Discover bridal, wedding, necklace sets, statement earrings, and occasion-wear jewellery at Jewel Ishq, Natraj Market, Malad West, Mumbai."
      />

      {/* 1. Mobile-First Hero Section */}
      <HeroSection />

      {/* 2. Shop By Category (2 cols mobile, 3 tablet, 4 desktop) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-9">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                Browse Categories
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink leading-tight">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Collections</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <CategoryGrid categories={displayCategories} />
        </div>
      </section>

      {/* 3. New Arrivals (2 cols mobile, 4 cols desktop) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-blush/45 border-y border-soft-champagne/70">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="flex items-end justify-between gap-4 mb-6 sm:mb-9">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                  Fresh Showcase
                </p>
                <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink leading-tight">
                  New Arrivals
                </h2>
              </div>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline whitespace-nowrap shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <ProductGrid products={newArrivals} />
        </div>
      </section>

      {/* 4. Promotional Collection Banner (The Bridal Edit) */}
      <CollectionBanner />

      {/* 5. Featured Jewellery Collection (2 cols mobile, 4 cols desktop) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="flex items-end justify-between gap-4 mb-6 sm:mb-9">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                  Curated Highlights
                </p>
                <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink leading-tight">
                  Featured Jewellery
                </h2>
              </div>
              <Link
                to="/collections"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline whitespace-nowrap shrink-0"
              >
                <span>Explore All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <ProductGrid products={featuredShowcase} />
        </div>
      </section>

      {/* 6. Brand Introduction */}
      <section className="py-12 sm:py-16 lg:py-20 bg-pale-gold/45 border-y border-soft-champagne/70">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                About Jewel Ishq
              </p>
              <h2 className="font-serif text-[26px] sm:text-[34px] font-medium text-ink leading-tight">
                Jewellery Is More Than an Accessory. It&apos;s a Feeling.
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.7]">
                At Jewel Ishq, discovering jewellery is designed to be an enjoyable, unhurried, and personal experience. Customers visit our Natraj Market boutique for our wide bridal and occasion collection, thoughtful pricing, and patient staff assistance.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm font-medium text-plum">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="w-4 h-4 fill-champagne text-champagne" />
                  <span>{BRAND_INFO.googleRating}/5 Google Rating</span>
                </span>
                <span aria-hidden="true" className="text-ink-muted">·</span>
                <span className="tabular-nums">{BRAND_INFO.googleReviewCount} Customer Reviews</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] sm:aspect-[4/5] max-w-[460px] mx-auto rounded-[16px] overflow-hidden bg-white shadow-[0_8px_24px_rgba(41,35,38,0.08)]">
                <JewelleryVisual
                  src={storyProduct.mainImage}
                  alt="Heritage necklace set with pearl-inspired drops on travertine stone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Feedback Highlights */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <ReviewCarousel />
        </div>
      </section>

      {/* 8. Visit Our Store (Malad West) */}
      <section className="py-12 sm:py-16 bg-pale-gold/35 border-t border-soft-champagne/70">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <StoreLocationSection />
        </div>
      </section>

      {/* 9. Newsletter / Store Updates */}
      <Newsletter />
    </>
  );
}
