import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_EDITORIAL_IMAGE } from '../data/catalogue.ts';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function HeroSection() {
  return (
    <section className="bg-ivory border-b border-soft-champagne/60">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          {/* Mobile-first image placed first on < lg for immediate visual craft, right column on desktop */}
          <div className="lg:col-span-7 lg:order-2">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[520px] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-beige shadow-[0_14px_36px_rgba(41,35,38,0.11)]">
              <JewelleryVisual
                src={HERO_EDITORIAL_IMAGE}
                alt="Indian bridal jewellery editorial portrait for Jewel Ishq featuring statement choker and chandbali earrings"
                loading="eager"
                imgClassName="object-cover object-top"
              />
            </div>
          </div>

          {/* Editorial Headline & Primary CTA */}
          <div className="lg:col-span-5 lg:order-1 flex flex-col justify-center pt-1 lg:py-6">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-antique-gold">
              Jewel Ishq · Malad West, Mumbai
            </p>

            <h1 className="mt-3 font-serif text-[34px] sm:text-[44px] lg:text-[52px] font-normal text-ink leading-[1.08] tracking-[-0.01em]">
              Where Every Celebration Finds Its{' '}
              <span className="italic text-plum">Sparkle.</span>
            </h1>

            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-ink-secondary leading-[1.65] max-w-md">
              Discover beautiful bridal, wedding, and occasion-wear jewellery crafted for moments that deserve something special.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 sm:px-7 py-3 rounded-full bg-plum text-white text-xs sm:text-sm font-semibold hover:bg-burgundy transition-colors active:scale-[0.98] whitespace-nowrap"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/bridal-edit"
                className="inline-flex items-center justify-center min-h-[44px] px-5 sm:px-6 py-3 rounded-full border border-plum text-plum text-xs sm:text-sm font-semibold hover:bg-blush transition-colors whitespace-nowrap"
              >
                Bridal Edit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
