import { Heart, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext.tsx';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    closeWishlist,
    wishlistProducts,
    toggleWishlist,
    openEnquiryModal,
  } = useStore();

  const handleEnquireSaved = () => {
    const names = wishlistProducts.map((p) => p.name).join(', ');
    closeWishlist();
    openEnquiryModal({
      enquiryType: 'Product Information',
      productName: names,
    });
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeWishlist}
            className="fixed inset-0 bg-[#23141D]/45"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Saved Wishlist"
            className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] glass-modal bg-ivory flex flex-col"
          >
            <div className="px-6 py-5 border-b border-soft-champagne flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-medium text-plum">Saved Wishlist</h2>
                <p className="text-xs text-ink-secondary tabular-nums">
                  {wishlistProducts.length} {wishlistProducts.length === 1 ? 'design' : 'designs'} saved
                </p>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-blush transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-blush text-plum flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink">Your Wishlist Is Empty</h3>
                  <p className="mt-2 text-sm text-ink-secondary max-w-xs leading-relaxed">
                    Save bridal sets, chokers, and earrings as you browse to keep your favourite inspirations ready for your store visit.
                  </p>
                  <Link
                    to="/collections"
                    onClick={closeWishlist}
                    className="mt-6 px-6 py-3 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
                  >
                    Explore Collections
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {wishlistProducts.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 p-3 rounded-[12px] bg-white border border-soft-champagne/70"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeWishlist}
                        className="w-20 h-24 rounded-[8px] overflow-hidden bg-beige shrink-0"
                      >
                        <JewelleryVisual
                          src={item.mainImage}
                          plateType={item.plateType}
                          alt={item.name}
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col">
                        <p className="text-[11px] uppercase tracking-wider text-ink-secondary truncate">
                          {item.categoryName}
                        </p>
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeWishlist}
                          className="font-serif text-lg font-semibold text-ink hover:text-plum truncate mt-0.5"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-ink-secondary truncate">{item.occasion}</p>
                        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={closeWishlist}
                            className="text-xs font-semibold text-plum hover:underline"
                          >
                            View Design
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-label={`Remove ${item.name} from wishlist`}
                            className="p-1.5 text-ink-secondary hover:text-error transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {wishlistProducts.length > 0 && (
              <div className="p-6 border-t border-soft-champagne bg-white/80 space-y-3">
                <button
                  type="button"
                  onClick={handleEnquireSaved}
                  className="w-full min-h-[44px] py-3 px-6 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer"
                >
                  Enquire About Saved Designs
                </button>
                <Link
                  to="/wishlist"
                  onClick={closeWishlist}
                  className="block w-full text-center py-2 text-xs font-semibold text-plum hover:underline"
                >
                  Open Full Wishlist Page
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
