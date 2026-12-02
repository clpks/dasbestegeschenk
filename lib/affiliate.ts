const AMAZON_HOST_PATTERN = /(^|\.)amazon\.[a-z.]+$/i;

function getTrackingTag(): string {
  const tag = process.env.AMAZON_TRACKING_ID;
  if (!tag) {
    throw new Error(
      'AMAZON_TRACKING_ID ist nicht gesetzt. In .env.local (lokal) bzw. in den Vercel-Projekteinstellungen (Production) hinterlegen.'
    );
  }
  return tag;
}

/**
 * Baut aus einer ASIN einen kanonischen Amazon.de-Produktlink mit Tracking-Tag.
 */
export function buildAsinUrl(asin: string, tag: string = getTrackingTag()): string {
  return `https://www.amazon.de/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(tag)}`;
}

/**
 * Hängt den Tracking-Tag an eine beliebige Amazon-URL an (z.B. Store-Seiten,
 * die keine ASIN haben) und ersetzt einen eventuell vorhandenen alten Tag.
 */
export function withTrackingTag(rawUrl: string, tag: string = getTrackingTag()): string {
  const url = new URL(rawUrl);
  if (!AMAZON_HOST_PATTERN.test(url.hostname)) {
    throw new Error(`Erwarte eine amazon.* URL, bekam: ${url.hostname}`);
  }
  url.searchParams.set('tag', tag);
  return url.toString();
}

/**
 * Einstiegspunkt für ein Product aus den Kategorie-Daten: nutzt die ASIN,
 * wenn vorhanden (stabiler, kanonischer Link), sonst die rohe amazonUrl
 * (z.B. für Amazon-Stores ohne einzelne Produktseite).
 */
export function buildAffiliateUrl(product: { asin?: string; amazonUrl?: string }): string {
  if (product.asin) return buildAsinUrl(product.asin);
  if (product.amazonUrl) return withTrackingTag(product.amazonUrl);
  throw new Error('Produkt braucht entweder asin oder amazonUrl.');
}
