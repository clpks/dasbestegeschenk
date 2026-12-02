'use client';

import { useState } from 'react';
import type { Category, Product } from '@/lib/schema';
import { StoriesBar } from '@/components/StoriesBar';
import { StoryViewer } from '@/components/StoryViewer';
import { GiftCard } from '@/components/GiftCard';

type Item = { category: Category; product: Product; href: string };

export function HomeClient({ categories, items }: { categories: Category[]; items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

  const visible = filter ? items.filter((item) => item.category.slug === filter) : items;

  return (
    <div>
      <div className="mt-6">
        <StoriesBar categories={categories} onOpen={setOpenIndex} />
      </div>

      <div className="-mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
        <button
          onClick={() => setFilter(null)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            filter === null ? 'bg-ink text-white' : 'bg-ink/5 text-ink/60 hover:bg-ink/10'
          }`}
        >
          Alle
        </button>
        {categories.map((category) => (
          <button
            key={category.slug}
            onClick={() => setFilter(category.slug)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              filter === category.slug ? 'bg-ink text-white' : 'bg-ink/5 text-ink/60 hover:bg-ink/10'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="mt-5 columns-2 gap-4 sm:columns-3">
        {visible.map(({ category, product, href }) => {
          const gradientIndex = categories.findIndex((c) => c.slug === category.slug);
          return (
            <div key={product.id} className="mb-4 break-inside-avoid">
              <GiftCard
                category={category}
                product={product}
                href={href}
                gradientIndex={gradientIndex}
              />
            </div>
          );
        })}
      </div>

      {openIndex !== null && (
        <StoryViewer
          categories={categories}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
