import { useEffect, useState } from 'react';
import { ChevronDown, Heart, MapPin, Phone, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_INFO } from '../data/brand.ts';
import { COLLECTION_CATEGORIES } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { wishlistIds, openSearch, openWishlist, openEnquiryModal } = useStore();
  const [collectionsExpanded, setCollectionsExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#23141D]/45"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="fixed left-0 top-0 bottom-0 w-full max-w-[340px] glass-modal bg-ivory flex flex-col"
          >
            <div className="px-5 h-14 border-b border-soft-champagne flex items-center justify-between">
              <Link
                to="/"
                onClick={onClose}
                className="font-serif text-[22px] font-semibold tracking-[0.03em] text-plum"
              >
                Jewel Ishq
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-blush transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              <nav className="space-y-0.5">
                <Link
                  to="/"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Home
                </Link>

                <div className="border-b border-beige">
                  <button
                    type="button"
                    onClick={() => setCollectionsExpanded((v) => !v)}
                    aria-expanded={collectionsExpanded}
                    className="w-full py-3 flex items-center justify-between text-[15px] font-medium text-ink hover:text-plum cursor-pointer"
                  >
                    <span>Collections</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        collectionsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {collectionsExpanded && (
                    <div className="pb-3 pl-3 space-y-1.5">
                      <Link
                        to="/collections"
                        onClick={onClose}
                        className="block py-1.5 text-sm font-semibold text-plum"
                      >
                        All Collections
                      </Link>
                      {COLLECTION_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/collections/${cat.slug}`}
                          onClick={onClose}
                          className="block py-1.5 text-sm text-ink-secondary hover:text-plum"
                        >
                          {cat.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/bridal-edit"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Bridal Edit
                </Link>
                <Link
                  to="/new-arrivals"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  New Arrivals
                </Link>
                <Link
                  to="/gallery"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Gallery
                </Link>
                <Link
                  to="/about"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  About Us
                </Link>
                <Link
                  to="/reviews"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Customer Feedback
                </Link>
                <Link
                  to="/visit-store"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Visit Store
                </Link>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="block py-3 text-[15px] font-medium text-ink hover:text-plum border-b border-beige"
                >
                  Contact Us
                </Link>
              </nav>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openSearch();
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-full border border-plum/30 text-plum text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openWishlist();
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-full border border-plum/30 text-plum text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>Wishlist ({wishlistIds.length})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  openEnquiryModal({ enquiryType: 'Collection Enquiry' });
                }}
                className="w-full min-h-[44px] rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer"
              >
                Send Store Enquiry
              </button>

              <div className="rounded-[12px] bg-blush/65 p-4 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-plum">
                  Malad West Store
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {BRAND_INFO.address.full}
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={BRAND_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-antique-gold"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
