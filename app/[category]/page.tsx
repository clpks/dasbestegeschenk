import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllCategories, getCategoryBySlug } from '@/lib/categories';
import { buildAffiliateUrl } from '@/lib/affiliate';
import { ProductCard } from '@/components/ProductCard';

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const categories = getAllCategories();
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const gradientIndex = categories.findIndex((c) => c.slug === slug);

  return (
    <div>
      <Link href="/" className="text-sm text-ink/60 hover:text-ink">
        ← Alle Kategorien
      </Link>
      <h1 className="font-heading mt-3 text-3xl font-extrabold tracking-tight">{category.name}</h1>
      <p className="mt-3 text-ink/70">{category.problem}</p>
      <div className="mt-8 space-y-5">
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            href={buildAffiliateUrl(product)}
            gradientIndex={gradientIndex}
          />
        ))}
      </div>
    </div>
  );
}
