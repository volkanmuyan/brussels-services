import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { CATEGORIES, COMMUNES } from '@/lib/data';
import { getProviders, getAllProviders } from '@/lib/store';
import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import CategoryPageClient from '@/components/CategoryPageClient';
import CategoryIcon from '@/components/CategoryIcon';

export const dynamic = 'force-dynamic';

const GROUP_COLORS: Record<string, { bg: string; icon: string }> = {
  'home-repair': { bg: 'bg-blue-100', icon: 'text-blue-600' },
  cleaning: { bg: 'bg-teal-100', icon: 'text-teal-600' },
  moving: { bg: 'bg-orange-100', icon: 'text-orange-600' },
  'home-services': { bg: 'bg-purple-100', icon: 'text-purple-600' },
  personal: { bg: 'bg-pink-100', icon: 'text-pink-600' },
  'print-signage': { bg: 'bg-yellow-100', icon: 'text-yellow-600' },
  auto: { bg: 'bg-slate-100', icon: 'text-slate-600' },
  beauty: { bg: 'bg-rose-100', icon: 'text-rose-600' },
  family: { bg: 'bg-cyan-100', icon: 'text-cyan-600' },
  events: { bg: 'bg-amber-100', icon: 'text-amber-600' },
  professional: { bg: 'bg-indigo-100', icon: 'text-indigo-600' },
};

interface PageProps {
  params: { category: string };
  searchParams: { commune?: string; q?: string };
}

export default function CategoryPage({ params, searchParams }: PageProps) {
  const locale = getLocale();
  const t = getT(locale);
  const lang = locale as 'en' | 'fr' | 'nl';

  const isAll = params.category === 'all';
  const category = isAll ? null : CATEGORIES.find((c) => c.slug === params.category);

  if (!isAll && !category) notFound();

  const providers = isAll
    ? getAllProviders()
    : getProviders({ category: params.category });

  const colors = category ? (GROUP_COLORS[category.group] ?? { bg: 'bg-slate-100', icon: 'text-slate-600' }) : { bg: 'bg-slate-100', icon: 'text-slate-600' };

  return (
    <div>
      {/* Page header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {t.provider.backToSearch}
          </Link>

          <div className="flex items-center gap-4">
            {category && (
              <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                <CategoryIcon name={category.icon} className={`w-6 h-6 ${colors.icon}`} />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isAll ? 'All Providers' : category!.name[lang]}
              </h1>
              {category && (
                <p className="text-slate-500 text-sm mt-0.5">
                  {category.description[lang]}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <CategoryPageClient
        providers={providers}
        category={category ?? null}
        allCategory={isAll}
        communes={COMMUNES}
        initialCommune={searchParams.commune ?? ''}
        initialSearch={searchParams.q ?? ''}
      />
    </div>
  );
}
