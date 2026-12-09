import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { useStore } from '../context/StoreContext.tsx';

export function WishlistPage() {
  const { wishlistProducts, clearWishlist, openEnquiryModal } = useStore();

  const handleEnquireAll = () => {
    const names = wishlistProducts.map((p) => p.name).join(', ');
    openEnquiryModal({
      enquiryType: 'Product Information',
      productName: names,
    });
  };

  return (
    <>
      <PageSeo
        title="Saved Wishlist — Jewel Ishq"
        description="View your saved bridal, wedding, and occasion jewellery inspirations at Jewel Ishq."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-10 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
            <h1 className="font-serif text-[32px] sm:text-[44px] font-medium text-ink">
              Your Saved Wishlist
            </h1>
            <p className="mt-2 text-sm text-ink-secondary tabular-nums">
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'design' : 'designs'} saved for your Malad West store visit
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleEnquireAll}
                className="min-h-[42px] px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer whitespace-nowrap"
              >
                Enquire About Saved Designs
              </button>
              <button
                type="button"
                onClick={clearWishlist}
                className="min-h-[42px] px-5 py-2.5 rounded-full border border-plum/30 text-plum text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Clear Wishlist
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          {wishlistProducts.length === 0 ? (
            <div className="max-w-lg mx-auto rounded-[16px] bg-white border border-soft-champagne p-8 sm:p-10 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-blush text-plum flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                No Saved Designs Yet
              </h2>
              <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                Tap the heart icon on any necklace set, bridal ensemble, or earring design to save it here while you plan your wedding or festive shopping.
              </p>
              <Link
                to="/collections"
                className="mt-6 inline-flex px-7 py-3 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <ProductGrid products={wishlistProducts} />
          )}
        </div>
      </section>
    </>
  );
}
