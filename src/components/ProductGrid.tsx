import type { ShowcaseProduct } from '../types/jewellery.ts';
import { ProductCard } from './ProductCard.tsx';

interface ProductGridProps {
  products: ShowcaseProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
