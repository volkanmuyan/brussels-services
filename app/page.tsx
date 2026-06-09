import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import { CATEGORIES, COMMUNES } from '@/lib/data';
import { getFeaturedProviders } from '@/lib/store';
import SearchBar from '@/components/SearchBar';
import CategoryGrid from '@/components/CategoryGrid';
import ProviderCard from '@/components/ProviderCard';
import TrustSection from '@/components/TrustSection';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const locale = getLocale();
  const t = getT(locale);
  const featured = getFeaturedProviders();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              {t.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl">
              {t.hero.subheadline}
            </p>
            <SearchBar categories={CATEGORIES} communes={COMMUNES} t={t} />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Featured providers */}
        {featured.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{t.home.featuredTitle}</h2>
                <p className="text-slate-500 text-sm mt-1">{t.home.featuredSubtitle}</p>
              </div>
              <Link
                href="/services/all"
                className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:underline"
              >
                {t.home.viewAllProviders}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featured.map((p) => (
                <ProviderCard key={p.id} provider={p} t={t} locale={locale} />
              ))}
            </div>
          </section>
        )}

        {/* Trust section */}
        <TrustSection t={t} />

        {/* Category grid */}
        <CategoryGrid t={t} locale={locale} />
      </div>
    </div>
  );
}
