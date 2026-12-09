import type { CollectionCategory } from '../types/jewellery.ts';
import { CategoryCard } from './CategoryCard.tsx';

interface CategoryGridProps {
  categories: CollectionCategory[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
      {categories.map((category) => (
        <CategoryCard key={category.slug} category={category} />
      ))}
    </div>
  );
}
