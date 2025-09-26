import { ProductGrid } from '@/components/product-grid';
import { getProductsByCategory, getAllCategories } from '@/lib/data';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const products = getProductsByCategory(params.slug);
  const category = getAllCategories().find(c => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <ProductGrid products={products} category={category} />
    </div>
  );
}
