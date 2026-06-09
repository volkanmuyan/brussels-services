'use client';

import { useState, useMemo } from 'react';
import { Provider, Category, Commune } from '@/lib/types';
import { useLanguage } from './LanguageProvider';
import ProviderCard from './ProviderCard';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

interface CategoryPageClientProps {
  providers: Provider[];
  category: Category | null;
  allCategory: boolean;
  communes: Commune[];
  initialCommune: string;
  initialSearch: string;
}

export default function CategoryPageClient({
  providers,
  category,
  allCategory,
  communes,
  initialCommune,
  initialSearch,
}: CategoryPageClientProps) {
  const { t, locale } = useLanguage();
  const lang = locale as 'en' | 'fr' | 'nl';

  const [commune, setCommune] = useState(initialCommune);
  const [sort, setSort] = useState<'featured' | 'name' | 'newest'>('featured');
  const [search, setSearch] = useState(initialSearch);

  const filtered = useMemo(() => {
    let list = [...providers];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (commune) {
      list = list.filter((p) => p.communes.includes(commune));
    }

    if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'newest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      // featured first
      list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return list;
  }, [providers, commune, sort, search]);

  return (
    <div>
      {/* Filters bar */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-3">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 flex-shrink-0" />

          {/* Search within category */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.hero.searchPlaceholder}
            className="flex-1 min-w-[160px] max-w-xs text-sm border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          {/* Commune filter */}
          <div className="relative">
            <select
              value={commune}
              onChange={(e) => setCommune(e.target.value)}
              className="appearance-none pl-3 pr-8 py-1.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer"
            >
              <option value="">{t.category.allCommunes}</option>
              {communes.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort */}
          <div className="relative ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="appearance-none pl-3 pr-8 py-1.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer"
            >
              <option value="featured">{t.category.sortFeatured}</option>
              <option value="name">{t.category.sortName}</option>
              <option value="newest">{t.category.sortNewest}</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <span className="text-sm text-slate-500 flex-shrink-0">
            {filtered.length} {t.category.providers}
          </span>
        </div>
      </div>

      {/* Provider grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg font-medium text-slate-700">{t.category.noResults}</p>
            <p className="text-sm text-slate-500 mt-2">{t.category.noResultsHint}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <ProviderCard key={p.id} provider={p} t={t} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
