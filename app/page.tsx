import { getAllCategories } from '@/lib/categories';
import { buildAffiliateUrl } from '@/lib/affiliate';
import { HomeClient } from '@/components/HomeClient';

export default function HomePage() {
  const categories = getAllCategories();
  const items = categories.flatMap((category) =>
    category.products.map((product) => ({
      category,
      product,
      href: buildAffiliateUrl(product),
    }))
  );

  return (
    <div>
      <h1 className="font-heading text-3xl font-extrabold tracking-tight">
        Das beste Geschenk pro Kategorie
      </h1>
      <p className="mt-3 text-ink/70">
        Keine Geschmacksfrage, sondern die verlässlichste Lösung für ein konkretes Problem –
        Stories oben zeigen die aktuelle Wahl pro Kategorie, darunter alle Geschenkvorschläge.
      </p>
      <HomeClient categories={categories} items={items} />
    </div>
  );
}
