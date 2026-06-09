import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import { CATEGORIES, COMMUNES } from '@/lib/data';
import { getProvider } from '@/lib/store';
import QuoteForm from '@/components/QuoteForm';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

interface PageProps {
  searchParams: { providerId?: string; category?: string };
}

export default function QuotePage({ searchParams }: PageProps) {
  const locale = getLocale();
  const t = getT(locale);

  const provider = searchParams.providerId
    ? getProvider(
        searchParams.providerId.startsWith('id:')
          ? searchParams.providerId.slice(3)
          : ''
      )
    : null;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        {t.common.back}
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">{t.quote.title}</h1>
        <p className="text-slate-500 mt-2">{t.quote.subtitle}</p>
        {provider && (
          <div className="mt-3 flex items-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg px-3 py-2">
            <span>Requesting quote from:</span>
            <Link href={`/provider/${provider.slug}`} className="font-semibold hover:underline">
              {provider.name}
            </Link>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <QuoteForm
          categories={CATEGORIES}
          communes={COMMUNES}
          initialProviderId={searchParams.providerId ?? ''}
          initialCategory={searchParams.category ?? ''}
        />
      </div>
    </div>
  );
}
