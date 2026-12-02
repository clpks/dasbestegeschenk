import { getAllCategories } from '@/lib/categories';
import { buildAffiliateUrl } from '@/lib/affiliate';
import { HomeClient } from '@/components/HomeClient';
import { GiftCard } from '@/components/GiftCard';

export default function HomePage() {
  const categories = getAllCategories();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Das beste Geschenk pro Kategorie</h1>
      <p className="mt-3 text-ink/70">
        Keine Geschmacksfrage, sondern die verlässlichste Lösung für ein konkretes Problem –
        Stories oben zeigen die aktuelle Wahl pro Kategorie, darunter alle Geschenkvorschläge.
      </p>
      <HomeClient categories={categories}>
        <div className="mt-6 columns-2 gap-4 sm:columns-3">
          {categories.flatMap((category) =>
            category.products.map((product) => (
              <div key={product.id} className="mb-4 break-inside-avoid">
                <GiftCard category={category} product={product} href={buildAffiliateUrl(product)} />
              </div>
            ))
          )}
        </div>
      </HomeClient>
    </div>
  );
}
