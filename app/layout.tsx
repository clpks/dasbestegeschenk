import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Das beste Geschenk',
  description:
    'Pro Kategorie genau ein Geschenk: nicht das hübscheste, sondern die beste Lösung für das Problem.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-ink/10 bg-paper">
          <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Das beste Geschenk
            </Link>
          </div>
        </header>
        <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-10">{children}</main>
        <footer className="border-t border-ink/10">
          <div className="mx-auto max-w-3xl px-6 py-6 text-sm text-ink/60">
            Als Amazon-Partner verdienen wir an qualifizierten Käufen über die Links auf dieser
            Seite.
          </div>
        </footer>
      </body>
    </html>
  );
}
