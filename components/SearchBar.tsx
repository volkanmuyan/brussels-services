'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ChevronDown } from 'lucide-react';
import { Category, Commune } from '@/lib/types';
import { Translations } from '@/lib/i18n';
import { useLanguage } from './LanguageProvider';

interface SearchBarProps {
  categories: Category[];
  communes: Commune[];
  t: Translations;
}

export default function SearchBar({ categories, communes }: SearchBarProps) {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [commune, setCommune] = useState('');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (commune) params.set('commune', commune);

    if (category) {
      router.push(`/services/${category}?${params.toString()}`);
    } else {
      router.push(`/services/all?${params.toString()}`);
    }
  }

  const lang = locale as 'en' | 'fr' | 'nl';

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 flex flex-col sm:flex-row gap-2"
    >
      {/* Text search */}
      <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
        <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.hero.searchPlaceholder}
          className="flex-1 bg-transparent text-slate-800 placeholder:text-slate-400 text-sm outline-none"
        />
      </div>

      <div className="hidden sm:block w-px bg-slate-200 self-stretch my-1" />

      {/* Category select */}
      <div className="relative flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors min-w-[160px]">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="appearance-none w-full bg-transparent text-sm text-slate-700 outline-none cursor-pointer pr-5"
          aria-label={t.hero.categoryLabel}
        >
          <option value="">{t.hero.allCategories}</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name[lang]}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
      </div>

      <div className="hidden sm:block w-px bg-slate-200 self-stretch my-1" />

      {/* Commune select */}
      <div className="relative flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors min-w-[150px]">
        <select
          value={commune}
          onChange={(e) => setCommune(e.target.value)}
          className="appearance-none w-full bg-transparent text-sm text-slate-700 outline-none cursor-pointer pr-5"
          aria-label={t.hero.communeLabel}
        >
          <option value="">{t.hero.allCommunes}</option>
          {communes.map((c) => (
            <option key={c.slug} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
      </div>

      <button
        type="submit"
        className="sm:flex-shrink-0 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
      >
        {t.hero.searchButton}
      </button>
    </form>
  );
}
