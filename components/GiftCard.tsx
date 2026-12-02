import Image from 'next/image';
import Link from 'next/link';
import type { Category, Product } from '@/lib/schema';
import { gradientFor } from '@/lib/gradients';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import { MediaIcon } from '@/components/MediaIcon';

export function GiftCard({
  category,
  product,
  href,
  gradientIndex,
}: {
  category: Category;
  product: Product;
  href: string;
  gradientIndex: number;
}) {
  const gradient = gradientFor(gradientIndex);
  const hasRealImage = product.image !== PLACEHOLDER_IMAGE;

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <Link
        href={`/${category.slug}`}
        className={`relative flex aspect-[4/5] flex-col items-center justify-center gap-3 bg-gradient-to-br p-5 text-center ${gradient.bg}`}
      >
        {product.rank === 'beste-wahl' && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink">
            Beste Wahl
          </span>
        )}
        {category.video && (
          <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            ▶ Video
          </span>
        )}

        {hasRealImage ? (
          <span className="relative h-24 w-24 overflow-hidden rounded-xl bg-white/20 shadow-sm">
            <Image src={product.image} alt="" fill sizes="96px" className="object-cover" />
          </span>
        ) : (
          <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20">
            <MediaIcon className="h-8 w-8 text-white" />
          </span>
        )}

        <p className="font-heading w-full break-words text-lg font-bold leading-tight text-white drop-shadow-sm">
          {product.name}
        </p>
      </Link>

      <div className="flex items-center gap-2 px-3 pt-2.5 text-xs">
        <span className="flex min-w-0 flex-1 items-center gap-1.5 text-ink/60">
          <span className={`h-2 w-2 shrink-0 rounded-full ${gradient.dot}`} />
          <span className="truncate font-medium uppercase tracking-wide">{category.name}</span>
        </span>
        <span className="max-w-[45%] shrink-0 truncate text-right font-medium text-ink/70">
          {product.priceNote}
        </span>
      </div>

      <p className="mt-1.5 px-3 text-sm text-ink/70 line-clamp-2">{product.whyBest}</p>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="m-3 block rounded-lg bg-accent py-2 text-center text-sm font-semibold text-white transition hover:bg-accent/90"
      >
        Bei Amazon ansehen
      </a>
    </div>
  );
}
