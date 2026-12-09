import { ArrowRight, Heart, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext.tsx';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, isWishlisted, toggleWishlist, openEnquiryModal } =
    useStore();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#23141D]/45"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={quickViewProduct.name}
            className="relative w-full max-w-[820px] glass-modal rounded-[18px] overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full glass-floating flex items-center justify-center text-ink hover:text-plum cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-6 aspect-[4/5] bg-beige">
                <JewelleryVisual
                  src={quickViewProduct.mainImage}
                  plateType={quickViewProduct.plateType}
                  alt={quickViewProduct.name}
                  title={quickViewProduct.name}
                  subtitle={quickViewProduct.categoryName}
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-secondary">
                    <span>{quickViewProduct.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{quickViewProduct.occasion}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl font-medium text-ink leading-tight">
                    {quickViewProduct.name}
                  </h2>

                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-beige space-y-2 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-secondary">Type</dt>
                      <dd className="font-medium text-ink text-right">{quickViewProduct.jewelleryType}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-secondary">Style</dt>
                      <dd className="font-medium text-ink text-right">{quickViewProduct.designStyle}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-secondary">Palette</dt>
                      <dd className="font-medium text-ink text-right">{quickViewProduct.tone}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-5 border-t border-beige space-y-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const item = quickViewProduct;
                        closeQuickView();
                        openEnquiryModal({
                          enquiryType: 'Product Information',
                          productName: item.name,
                          productSlug: item.slug,
                          productUrl: `${window.location.origin}/product/${item.slug}`,
                        });
                      }}
                      className="flex-1 min-h-[44px] py-3 px-6 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer"
                    >
                      Enquire About This Design
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct.id)}
                      aria-label="Toggle wishlist"
                      className="w-11 h-11 rounded-full border border-plum/30 flex items-center justify-center text-plum hover:bg-blush transition-colors cursor-pointer shrink-0"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWishlisted(quickViewProduct.id) ? 'fill-plum text-plum' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    onClick={closeQuickView}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline"
                  >
                    <span>Open Full Design Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
