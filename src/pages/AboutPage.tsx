import { ArrowRight, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { StoreLocationSection } from '../components/StoreLocationSection.tsx';
import { BRAND_INFO, WHY_JEWEL_ISHQ_PILLARS } from '../data/brand.ts';
import { HERO_EDITORIAL_IMAGE } from '../data/catalogue.ts';

export function AboutPage() {
  return (
    <>
      <PageSeo
        title="About Jewel Ishq — Bridal & Occasion Jewellery Store in Malad, Mumbai"
        description="Learn about Jewel Ishq at Natraj Market, Malad West, Mumbai — a bridal, wedding, and fashion jewellery destination rated 4.9/5 across 192 Google reviews."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                About Jewel Ishq
              </p>
              <h1 className="font-serif text-4xl sm:text-[52px] font-medium text-ink leading-[1.1]">
                Jewellery Is More Than an Accessory. It&apos;s a Feeling.
              </h1>
              <p className="text-base text-ink-secondary leading-[1.75]">
                At Jewel Ishq, discovering jewellery is designed to be an enjoyable, unhurried, and personal experience. Located in the heart of Natraj Market, Malad West, Mumbai, our store welcomes brides, families planning wedding shopping, and women seeking expressive designs for festive occasions and everyday celebrations.
              </p>
              <p className="text-sm sm:text-base text-ink-secondary leading-[1.75]">
                Customers visit us for our wide jewellery selection—from statement bridal and wedding ensembles to contemporary fashion and imitation pieces—alongside patient, helpful assistance from our store team.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-medium text-plum">
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <Star className="w-4 h-4 fill-champagne text-champagne" />
                  <span>{BRAND_INFO.googleRating}/5 Google Rating ({BRAND_INFO.googleReviewCount} reviews)</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-antique-gold" />
                  <span>Natraj Market, Malad West</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/5] max-w-[480px] mx-auto rounded-[20px] overflow-hidden bg-beige shadow-[0_16px_40px_rgba(41,35,38,0.12)]">
                <JewelleryVisual
                  src={HERO_EDITORIAL_IMAGE}
                  alt="Jewel Ishq bridal jewellery portrait"
                  imgClassName="object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Customer-Appreciated Pillars
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[42px] font-medium text-ink">
              What Defines the Jewel Ishq Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_JEWEL_ISHQ_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-[16px] bg-white border border-soft-champagne/80 p-7"
              >
                <p className="font-serif text-2xl font-medium text-antique-gold tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-blush transition-colors"
            >
              Contact Our Store
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-pale-gold/45 border-t border-soft-champagne">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <StoreLocationSection />
        </div>
      </section>
    </>
  );
}
