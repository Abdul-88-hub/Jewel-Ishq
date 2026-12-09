import { useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import type { ShowcaseProduct } from '../types/jewellery.ts';

type GalleryTab = 'all' | 'bridal' | 'necklaces' | 'earrings' | 'contemporary';

export function GalleryPage() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('all');
  const [selectedItem, setSelectedItem] = useState<ShowcaseProduct | null>(null);

  const photoItems = SHOWCASE_PRODUCTS.filter((p) => Boolean(p.mainImage));

  const filtered = photoItems.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'bridal') {
      return item.categorySlug === 'bridal-jewellery' || item.categorySlug === 'fashion-jewellery';
    }
    if (activeTab === 'necklaces') {
      return item.categorySlug === 'necklace-sets' || item.categorySlug === 'wedding-jewellery';
    }
    if (activeTab === 'earrings') return item.categorySlug === 'earrings';
    if (activeTab === 'contemporary') return item.categorySlug === 'party-wear';
    return true;
  });

  return (
    <>
      <PageSeo
        title="Jewellery Gallery — Jewel Ishq Editorial Lookbook"
        description="Explore Jewel Ishq's illustrative editorial lookbook featuring bridal sets, necklace sets, chandbalis, jhumkas, and contemporary party-wear jewellery."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
            Illustrative Lookbook
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-[52px] font-medium text-ink leading-tight">
            Curated Styling Gallery
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
            Browse editorial campaign compositions and studio design studies illustrating our bridal, wedding, and contemporary jewellery direction. Visit our Malad West boutique to experience our current in-store selection.
          </p>

          {/* Segmented filter tabs */}
          <div className="mt-7 inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-white border border-soft-champagne">
            {(
              [
                { id: 'all', label: 'All Looks' },
                { id: 'bridal', label: 'Bridal Jewellery' },
                { id: 'necklaces', label: 'Necklace Collection' },
                { id: 'earrings', label: 'Earrings' },
                { id: 'contemporary', label: 'Contemporary' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-plum text-white'
                    : 'text-ink-secondary hover:text-plum'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group rounded-[16px] overflow-hidden bg-white border border-soft-champagne/80"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                  <JewelleryVisual
                    src={item.mainImage}
                    alt={item.name}
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.name}`}
                    className="absolute top-3 right-3 w-11 h-11 rounded-full glass-floating flex items-center justify-center text-plum opacity-90 hover:scale-105 transition-transform cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-antique-gold font-semibold truncate">
                      {item.categoryName}
                    </p>
                    <h2 className="font-serif text-xl font-medium text-ink truncate mt-0.5">
                      {item.name}
                    </h2>
                  </div>
                  <Link
                    to={`/product/${item.slug}`}
                    aria-label={`View details for ${item.name}`}
                    className="w-10 h-10 rounded-full border border-soft-champagne flex items-center justify-center text-plum hover:bg-blush transition-colors shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
          className="fixed inset-0 z-50 bg-[#23141D]/90 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-[560px] bg-white rounded-[18px] overflow-hidden">
            <div className="aspect-[4/5] bg-beige">
              <JewelleryVisual src={selectedItem.mainImage} alt={selectedItem.name} />
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-antique-gold font-semibold uppercase tracking-wider">
                  {selectedItem.categoryName}
                </p>
                <p className="font-serif text-2xl text-ink">{selectedItem.name}</p>
              </div>
              <Link
                to={`/product/${selectedItem.slug}`}
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2.5 rounded-full bg-plum text-white text-xs font-semibold whitespace-nowrap"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
