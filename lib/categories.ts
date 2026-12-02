import fs from 'node:fs';
import path from 'node:path';
import { CategorySchema, type Category } from './schema';

const DATA_DIR = path.join(process.cwd(), 'data', 'categories');

let cache: Category[] | null = null;

export function getAllCategories(): Category[] {
  if (cache) return cache;

  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.json'));

  cache = files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'));
    const result = CategorySchema.safeParse(raw);
    if (!result.success) {
      throw new Error(
        `Ungültige Kategorie-Daten in data/categories/${file}:\n${result.error.toString()}`
      );
    }
    return result.data;
  });

  return cache;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getAllCategories().find((c) => c.slug === slug);
}
