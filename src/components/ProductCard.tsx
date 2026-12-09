import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.tsx';
import type { ShowcaseProduct } from '../types/jewellery.ts';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function ProductCard({ product }: { product: ShowcaseProduct }) {
  const { isWishlisted, toggleWishlist, openEnquiryModal } = useStore();
  const saved = isWishlisted(product.id);

  const handleEnquire = () => {
    const productUrl = `${window.location.origin}/product/${product.slug}`;
    openEnquiryModal({
      enquiryType: 'Product Information',
      productName: product.name,
      productSlug: product.slug,
      productUrl,
    });
  };

  return (
    <article className="group flex flex-col h-full bg-white rounded-[12px] overflow-hidden border border-soft-champagne/75 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(41,35,38,0.08)] hover:-translate-y-0.5">
      {/* Strictly 1 main image per product card */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige shrink-0">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <JewelleryVisual
            src={product.mainImage}
            plateType={product.plateType}
            alt={`${product.name} — ${product.categoryName} at Jewel Ishq`}
            title={product.name}
            subtitle={product.jewelleryType}
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full glass-floating flex items-center justify-center text-plum transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-plum text-plum' : 'text-plum'}`} />
        </button>
      </div>

      {/* Uniform structured metadata & CTA */}
      <div className="flex flex-col flex-1 p-3 sm:p-4 lg:p-5">
        <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-ink-secondary truncate">
          {product.newArrival ? `New Arrival · ${product.categoryName}` : product.categoryName}
        </p>

        <Link to={`/product/${product.slug}`} className="mt-1 block">
          <h3 className="font-serif text-[15px] sm:text-[17px] font-semibold text-ink leading-[1.3] group-hover:text-plum transition-colors duration-200 line-clamp-2 min-h-[2.6em]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-plum truncate">
          In-store enquiry
        </p>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleEnquire}
            className="w-full min-h-[40px] sm:min-h-[42px] px-3 py-2 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
