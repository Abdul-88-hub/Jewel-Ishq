import { useEffect, useState } from 'react';
import { ChevronDown, Heart, Menu, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_INFO, PRIMARY_NAV_LINKS } from '../data/brand.ts';
import { BRIDAL_CAMPAIGN_IMAGE, COLLECTION_CATEGORIES } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';
import { JewelleryVisual } from './JewelleryVisual.tsx';
import { MobileNavigation } from './MobileNavigation.tsx';

export function Header() {
  const { pathname } = useLocation();
  const { wishlistIds, openSearch, openWishlist, openEnquiryModal } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActiveRoute = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      {/* Non-sticky compact announcement strip so mobile sticky height stays well under 15% */}
      <div className="bg-plum text-white h-8 px-4 flex items-center justify-center text-center">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.04em] truncate">
          {BRAND_INFO.tagline}
        </p>
      </div>

      {/* Compact Sticky Main Header */}
      <header
        onMouseLeave={() => setMegaMenuOpen(false)}
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled ? 'glass-nav' : 'bg-ivory/95 border-b border-soft-champagne/60'
        }`}
      >
        {/* Mobile Header (< lg): Hamburger left, Brand centered, Search + Wishlist right */}
        <div className="lg:hidden grid grid-cols-[1fr_auto_1fr] items-center h-14 px-3 sm:px-6">
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="w-11 h-11 rounded-full flex items-center justify-center text-plum hover:bg-blush/60 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <Link
            to="/"
            className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-[0.04em] text-plum whitespace-nowrap shrink-0 text-center"
          >
            Jewel Ishq
          </Link>

          <div className="flex items-center justify-end gap-0.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search jewellery collections"
              className="w-11 h-11 rounded-full flex items-center justify-center text-ink hover:text-plum hover:bg-blush/60 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open saved wishlist (${wishlistIds.length} items)`}
              className="relative w-11 h-11 rounded-full flex items-center justify-center text-ink hover:text-plum hover:bg-blush/60 transition-colors cursor-pointer"
            >
              <Heart className={`w-[18px] h-[18px] ${wishlistIds.length > 0 ? 'fill-plum text-plum' : ''}`} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-plum text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Header (>= lg): Logo left, Nav center, Utilities & Primary CTA right */}
        <div className="hidden lg:flex mx-auto max-w-[1360px] px-8 xl:px-12 h-[72px] items-center justify-between gap-8">
          <Link
            to="/"
            className="font-serif text-[26px] font-semibold tracking-[0.04em] text-plum whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            Jewel Ishq
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-7 text-[13px] font-medium text-ink">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.to);
              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.to}
                    className="relative py-2"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                  >
                    <Link
                      to={item.to}
                      data-active={active}
                      onFocus={() => setMegaMenuOpen(true)}
                      className={`nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'text-plum font-semibold' : 'text-ink hover:text-plum'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active}
                  className={`nav-link-underline py-2 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-plum font-semibold' : 'text-ink hover:text-plum'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search jewellery collections"
              className="w-10 h-10 rounded-full flex items-center justify-center text-ink hover:text-plum hover:bg-blush/60 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open saved wishlist (${wishlistIds.length} items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-ink hover:text-plum hover:bg-blush/60 transition-colors cursor-pointer"
            >
              <Heart className={`w-[18px] h-[18px] ${wishlistIds.length > 0 ? 'fill-plum text-plum' : ''}`} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-plum text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ enquiryType: 'Collection Enquiry' })}
              className="ml-1 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-ivory/98 backdrop-blur-xl border-b border-champagne/30 shadow-[0_20px_50px_rgba(41,35,38,0.12)]"
            >
              <div className="mx-auto max-w-[1320px] px-12 py-8 grid grid-cols-12 gap-8 items-start">
                <div className="col-span-8">
                  <div className="flex items-center justify-between border-b border-soft-champagne pb-3 mb-5">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink-secondary">
                      Jewellery Categories
                    </p>
                    <div className="flex items-center gap-5 text-xs font-semibold">
                      <Link to="/new-arrivals" className="text-plum hover:underline whitespace-nowrap">
                        New Arrivals
                      </Link>
                      <Link to="/collections" className="text-plum hover:underline whitespace-nowrap">
                        View All Collections
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    {COLLECTION_CATEGORIES.map((category) => (
                      <Link
                        key={category.slug}
                        to={`/collections/${category.slug}`}
                        onClick={() => setMegaMenuOpen(false)}
                        className="group block py-1"
                      >
                        <p className="font-serif text-lg font-semibold text-ink group-hover:text-plum transition-colors">
                          {category.title}
                        </p>
                        <p className="text-xs text-ink-secondary line-clamp-1 mt-0.5">
                          {category.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4">
                  <Link
                    to="/bridal-edit"
                    onClick={() => setMegaMenuOpen(false)}
                    className="group block rounded-[14px] overflow-hidden bg-burgundy text-white"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <JewelleryVisual
                        src={BRIDAL_CAMPAIGN_IMAGE}
                        alt="The Bridal Edit by Jewel Ishq"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] tracking-[0.12em] uppercase text-champagne">
                        Signature Campaign
                      </p>
                      <p className="font-serif text-xl font-medium text-white mt-0.5">
                        The Bridal Edit
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNavigation isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
