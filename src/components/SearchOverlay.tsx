import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { COLLECTION_CATEGORIES, SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import { useStore } from '../context/StoreContext.tsx';
import { JewelleryVisual } from './JewelleryVisual.tsx';

const SUGGESTED_TERMS = [
  'Bridal Jewellery',
  'Wedding Necklace',
  'Earrings',
  'Necklace Sets',
  'Imitation Jewellery',
  'Party-Wear Jewellery',
];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchingCategories = useMemo(() => {
    if (!trimmed) return COLLECTION_CATEGORIES.slice(0, 4);
    return COLLECTION_CATEGORIES.filter(
      (cat) =>
        cat.title.toLowerCase().includes(trimmed) ||
        cat.description.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchingProducts = useMemo(() => {
    if (!trimmed) return SHOWCASE_PRODUCTS.slice(0, 4);
    return SHOWCASE_PRODUCTS.filter((item) => {
      const hay = [
        item.name,
        item.categoryName,
        item.jewelleryType,
        item.occasion,
        item.designStyle,
        item.description,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(trimmed);
    });
  }, [trimmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 pt-12 sm:pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#23141D]/45"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search Jewel Ishq collections"
            className="relative w-full max-w-[860px] glass-modal rounded-[18px] p-6 sm:p-8 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="font-serif text-2xl font-medium text-plum">Search Collections</p>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-blush transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative">
              <label htmlFor="overlay-search-input" className="sr-only">
                Search jewellery designs or categories
              </label>
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                id="overlay-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search bridal sets, chandbalis, wedding chokers, earrings..."
                className="w-full rounded-[8px] border border-[#DDD6CB] bg-white pl-11 pr-24 py-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-secondary hover:text-plum px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                aria-label="Go to search results"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-plum text-white flex items-center justify-center hover:bg-burgundy transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Popular search terms */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="font-semibold text-ink-secondary uppercase tracking-wider text-[11px]">
                Suggested:
              </span>
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="text-plum hover:underline font-medium cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-soft-champagne pt-6">
              <div className="md:col-span-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                  Collections
                </h3>
                {matchingCategories.length > 0 ? (
                  <ul className="space-y-2">
                    {matchingCategories.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          to={`/collections/${cat.slug}`}
                          onClick={closeSearch}
                          className="block py-1 font-serif text-lg text-ink hover:text-plum transition-colors"
                        >
                          {cat.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-ink-secondary">No matching categories.</p>
                )}
              </div>

              <div className="md:col-span-8 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                    {trimmed ? 'Matching Designs' : 'Featured Showcase Designs'}
                  </h3>
                  <Link
                    to={query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search'}
                    onClick={closeSearch}
                    className="text-xs font-semibold text-plum hover:underline"
                  >
                    View all results
                  </Link>
                </div>

                {matchingProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchingProducts.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 p-2.5 rounded-[10px] bg-white border border-soft-champagne/70 hover:border-plum/40 transition-colors"
                      >
                        <div className="w-14 h-16 rounded-[8px] overflow-hidden bg-beige shrink-0">
                          <JewelleryVisual
                            src={product.mainImage}
                            plateType={product.plateType}
                            alt={product.name}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] text-ink-secondary uppercase tracking-wider truncate">
                            {product.categoryName}
                          </p>
                          <p className="font-serif text-base font-semibold text-ink truncate">
                            {product.name}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[12px] bg-ivory p-5 text-center border border-soft-champagne">
                    <p className="font-serif text-lg text-ink">No matching designs found</p>
                    <p className="mt-1 text-xs text-ink-secondary">
                      Try another term or visit our Malad West store to explore our full in-store collection.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
