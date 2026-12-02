import { getAllCategories } from '@/lib/categories';
import { CategoryCard } from '@/components/CategoryCard';

export default function HomePage() {
  const categories = getAllCategories();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Das beste Geschenk pro Kategorie</h1>
      <p className="mt-3 text-ink/70">
        Keine Geschmacksfrage, sondern die verlässlichste Lösung für ein konkretes Problem – pro
        Kategorie genau eine Empfehlung.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
