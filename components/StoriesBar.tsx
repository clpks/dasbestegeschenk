'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Category } from '@/lib/schema';
import { getViewedStories } from '@/lib/viewed-stories';

export function StoriesBar({
  categories,
  onOpen,
}: {
  categories: Category[];
  onOpen: (index: number) => void;
}) {
  const [viewed, setViewed] = useState<Set<string>>(new Set());

  useEffect(() => {
    setViewed(getViewedStories());
  }, []);

  return (
    <div className="-mx-6 flex gap-4 overflow-x-auto px-6 pb-2 scrollbar-hide">
      {categories.map((category, index) => {
        const isViewed = viewed.has(category.slug);
        const poster = category.videoPoster ?? category.products[0].image;
        return (
          <button
            key={category.slug}
            onClick={() => onOpen(index)}
            className="flex shrink-0 flex-col items-center gap-1.5"
          >
            <span
              className={`rounded-full p-[2.5px] ${
                isViewed
                  ? 'bg-ink/15'
                  : 'bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600'
              }`}
            >
              <span className="block rounded-full bg-paper p-[2px]">
                <span className="relative block h-16 w-16 overflow-hidden rounded-full bg-ink/5">
                  <Image src={poster} alt={category.name} fill sizes="64px" className="object-cover" />
                </span>
              </span>
            </span>
            <span className="max-w-[72px] truncate text-xs text-ink/70">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
