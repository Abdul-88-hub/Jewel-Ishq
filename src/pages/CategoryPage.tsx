import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { CategoryGrid } from '../components/CategoryGrid.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { COLLECTION_CATEGORIES, getCategoryBySlug } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';
import type { ShowcaseProduct } from '../types/jewellery.ts';

interface CategoryPageProps {
  mode?: 'category' | 'new-arrivals';
}

export function CategoryPage({ mode = 'category' }: CategoryPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { openEnquiryModal } = useStore();

  const category = mode === 'category' && slug ? getCategoryBySlug(slug) : undefined;
  const isNewArrivals = mode === 'new-arrivals';

  const [products, setProducts] = useState<ShowcaseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<string>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedOccasion('all');
    setSelectedStyle('all');
    setSortOrder('featured');
  }, [slug, mode]);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = new URLSearchParams();
    if (isNewArrivals) {
      params.set('newArrivals', 'true');
    } else if (slug) {
      params.set('category', slug);
    }
    if (selectedOccasion !== 'all') params.set('occasion', selectedOccasion);
    if (selectedStyle !== 'all') params.set('style', selectedStyle);
    params.set('sort', sortOrder);

    fetch(`/api/catalogue?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setProducts(Array.isArray(data.products) ? data.products : []);
      })
      .catch(() => {
        if (!active) return;
        setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, isNewArrivals, selectedOccasion, selectedStyle, sortOrder]);

  const occasions = useMemo(
    () => [
      'Bridal Ceremony',
      'Wedding Celebrations',
      'Sangeet & Mehendi',
      'Reception & Cocktail',
      'Festive Occasions',
      'Everyday Elegance',
    ],
    []
  );

  const styles = useMemo(
    () => [
      'Heritage Bridal',
      'Kundan & Polki Inspired',
      'Filigree & Pearl Drops',
      'Sculptural Jhumka & Chandbali',
      'Contemporary Collar',
      'Layered Festive',
    ],
    []
  );

  const relatedCategories = COLLECTION_CATEGORIES.filter((c) => c.slug !== slug).slice(0, 4);
  const hasActiveFilters = selectedOccasion !== 'all' || selectedStyle !== 'all';

  if (mode === 'category' && !category) {
    return (
      <section className="py-20 bg-ivory text-center px-5">
        <PageSeo
          title="Collection Not Found — Jewel Ishq"
          description="Browse jewellery collections at Jewel Ishq, Malad West, Mumbai."
        />
        <h1 className="font-serif text-4xl text-plum">Collection Not Found</h1>
        <p className="mt-3 text-sm text-ink-secondary max-w-md mx-auto">
          The collection you requested is unavailable. Explore all curated categories below.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center justify-center px-7 py-3 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
        >
          Browse All Collections
        </Link>
      </section>
    );
  }

  const pageTitle = isNewArrivals ? 'New Arrivals' : category!.title;
  const pageDescription = isNewArrivals
    ? 'Explore fresh bridal, wedding, and occasion-wear jewellery highlights curated at Jewel Ishq, Malad West.'
    : category!.editorialLead;

  const clearFilters = () => {
    setSelectedOccasion('all');
    setSelectedStyle('all');
  };

  return (
    <>
      <PageSeo
        title={`${pageTitle} — Jewel Ishq Malad, Mumbai`}
        description={`${pageTitle} at Jewel Ishq, Natraj Market, Malad West, Mumbai. ${pageDescription}`}
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-8 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Collections', to: '/collections' },
              { label: pageTitle },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                {isNewArrivals ? 'Fresh Showcase Selections' : 'Curated Collection'}
              </p>
              <h1 className="font-serif text-[32px] sm:text-[46px] font-medium text-ink leading-[1.1]">
                {pageTitle}
              </h1>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                {pageDescription}
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      enquiryType: 'Collection Enquiry',
                      productName: pageTitle,
                    })
                  }
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire About {pageTitle}
                </button>
                <Link
                  to="/visit-store"
                  className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                >
                  Visit Store
                </Link>
              </div>
            </div>

            {category && (
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-beige border border-soft-champagne/80 shadow-[0_8px_24px_rgba(41,35,38,0.08)]">
                  <JewelleryVisual
                    src={category.image}
                    plateType={category.plateType}
                    alt={category.title}
                    title={category.title}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-soft-champagne">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full border border-plum/30 bg-white text-xs font-semibold text-plum cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filter</span>
              </button>

              <div className="hidden lg:flex items-center gap-3">
                <label htmlFor="filter-occasion" className="text-xs font-semibold text-ink-secondary">
                  Occasion:
                </label>
                <select
                  id="filter-occasion"
                  value={selectedOccasion}
                  onChange={(e) => setSelectedOccasion(e.target.value)}
                  className="rounded-[8px] border border-[#DDD6CB] bg-white px-3 py-2 text-xs font-medium text-ink focus:border-plum focus:outline-none"
                >
                  <option value="all">All Occasions</option>
                  {occasions.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>

                <label htmlFor="filter-style" className="text-xs font-semibold text-ink-secondary ml-2">
                  Design Style:
                </label>
                <select
                  id="filter-style"
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="rounded-[8px] border border-[#DDD6CB] bg-white px-3 py-2 text-xs font-medium text-ink focus:border-plum focus:outline-none"
                >
                  <option value="all">All Styles</option>
                  {styles.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-plum hover:underline ml-1 cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <span className="text-xs text-ink-secondary tabular-nums">
                {loading ? 'Loading...' : `${products.length} ${products.length === 1 ? 'design' : 'designs'}`}
              </span>
              <select
                aria-label="Sort designs"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="rounded-[8px] border border-[#DDD6CB] bg-white px-3 py-2 text-xs font-medium text-ink focus:border-plum focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="title-asc">Name A–Z</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-secondary">
              <span>Active filters:</span>
              {selectedOccasion !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedOccasion('all')}
                  className="inline-flex items-center gap-1 font-medium text-plum hover:underline cursor-pointer"
                >
                  <span>{selectedOccasion}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {selectedStyle !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedStyle('all')}
                  className="inline-flex items-center gap-1 font-medium text-plum hover:underline cursor-pointer"
                >
                  <span>{selectedStyle}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          <div className="mt-7">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="rounded-[12px] bg-white border border-soft-champagne/60 overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/5] bg-beige" />
                    <div className="p-4 space-y-2.5">
                      <div className="h-3 w-1/2 bg-beige rounded" />
                      <div className="h-5 w-3/4 bg-beige rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <div className="rounded-[16px] bg-white border border-soft-champagne p-8 sm:p-10 text-center max-w-lg mx-auto">
                <h2 className="font-serif text-2xl font-medium text-plum">
                  No Showcase Designs Match These Filters
                </h2>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  Visit our Malad West store or enquire directly to view more designs in this category.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => openEnquiryModal({ enquiryType: 'Collection Enquiry', productName: pageTitle })}
                    className="px-6 py-2.5 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-blush transition-colors cursor-pointer"
                  >
                    Enquire With Store
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-pale-gold/35 border-t border-soft-champagne">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <h2 className="font-serif text-[26px] sm:text-[32px] font-medium text-ink mb-6 sm:mb-8">
            Explore Related Categories
          </h2>
          <CategoryGrid categories={relatedCategories} />
        </div>
      </section>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-[#23141D]/45"
          />
          <div className="fixed bottom-0 inset-x-0 bg-ivory rounded-t-[20px] p-6 space-y-5 shadow-xl border-t border-champagne/30">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium text-plum">Filter Designs</h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 rounded-full flex items-center justify-center text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="m-occasion" className="block text-xs font-semibold text-ink mb-1.5">
                  Occasion
                </label>
                <select
                  id="m-occasion"
                  value={selectedOccasion}
                  onChange={(e) => setSelectedOccasion(e.target.value)}
                  className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink"
                >
                  <option value="all">All Occasions</option>
                  {occasions.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="m-style" className="block text-xs font-semibold text-ink mb-1.5">
                  Design Style
                </label>
                <select
                  id="m-style"
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink"
                >
                  <option value="all">All Styles</option>
                  {styles.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  clearFilters();
                  setMobileFilterOpen(false);
                }}
                className="flex-1 min-h-[44px] rounded-full border border-plum text-plum text-xs font-semibold"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 min-h-[44px] rounded-full bg-plum text-white text-xs font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
