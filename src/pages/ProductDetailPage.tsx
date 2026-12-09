import { useEffect, useState } from 'react';
import { Heart, MapPin, Maximize2, Phone, X, ZoomIn } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ContactForm } from '../components/ContactForm.tsx';
import { JewelleryVisual } from '../components/JewelleryVisual.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { BRAND_INFO } from '../data/brand.ts';
import { useStore } from '../context/StoreContext.tsx';
import type { ShowcaseProduct } from '../types/jewellery.ts';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isWishlisted, toggleWishlist, openEnquiryModal } = useStore();

  const [product, setProduct] = useState<ShowcaseProduct | null>(null);
  const [related, setRelated] = useState<ShowcaseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setZoomed(false);

    fetch(`/api/products/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        setProduct(data?.product || null);
        setRelated(Array.isArray(data?.related) ? data.related : []);
      })
      .catch(() => {
        if (!active) return;
        setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 aspect-[4/5] rounded-[16px] bg-beige" />
          <div className="lg:col-span-6 space-y-4 py-4">
            <div className="h-4 w-1/3 bg-beige rounded" />
            <div className="h-10 w-3/4 bg-beige rounded" />
            <div className="h-24 w-full bg-beige rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <section className="py-20 bg-ivory text-center px-5">
        <PageSeo
          title="Design Not Found — Jewel Ishq"
          description="Explore jewellery designs at Jewel Ishq, Malad West, Mumbai."
        />
        <h1 className="font-serif text-4xl text-plum">Design Not Found</h1>
        <p className="mt-3 text-sm text-ink-secondary">
          We couldn&apos;t locate that design in our showcase. Browse our collections below.
        </p>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center justify-center px-7 py-3 rounded-full bg-plum text-white text-xs font-semibold"
        >
          Browse Collections
        </Link>
      </section>
    );
  }

  const saved = isWishlisted(product.id);
  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `${BRAND_INFO.officialWebsite}/product/${product.slug}`;

  return (
    <>
      <PageSeo
        title={`${product.name} — ${product.categoryName} | Jewel Ishq`}
        description={product.description}
      />

      <section className="py-8 sm:py-12 lg:py-14 bg-ivory">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Collections', to: '/collections' },
              { label: product.categoryName, to: `/collections/${product.categorySlug}` },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Single Main Image with Zoom & Fullscreen */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden bg-beige border border-soft-champagne/80 shadow-[0_8px_24px_rgba(41,35,38,0.08)]">
                <div
                  onClick={() => setZoomed((z) => !z)}
                  className={`w-full h-full transition-transform duration-500 cursor-zoom-in ${
                    zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                  }`}
                >
                  <JewelleryVisual
                    src={product.mainImage}
                    plateType={product.plateType}
                    alt={`${product.name} — ${product.categoryName}`}
                    title={product.name}
                    subtitle={product.jewelleryType}
                    loading="eager"
                  />
                </div>

                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Reset zoom' : 'Zoom in on design'}
                    className="w-10 h-10 rounded-full glass-floating flex items-center justify-center text-plum hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen image viewer"
                    className="w-10 h-10 rounded-full glass-floating flex items-center justify-center text-plum hover:scale-105 transition-transform cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-ink-secondary text-center">
                Illustrative showcase visual · Visit our Malad West store to view current in-store pieces.
              </p>
            </div>

            {/* Right: Product Info, Specifications & Enquiry */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-antique-gold">
                  <Link to={`/collections/${product.categorySlug}`} className="hover:underline">
                    {product.categoryName}
                  </Link>
                  <span aria-hidden="true">·</span>
                  <span>{product.occasion}</span>
                </div>

                <h1 className="mt-2 font-serif text-[30px] sm:text-[40px] font-medium text-ink leading-[1.12]">
                  {product.name}
                </h1>

                <p className="mt-2 text-sm font-semibold text-plum">
                  Pricing &amp; availability via store enquiry
                </p>

                <p className="mt-3.5 text-sm sm:text-[15px] text-ink-secondary leading-[1.7]">
                  {product.description}
                </p>
              </div>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      enquiryType: 'Product Information',
                      productName: product.name,
                      productSlug: product.slug,
                      productUrl: currentUrl,
                    })
                  }
                  className="flex-1 min-w-[200px] min-h-[46px] px-6 py-3 rounded-full bg-plum text-white text-xs sm:text-sm font-semibold hover:bg-burgundy transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire About This Design
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={saved}
                  className="min-h-[46px] px-5 py-3 rounded-full border border-plum text-plum text-xs font-semibold inline-flex items-center gap-2 hover:bg-blush transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-plum text-plum' : ''}`} />
                  <span>{saved ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-plum hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Store: {BRAND_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/visit-store"
                  className="inline-flex items-center gap-2 text-antique-gold hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Natraj Market, Malad West</span>
                </Link>
              </div>

              {/* Design Specifications */}
              <div className="rounded-[14px] bg-white border border-soft-champagne/80 p-5 space-y-3">
                <h2 className="font-serif text-xl font-medium text-plum">Design Specifications</h2>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4 py-1.5 border-b border-beige">
                    <dt className="text-ink-secondary">Jewellery Type</dt>
                    <dd className="font-medium text-ink text-right">{product.jewelleryType}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 border-b border-beige">
                    <dt className="text-ink-secondary">Design Direction</dt>
                    <dd className="font-medium text-ink text-right">{product.designStyle}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 border-b border-beige">
                    <dt className="text-ink-secondary">Visual Palette</dt>
                    <dd className="font-medium text-ink text-right">{product.tone}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-ink-secondary">Store Visit</dt>
                    <dd className="font-medium text-plum text-right">Malad West, Mumbai</dd>
                  </div>
                </dl>
                <p className="pt-1 text-xs text-ink-secondary leading-relaxed">
                  <span className="font-semibold text-ink">Styling Note: </span>
                  {product.stylingNote}
                </p>
              </div>

              {/* Pre-filled Direct Enquiry Form */}
              <div className="rounded-[16px] bg-blush/55 border border-soft-champagne p-5 sm:p-6">
                <h2 className="font-serif text-2xl font-medium text-plum mb-1">
                  Send a Design Enquiry
                </h2>
                <p className="text-xs text-ink-secondary mb-4">
                  Our Malad West store team will reach out regarding availability and similar styles.
                </p>
                <ContactForm
                  compact
                  defaultEnquiryType="Product Information"
                  defaultProductName={product.name}
                  productSlug={product.slug}
                  productUrl={currentUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 sm:py-16 bg-pale-gold/35 border-t border-soft-champagne">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
            <h2 className="font-serif text-[26px] sm:text-[32px] font-medium text-ink mb-6 sm:mb-8">
              Complementary Designs
            </h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} full-screen view`}
          className="fixed inset-0 z-50 bg-[#23141D]/90 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen viewer"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-[540px] aspect-[4/5] rounded-[16px] overflow-hidden bg-beige">
            <JewelleryVisual
              src={product.mainImage}
              plateType={product.plateType}
              alt={product.name}
              title={product.name}
            />
          </div>
        </div>
      )}
    </>
  );
}
