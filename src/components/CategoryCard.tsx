import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CollectionCategory } from '../types/jewellery.ts';
import { JewelleryVisual } from './JewelleryVisual.tsx';

export function CategoryCard({ category }: { category: CollectionCategory }) {
  return (
    <Link
      to={`/collections/${category.slug}`}
      className="group flex flex-col h-full bg-white rounded-[12px] overflow-hidden border border-soft-champagne/75 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(41,35,38,0.08)] hover:-translate-y-0.5"
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-beige shrink-0">
        <JewelleryVisual
          src={category.image}
          plateType={category.plateType}
          alt={`${category.title} collection at Jewel Ishq`}
          title={category.title}
          subtitle="Collection"
          imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col flex-1 justify-between">
        <h3 className="font-serif text-[17px] sm:text-xl font-medium text-ink group-hover:text-plum transition-colors duration-200 leading-snug">
          {category.title}
        </h3>
        <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.06em] uppercase text-plum whitespace-nowrap">
          <span>View Collection</span>
          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
