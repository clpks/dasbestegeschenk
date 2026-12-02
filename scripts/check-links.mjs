#!/usr/bin/env node
// Checks every product's Amazon affiliate link still resolves to a live
// product/store page. Runs daily via .github/workflows/check-links.yml.
//
// Amazon can serve a CAPTCHA/"robot check" page to automated clients, which
// looks like a failure but isn't a dead link — those are reported as
// "unklar" (needs a human look) rather than failing the whole run, so the
// daily job only goes red on a confirmed "page gone" response.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data', 'categories');
const REPORT_PATH = path.join(ROOT, 'data', 'link-check-report.json');

const TAG = process.env.AMAZON_TRACKING_ID;
if (!TAG) {
  console.error('AMAZON_TRACKING_ID fehlt (als Secret im Workflow setzen).');
  process.exit(1);
}

const DEAD_PAGE_MARKERS = [
  'Diese Seite ist zur Zeit nicht verfügbar',
  'Entschuldigung! Wir konnten diese Seite nicht finden',
  "Sorry, we couldn't find that page",
  'Seite nicht gefunden',
];

const CAPTCHA_MARKERS = ['Geben Sie die Zeichen', 'Enter the characters you see below', 'robot check'];

function buildUrl(product) {
  if (product.asin) {
    return `https://www.amazon.de/dp/${product.asin}?tag=${TAG}`;
  }
  const url = new URL(product.amazonUrl);
  url.searchParams.set('tag', TAG);
  return url.toString();
}

async function checkOne(categorySlug, product) {
  const url = buildUrl(product);
  const base = { category: categorySlug, productId: product.id, url };

  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
        'Accept-Language': 'de-DE,de;q=0.9',
      },
    });

    if (!res.ok) {
      return { ...base, status: res.status, result: 'broken' };
    }

    const body = await res.text();
    if (DEAD_PAGE_MARKERS.some((marker) => body.includes(marker))) {
      return { ...base, status: res.status, result: 'broken' };
    }
    if (CAPTCHA_MARKERS.some((marker) => body.includes(marker))) {
      return { ...base, status: res.status, result: 'unklar' };
    }
    return { ...base, status: res.status, result: 'ok' };
  } catch (err) {
    return { ...base, status: null, result: 'unklar', error: String(err) };
  }
}

const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.json'));
const results = [];

for (const file of files) {
  const category = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'));
  for (const product of category.products) {
    // Sequential + small delay: avoid tripping Amazon's bot detection by
    // hammering it with parallel requests.
    results.push(await checkOne(category.slug, product));
    await new Promise((r) => setTimeout(r, 1500));
  }
}

const report = {
  checkedAt: new Date().toISOString(),
  results,
};

fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + '\n');

const broken = results.filter((r) => r.result === 'broken');
const unclear = results.filter((r) => r.result === 'unklar');

console.log(`${results.length} Links geprüft: ${results.length - broken.length - unclear.length} ok, ${unclear.length} unklar, ${broken.length} defekt.`);
for (const r of [...broken, ...unclear]) {
  console.log(`  [${r.result}] ${r.category}/${r.productId}: ${r.url}`);
}

if (broken.length > 0) {
  console.error('Mindestens ein Link ist bestätigt defekt.');
  process.exit(1);
}
