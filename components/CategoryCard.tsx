import Link from 'next/link';
import type { Category } from '@/lib/schema';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/${category.slug}`}
      className="block rounded-lg border border-ink/10 bg-white p-5 transition hover:border-accent/50 hover:shadow-sm"
    >
      <h2 className="text-xl font-semibold">{category.name}</h2>
      <p className="mt-2 text-ink/70">{category.teaser}</p>
      <span className="mt-3 inline-block text-sm font-medium text-accent">
        Beste Lösung ansehen →
      </span>
    </Link>
  );
}
