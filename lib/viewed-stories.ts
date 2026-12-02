const STORAGE_KEY = 'viewedStories';

export function getViewedStories(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

export function markStoryViewed(slug: string): void {
  try {
    const viewed = getViewedStories();
    viewed.add(slug);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...viewed]));
  } catch {
    // localStorage not available (private mode, blocked, …) – ignore.
  }
}
