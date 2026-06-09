'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { CheckCircle, Loader2 } from 'lucide-react';
import { submitJoinAction } from '@/app/actions';
import { Category, Commune } from '@/lib/types';
import { useLanguage } from './LanguageProvider';

const AVAILABLE_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'French / Français' },
  { code: 'nl', label: 'Dutch / Nederlands' },
  { code: 'ar', label: 'Arabic / العربية' },
  { code: 'tr', label: 'Turkish / Türkçe' },
  { code: 'es', label: 'Spanish / Español' },
  { code: 'pt', label: 'Portuguese / Português' },
  { code: 'pl', label: 'Polish / Polski' },
  { code: 'it', label: 'Italian / Italiano' },
  { code: 'de', label: 'German / Deutsch' },
];

interface JoinFormProps {
  categories: Category[];
  communes: Commune[];
}

export default function JoinForm({ categories, communes }: JoinFormProps) {
  const { t, locale } = useLanguage();
  const lang = locale as 'en' | 'fr' | 'nl';
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCommunes, setSelectedCommunes] = useState<string[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(['en']);

  function toggleItem(
    code: string,
    selected: string[],
    setSelected: (v: string[]) => void
  ) {
    setSelected(
      selected.includes(code)
        ? selected.filter((x) => x !== code)
        : [...selected, code]
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    selectedCategories.forEach((c) => formData.append('categories', c));
    selectedCommunes.forEach((c) => formData.append('communes', c));
    selectedLangs.forEach((l) => formData.append('languages', l));

    startTransition(async () => {
      await submitJoinAction(formData);
      setSubmitted(true);
    });
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{t.join.successTitle}</h2>
        <p className="text-slate-600 max-w-md mx-auto mb-6">{t.join.successMessage}</p>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          {t.join.backHome}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.join.businessName} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.join.phoneLabel} <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.join.emailLabel} <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.join.websiteLabel}
          </label>
          <input
            type="url"
            name="website"
            placeholder="https://"
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.join.kboLabel}
          </label>
          <input
            type="text"
            name="kboNumber"
            placeholder="BE0123456789"
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-slate-400 mt-1">{t.join.kboHint}</p>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {t.join.descriptionLabel} <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          required
          rows={4}
          placeholder={t.join.descriptionPlaceholder}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Services */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {t.join.categoriesLabel} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto border border-slate-200 rounded-xl p-3 bg-slate-50">
          {categories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() =>
                  toggleItem(cat.slug, selectedCategories, setSelectedCategories)
                }
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-700 group-hover:text-slate-900">
                {cat.name[lang]}
              </span>
            </label>
          ))}
        </div>
        {selectedCategories.length === 0 && (
          <p className="text-xs text-red-500 mt-1">Select at least one service.</p>
        )}
      </div>

      {/* Communes */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {t.join.communesLabel} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 border border-slate-200 rounded-xl p-3 bg-slate-50">
          {communes.map((c) => (
            <label key={c.slug} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCommunes.includes(c.name)}
                onChange={() =>
                  toggleItem(c.name, selectedCommunes, setSelectedCommunes)
                }
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-700 group-hover:text-slate-900">
                {c.name}
              </span>
            </label>
          ))}
        </div>
        {selectedCommunes.length === 0 && (
          <p className="text-xs text-red-500 mt-1">Select at least one commune.</p>
        )}
      </div>

      {/* Languages */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {t.join.languagesLabel} <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_LANGUAGES.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              onClick={() =>
                toggleItem(code, selectedLangs, setSelectedLangs)
              }
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                selectedLangs.includes(code)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-blue-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending || selectedCategories.length === 0 || selectedCommunes.length === 0}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
        {isPending ? t.join.submitting : t.join.submitButton}
      </button>
    </form>
  );
}
