import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { COLLECTION_CATEGORIES } from '../data/catalogue.ts';
import type { ShowcaseProduct } from '../types/jewellery.ts';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<ShowcaseProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const qParam = searchParams.get('q') || '';
    fetch(`/api/catalogue?q=${encodeURIComponent(qParam)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setResults(Array.isArray(data.products) ? data.products : []);
      })
      .catch(() => {
        if (!active) return;
        setResults([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <PageSeo
        title="Search Jewellery — Jewel Ishq"
        description="Search bridal sets, wedding necklaces, statement earrings, and occasion jewellery at Jewel Ishq, Malad West."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-10 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
          <h1 className="font-serif text-[32px] sm:text-[44px] font-medium text-ink">
            Search Our Showcase
          </h1>

          <form onSubmit={handleSearch} className="mt-5 max-w-2xl relative">
            <label htmlFor="page-search" className="sr-only">
              Search jewellery
            </label>
            <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="page-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bridal, wedding choker, jhumka, necklace sets..."
              className="w-full rounded-full border border-[#DDD6CB] bg-white pl-11 pr-24 py-3 text-sm text-ink focus:border-plum focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-5 py-2 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-ink-secondary font-semibold uppercase tracking-wider text-[11px]">
              Categories:
            </span>
            {COLLECTION_CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                className="text-plum hover:underline font-medium"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-ink-secondary tabular-nums">
              {loading
                ? 'Searching...'
                : `${results.length} ${results.length === 1 ? 'design' : 'designs'} found${
                    searchParams.get('q') ? ` for "${searchParams.get('q')}"` : ''
                  }`}
            </p>
            {searchParams.get('q') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
                className="text-xs font-semibold text-plum hover:underline cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>

          {!loading && results.length > 0 ? (
            <ProductGrid products={results} />
          ) : !loading ? (
            <div className="rounded-[16px] bg-white border border-soft-champagne p-8 sm:p-10 text-center max-w-lg mx-auto">
              <h2 className="font-serif text-2xl font-medium text-plum">No Matching Designs</h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Try another keyword or browse all collections to find inspiration for your upcoming occasion.
              </p>
              <Link
                to="/collections"
                className="mt-5 inline-flex px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold"
              >
                Browse Collections
              </Link>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
