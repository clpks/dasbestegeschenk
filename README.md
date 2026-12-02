# Das beste Geschenk

Pro Kategorie genau eine Empfehlung: nicht die hübscheste, sondern die
verlässlichste Lösung für ein konkretes Problem. Finanziert über das
Amazon-Partnerprogramm (Affiliate-Links).

## Stand des Projekts

- [x] Next.js + TypeScript + Tailwind Grundgerüst
- [x] Datenmodell für Kategorien/Produkte (`data/categories/*.json`, Zod-validiert)
- [x] Affiliate-Link-Builder (`lib/affiliate.ts`) – hängt den Tracking-Tag automatisch an
- [x] Homepage: Instagram-Stories-artige Leiste oben (Video/Bild je Kategorie) +
      Grid mit allen Geschenkvorschlägen darunter
- [x] Kräftiges, farbenfrohes Karten-Design mit Filter-Tabs pro Kategorie
      (orientiert an einem Design-Referenzvideo)
- [x] Kategorie-Seiten (Detailansicht je Kategorie)
- [x] Beispiel-Kategorien: `verkehr` (Fahrrad), `gesundheit-unterwegs` (Insektenstichheiler)
- [x] Täglicher Link-Check per GitHub Action
- [ ] Produktfotos unter `public/images/<kategorie>/` ablegen (aktuell genereller Platzhalter)
- [ ] Kurze Videos je Kategorie für die Stories-Leiste ergänzen (siehe unten)
- [ ] Amazon PA-API anbinden, sobald Zugang besteht (siehe unten)
- [ ] Domain + Vercel-Deployment einrichten
- [ ] Weitere Kategorien befüllen

## Wie Kategorien/Produkte gepflegt werden

Jede Kategorie ist eine JSON-Datei unter `data/categories/`, z.B.:

```json
{
  "slug": "verkehr",
  "name": "Verkehr & Mobilität",
  "teaser": "Ein Satz, der auf der Startseite steht",
  "problem": "Welches konkrete Problem löst diese Kategorie?",
  "video": "/videos/verkehr.mp4",
  "videoPoster": "/images/verkehr/cover.jpg",
  "products": [
    {
      "id": "eindeutige-id",
      "name": "Produktname",
      "asin": "B0XXXXXXXX",
      "image": "/images/verkehr/produkt.jpg",
      "rank": "beste-wahl",
      "priceNote": "z.B. Richtpreis oder Hinweis",
      "whyBest": "Warum das die beste Lösung ist (1-2 Sätze)",
      "description": "Längere Beschreibung"
    }
  ]
}
```

- Entweder `asin` (für normale Produktseiten, erzeugt einen kanonischen
  `amazon.de/dp/ASIN`-Link) **oder** `amazonUrl` angeben (z.B. für
  Amazon-Stores ohne einzelne Produktseite wie den Fahrrad-Store).
- `video`/`videoPoster` sind optional: Pfad zu einer mp4 (unter `public/`
  oder eine externe URL) bzw. deren Vorschaubild. Ohne `video` zeigt die
  Story stattdessen `videoPoster` bzw. das erste Produktbild für ein paar
  Sekunden an – die Seite funktioniert also auch ganz ohne Videos.
- Die Datei wird beim Build automatisch eingelesen und validiert
  (`lib/schema.ts`) – fehlerhafte Daten brechen den Build mit einer klaren
  Fehlermeldung ab, statt live kaputt zu gehen.
- Eine neue Kategorie = eine neue JSON-Datei. Kein Code-Änderung nötig.
- Platzhalterbild `public/images/placeholder.jpg`, solange noch kein
  echtes Produktfoto vorliegt – Komponenten erkennen das automatisch
  (`lib/constants.ts`, `PLACEHOLDER_IMAGE`) und zeigen stattdessen ein
  generisches Icon auf Farbverlauf statt des Platzhalterbilds an.
- Die Verlaufsfarbe je Kategorie (Story-Kreis, Karten-Hintergrund,
  Kategorie-Punkt) wird automatisch aus der Position der Kategorie
  vergeben (`lib/gradients.ts`) – keine Pflege pro Kategorie nötig.

### Videos für die Stories-Leiste

Kurze Videos (5–15 Sek.) sind das Herzstück des Story-Formats. Wichtig:
**kein Amazon-Produktvideo 1:1 übernehmen** – die gehören dem Hersteller/der
Marke, nicht dir, und eine Neuveröffentlichung ohne Lizenz ist ein
Urheberrechtsrisiko. Stattdessen eignen sich eigene kurze Clips (z.B. das
Produkt kurz in Aktion zeigen) oder lizenzierte/eigene Demo-Aufnahmen. Bis
solche Clips existieren, läuft die Seite automatisch im Bild-Modus weiter.

## Affiliate-Links aktuell halten

Aktuell (ohne PA-API-Zugang):

- `AMAZON_TRACKING_ID` als Umgebungsvariable gesetzt (lokal in `.env.local`,
  in Vercel als Projekt-Variable, in GitHub Actions als Secret
  `AMAZON_TRACKING_ID`) – wird automatisch an jeden Link angehängt.
- Ein täglicher GitHub-Actions-Workflow
  (`.github/workflows/check-links.yml`) ruft jeden Produktlink auf und prüft,
  ob die Seite noch existiert. Ergebnis landet in
  `data/link-check-report.json`. Bei einem bestätigt toten Link schlägt der
  Workflow fehl (GitHub schickt dir dazu automatisch eine Mail).
- Amazon kann automatisierte Zugriffe gelegentlich mit einer
  Captcha-/Robot-Check-Seite beantworten – das wird als "unklar" markiert,
  nicht als "defekt", damit der Check nicht ständig grundlos rot wird.

Sobald ein Amazon-PartnerNet-Konto mit **Product Advertising API (PA-API
5.0)**-Zugang besteht (Voraussetzung: mindestens 3 qualifizierte Verkäufe
über die Partner-Links), kann `lib/affiliate.ts` um einen PA-API-Client
erweitert werden, der Preis, Verfügbarkeit und Bild live aus der API zieht,
statt nur den Tracking-Tag anzuhängen. Das ist der nächste sinnvolle
Ausbauschritt.

## Entwicklung

```bash
npm install
cp .env.example .env.local   # AMAZON_TRACKING_ID eintragen
npm run dev
```

```bash
npm run build       # Production-Build, validiert alle Kategorie-Daten
npm run check-links # Link-Check manuell anstoßen (braucht AMAZON_TRACKING_ID)
```

## Hosting

Gedacht für Vercel (kostenlos für dieses Volumen, automatisches Deployment
bei jedem Push). `AMAZON_TRACKING_ID` muss dort als Environment Variable
gesetzt werden, bevor der erste Produktions-Build läuft.
