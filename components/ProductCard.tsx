import Image from 'next/image';
import type { Product } from '@/lib/schema';
import { gradientFor } from '@/lib/gradients';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import { MediaIcon } from '@/components/MediaIcon';

export function ProductCard({
  product,
  href,
  gradientIndex = 0,
}: {
  product: Product;
  href: string;
  gradientIndex?: number;
}) {
  const gradient = gradientFor(gradientIndex);
  const hasRealImage = product.image !== PLACEHOLDER_IMAGE;

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6">
      {product.rank === 'beste-wahl' && (
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
          Beste Wahl
        </span>
      )}
      <div className="mt-4 flex gap-5">
        <div
          className={`relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${gradient.bg}`}
        >
          {hasRealImage ? (
            <Image src={product.image} alt={product.name} fill sizes="128px" className="object-cover" />
          ) : (
            <MediaIcon className="h-10 w-10 text-white" />
          )}
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold">{product.name}</h3>
          <p className="mt-1 text-sm text-ink/60">{product.priceNote}</p>
          <p className="mt-3 text-sm text-ink/80">{product.whyBest}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink/70">{product.description}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-5 inline-block rounded-md bg-accent px-5 py-2.5 font-medium text-white transition hover:bg-accent/90"
      >
        Bei Amazon ansehen
      </a>
    </div>
  );
}
