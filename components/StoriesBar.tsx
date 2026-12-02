'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Category } from '@/lib/schema';
import { getViewedStories } from '@/lib/viewed-stories';
import { gradientFor } from '@/lib/gradients';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import { MediaIcon } from '@/components/MediaIcon';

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
    <div className="-mx-6 flex gap-5 overflow-x-auto px-6 pb-2 scrollbar-hide">
      {categories.map((category, index) => {
        const isViewed = viewed.has(category.slug);
        const poster = category.videoPoster ?? category.products[0].image;
        const hasRealPoster = poster !== PLACEHOLDER_IMAGE;
        const gradient = gradientFor(index);

        return (
          <button
            key={category.slug}
            onClick={() => onOpen(index)}
            className="flex shrink-0 flex-col items-center gap-2"
          >
            <span
              className={`rounded-full p-[3px] ${
                isViewed ? 'bg-ink/15' : 'bg-gradient-to-tr from-rose-300 via-pink-400 to-amber-300'
              }`}
            >
              <span className="block rounded-full bg-white p-[3px]">
                <span
                  className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${gradient.bg}`}
                >
                  {hasRealPoster ? (
                    <Image src={poster} alt={category.name} fill sizes="80px" className="object-cover" />
                  ) : (
                    <MediaIcon className="h-8 w-8 text-white/90" />
                  )}
                </span>
              </span>
            </span>
            <span className="line-clamp-2 w-20 text-center text-xs font-medium leading-tight text-ink/70">
              {category.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
