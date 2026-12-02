'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Category } from '@/lib/schema';
import { markStoryViewed } from '@/lib/viewed-stories';
import { gradientFor } from '@/lib/gradients';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';
import { MediaIcon } from '@/components/MediaIcon';

const IMAGE_DURATION_MS = 5000;

export function StoryViewer({
  categories,
  startIndex,
  onClose,
}: {
  categories: Category[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const category = categories[index];
  const bestPick = category.products[0];
  const poster = category.videoPoster ?? bestPick.image;
  const hasRealPoster = poster !== PLACEHOLDER_IMAGE;
  const gradient = gradientFor(index);

  const goTo = useCallback(
    (next: number) => {
      if (next < 0) return;
      if (next >= categories.length) {
        onClose();
        return;
      }
      setProgress(0);
      setIndex(next);
    },
    [categories.length, onClose]
  );

  useEffect(() => {
    markStoryViewed(category.slug);
  }, [category.slug]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (category.video) return; // Video treibt den Fortschritt selbst über onTimeUpdate/onEnded.
    const start = Date.now();
    timerRef.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / IMAGE_DURATION_MS) * 100);
      setProgress(pct);
      if (pct >= 100) goTo(index + 1);
    }, 50);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // index bewusst in den Deps, category.video nicht (Timer soll bei
    // Story-Wechsel neu starten, nicht bei jedem Re-Render).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goTo(index + 1);
      if (e.key === 'ArrowLeft') goTo(index - 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [index, goTo, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <div className="relative flex h-full w-full max-w-md flex-col overflow-hidden bg-black sm:h-[90vh] sm:rounded-xl">
        <div className="absolute inset-x-0 top-0 z-10 flex gap-1 p-2">
          {categories.map((c, i) => (
            <div key={c.slug} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
              <div
                className="h-full bg-white"
                style={{ width: i < index ? '100%' : i === index ? `${progress}%` : '0%' }}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-x-0 top-6 z-10 flex items-center justify-between px-4 pt-3">
          <div className="flex items-center gap-2 text-white">
            <span
              className={`relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${gradient.bg}`}
            >
              {hasRealPoster ? (
                <Image src={poster} alt="" fill sizes="32px" className="object-cover" />
              ) : (
                <MediaIcon className="h-4 w-4 text-white" />
              )}
            </span>
            <span className="font-heading text-sm font-bold">{category.name}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Schließen"
            className="rounded-full bg-black/40 p-2 text-white"
          >
            ✕
          </button>
        </div>

        <div className="relative flex-1 bg-ink/20">
          {category.video ? (
            <video
              key={category.slug}
              src={category.video}
              poster={category.videoPoster ?? bestPick.image}
              className="h-full w-full object-cover"
              autoPlay
              muted
              playsInline
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration) setProgress((v.currentTime / v.duration) * 100);
              }}
              onEnded={() => goTo(index + 1)}
            />
          ) : hasRealPoster ? (
            <Image
              src={poster}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 100vw, 448px"
              className="object-cover"
            />
          ) : (
            <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient.bg}`}>
              <MediaIcon className="h-20 w-20 text-white/90" />
            </div>
          )}

          <button
            aria-label="Vorherige Story"
            onClick={() => goTo(index - 1)}
            className="absolute inset-y-0 left-0 w-1/3"
          />
          <button
            aria-label="Nächste Story"
            onClick={() => goTo(index + 1)}
            className="absolute inset-y-0 right-0 w-1/3"
          />
        </div>

        <Link
          href={`/${category.slug}`}
          className="z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent p-4 text-white"
        >
          <span className="min-w-0">
            <span className="block text-xs text-white/70">Beste Wahl</span>
            <span className="font-heading block truncate font-bold">{bestPick.name}</span>
          </span>
          <span className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">
            Ansehen
          </span>
        </Link>
      </div>
    </div>
  );
}
