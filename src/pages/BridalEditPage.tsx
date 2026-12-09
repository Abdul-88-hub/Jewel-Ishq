import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { BRIDAL_CAMPAIGN_IMAGE, HERO_EDITORIAL_IMAGE, SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';

const CEREMONY_EDITS = [
  {
    step: '01',
    occasion: 'Haldi & Mehendi',
    title: 'Playful Radiance & Sculptural Earrings',
    description:
      'Lightweight chandbalis, pearl-accented jhumkas, and maang tikkas designed for joyful daytime movement and floral styling.',
  },
  {
    step: '02',
    occasion: 'Sangeet Evening',
    title: 'Luminous Chokers & Statement Collars',
    description:
      'Articulated necklaces and coordinated earrings that catch evening spotlight across richly embroidered lehengas and sarees.',
  },
  {
    step: '03',
    occasion: 'The Wedding Ceremony',
    title: 'Complete Bridal Sets & Layered Heritage Haars',
    description:
      'Balanced multi-piece bridal ensembles pairing chokers, longer necklaces, earrings, and forehead accents with classic poise.',
  },
  {
    step: '04',
    occasion: 'Reception & Cocktails',
    title: 'Contemporary Silhouettes & Sleek Drops',
    description:
      'Architectural collars and refined linear earrings tailored for modern evening drapes and understated elegance.',
  },
];

export function BridalEditPage() {
  const { openEnquiryModal } = useStore();
  const bridalProducts = SHOWCASE_PRODUCTS.filter(
    (p) =>
      p.categorySlug === 'bridal-jewellery' ||
      p.categorySlug === 'wedding-jewellery' ||
      p.categorySlug === 'bridal-sets' ||
      p.occasion === 'Bridal Ceremony'
  );

  return (
    <>
      <PageSeo
        title="The Bridal Edit — Wedding & Bridal Jewellery | Jewel Ishq"
        description="Explore The Bridal Edit at Jewel Ishq, Malad West, Mumbai. Discover statement bridal necklaces, wedding chokers, chandbalis, and curated bridal sets."
      />

      <section className="bg-burgundy text-white py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'The Bridal Edit' }]} light />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-2">
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                Signature Bridal Campaign
              </p>
              <h1 className="font-serif text-[34px] sm:text-[46px] lg:text-[52px] font-normal text-white leading-[1.08]">
                Every Bride Deserves Her Own Kind of{' '}
                <span className="italic text-champagne">Sparkle.</span>
              </h1>
              <p className="text-sm sm:text-[15px] text-on-dark-muted leading-[1.7]">
                Explore beautiful jewellery styles for the celebrations, traditions, and unforgettable moments that make your wedding special. Visit our Malad West store with your bridal outfit palette for attentive assistance.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ enquiryType: 'Bridal Jewellery' })}
                  className="min-h-[44px] px-6 py-3 rounded-full bg-champagne text-dark-plum text-xs font-semibold hover:bg-soft-champagne transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire About Bridal Jewellery
                </button>
                <Link
                  to="/visit-store"
                  className="min-h-[44px] inline-flex items-center px-5 py-3 rounded-full border border-champagne/60 text-champagne text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Visit Store
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-12 gap-3 sm:gap-4 items-stretch">
              <div className="sm:col-span-7 aspect-[4/5] sm:aspect-auto rounded-[16px] overflow-hidden bg-dark-plum">
                <JewelleryVisual
                  src={BRIDAL_CAMPAIGN_IMAGE}
                  alt="Bridal necklace and jhumka ensemble on deep plum velvet"
                  loading="eager"
                />
              </div>
              <div className="sm:col-span-5 aspect-[4/5] rounded-[16px] overflow-hidden bg-dark-plum">
                <JewelleryVisual
                  src={HERO_EDITORIAL_IMAGE}
                  alt="Indian bride wearing statement bridal choker and chandbali earrings"
                  loading="eager"
                  imgClassName="object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-ivory border-b border-soft-champagne">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Celebration Guide
            </p>
            <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink">
              Jewellery Styling Across Every Wedding Moment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CEREMONY_EDITS.map((chapter) => (
              <div
                key={chapter.step}
                className="rounded-[14px] bg-white border border-soft-champagne/80 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-antique-gold">
                    <span className="uppercase tracking-wider">{chapter.occasion}</span>
                    <span className="tabular-nums">{chapter.step}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-blush/45">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                Bridal &amp; Wedding Showcase
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink">
                Featured Bridal &amp; Wedding Styles
              </h2>
            </div>
            <Link
              to="/collections/bridal-jewellery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline whitespace-nowrap"
            >
              <span>Browse Bridal Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <ProductGrid products={bridalProducts} />
        </div>
      </section>
    </>
  );
}
