import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Locale } from '@/lib/types';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BruxServices — Find Local Service Providers in Brussels',
  description:
    'Find trusted, English-speaking plumbers, electricians, cleaners, movers, and more across all 19 Brussels communes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (cookies().get('locale')?.value as Locale) || 'en';

  return (
    <html lang={locale}>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <LanguageProvider initialLocale={locale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
