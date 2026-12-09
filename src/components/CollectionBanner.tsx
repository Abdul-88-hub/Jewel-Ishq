import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRIDAL_CAMPAIGN_IMAGE } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function CollectionBanner() {
  const { openEnquiryModal } = useStore();

  return (
    <section className="bg-burgundy text-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-dark-plum">
              <JewelleryVisual
                src={BRIDAL_CAMPAIGN_IMAGE}
                alt="The Bridal Edit campaign showcasing multi-layered bridal necklace and matching jhumka earrings"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              The Bridal Edit
            </p>
            <h2 className="font-serif text-[28px] sm:text-[38px] lg:text-[42px] font-normal text-white leading-[1.12]">
              Every Bride Deserves Her Own Kind of{' '}
              <span className="italic text-champagne">Sparkle.</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-on-dark-muted leading-[1.7]">
              Explore bridal and wedding jewellery styles curated for pheras, sangeet evenings, and family celebrations. Visit our Malad West boutique to view coordinated sets in person.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/bridal-edit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-champagne text-dark-plum text-xs font-semibold hover:bg-soft-champagne transition-colors whitespace-nowrap"
              >
                <span>Explore Bridal Edit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiryModal({ enquiryType: 'Bridal Jewellery' })}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-full border border-champagne/60 text-champagne text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
