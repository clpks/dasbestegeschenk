'use client';

import { useState } from 'react';
import type { Category } from '@/lib/schema';
import { StoriesBar } from '@/components/StoriesBar';
import { StoryViewer } from '@/components/StoryViewer';

export function HomeClient({
  categories,
  children,
}: {
  categories: Category[];
  children: React.ReactNode;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <StoriesBar categories={categories} onOpen={setOpenIndex} />
      {children}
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
