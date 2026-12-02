import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'Das beste Geschenk',
  description:
    'Pro Kategorie genau ein Geschenk: nicht das hübscheste, sondern die beste Lösung für das Problem.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={poppins.variable}>
      <body className="min-h-screen flex flex-col bg-white">
        <header className="border-b border-ink/10 bg-white">
          <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
            <Link href="/" className="font-heading text-lg font-extrabold tracking-tight text-accent">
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
