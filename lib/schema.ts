import { z } from 'zod';

export const ProductSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    asin: z.string().regex(/^[A-Z0-9]{10}$/, 'ASIN muss 10 Großbuchstaben/Ziffern haben').optional(),
    amazonUrl: z.string().url().optional(),
    image: z.string().min(1),
    rank: z.enum(['beste-wahl', 'alternative']).default('beste-wahl'),
    priceNote: z.string().min(1),
    whyBest: z.string().min(1),
    description: z.string().min(1),
  })
  .refine((p) => p.asin || p.amazonUrl, {
    message: 'Jedes Produkt braucht entweder asin oder amazonUrl.',
  });

export const CategorySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  teaser: z.string().min(1),
  problem: z.string().min(1),
  // Kurzes Video zur aktuell besten Wahl dieser Kategorie, gezeigt im
  // Story-Viewer (lokaler Pfad unter /public oder externe Video-URL).
  // Optional: ohne Video zeigt die Story stattdessen videoPoster/das erste
  // Produktbild für ein paar Sekunden an.
  video: z.string().min(1).optional(),
  videoPoster: z.string().min(1).optional(),
  products: z.array(ProductSchema).min(1),
});

export type Product = z.infer<typeof ProductSchema>;
export type Category = z.infer<typeof CategorySchema>;
