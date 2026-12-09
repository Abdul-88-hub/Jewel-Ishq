import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { CategoryGrid } from '../components/CategoryGrid.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { COLLECTION_CATEGORIES, SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';

export function CollectionsOverviewPage() {
  const { openEnquiryModal } = useStore();

  return (
    <>
      <PageSeo
        title="Jewellery Collections — Jewel Ishq Malad West, Mumbai"
        description="Explore bridal jewellery, wedding sets, necklace sets, statement earrings, party-wear, fashion, and imitation jewellery collections at Jewel Ishq."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-10 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} />
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Jewel Ishq Directory
            </p>
            <h1 className="mt-2 font-serif text-[32px] sm:text-[46px] font-medium text-ink leading-[1.12]">
              Jewellery Collections
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Browse curated categories for bridal ceremonies, wedding celebrations, festive ensembles, and contemporary occasion styling.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <CategoryGrid categories={COLLECTION_CATEGORIES} />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-pale-gold/35 border-t border-soft-champagne">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                Complete Showcase
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] sm:text-[34px] font-medium text-ink">
                All Showcase Designs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openEnquiryModal({ enquiryType: 'Collection Enquiry' })}
              className="min-h-[42px] px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              Request Store Assistance
            </button>
          </div>

          <ProductGrid products={SHOWCASE_PRODUCTS} />
        </div>
      </section>
    </>
  );
}
