import Image from 'next/image';
import Link from 'next/link';
import type { Category, Product } from '@/lib/schema';

export function GiftCard({
  category,
  product,
  href,
}: {
  category: Category;
  product: Product;
  href: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-white">
      <Link href={`/${category.slug}`} className="relative block aspect-square bg-ink/5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, 240px"
          className="object-cover"
        />
        {product.rank === 'beste-wahl' && (
          <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
            Beste Wahl
          </span>
        )}
      </Link>
      <div className="p-3">
        <Link
          href={`/${category.slug}`}
          className="text-[11px] font-medium uppercase tracking-wide text-ink/50"
        >
          {category.name}
        </Link>
        <h3 className="mt-0.5 font-semibold leading-snug">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink/70">{product.whyBest}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-3 block w-full rounded-md bg-accent py-2 text-center text-sm font-medium text-white transition hover:bg-accent/90"
        >
          Bei Amazon ansehen
        </a>
      </div>
    </div>
  );
}
