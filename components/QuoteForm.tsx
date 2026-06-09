'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { CheckCircle, Loader2 } from 'lucide-react';
import { submitQuoteAction } from '@/app/actions';
import { Category, Commune } from '@/lib/types';
import { useLanguage } from './LanguageProvider';

const LANGUAGES = ['en', 'fr', 'nl', 'ar', 'tr', 'es', 'pt', 'pl', 'it', 'de'];

interface QuoteFormProps {
  categories: Category[];
  communes: Commune[];
  initialProviderId?: string;
  initialCategory?: string;
}

export default function QuoteForm({
  categories,
  communes,
  initialProviderId = '',
  initialCategory = '',
}: QuoteFormProps) {
  const { t, locale } = useLanguage();
  const lang = locale as 'en' | 'fr' | 'nl';
  const langNames = t.common.languageNames as Record<string, string>;
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(['en']);

  function toggleLang(code: string) {
    setSelectedLangs((prev) =>
      prev.includes(code) ? prev.filter((l) => l !== code) : [...prev, code]
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    selectedLangs.forEach((l) => formData.append('languages', l));

    startTransition(async () => {
      await submitQuoteAction(formData);
      setSubmitted(true);
    });
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{t.quote.successTitle}</h2>
        <p className="text-slate-600 max-w-md mx-auto mb-6">{t.quote.successMessage}</p>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          {t.quote.backHome}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {initialProviderId && (
        <input type="hidden" name="providerId" value={initialProviderId} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.quote.nameLabel} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="customerName"
            required
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.quote.emailLabel} <span className="text-red-500">*</span>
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
            {t.quote.phoneLabel}
          </label>
          <input
            type="tel"
            name="phone"
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            {t.quote.communeLabel} <span className="text-red-500">*</span>
          </label>
          <select
            name="commune"
            required
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">{t.quote.selectCommune}</option>
            {communes.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {t.quote.categoryLabel} <span className="text-red-500">*</span>
        </label>
        <select
          name="category"
          required
          defaultValue={initialCategory}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">{t.quote.selectCategory}</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name[lang]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {t.quote.descriptionLabel} <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          required
          rows={4}
          placeholder={t.quote.descriptionPlaceholder}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {t.quote.photoLabel}
        </label>
        <input
          type="file"
          name="photo"
          accept="image/*"
          className="w-full text-sm text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
        />
        <p className="text-xs text-slate-400 mt-1">{t.quote.photoHint}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {t.quote.languagesLabel}
        </label>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => toggleLang(code)}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                selectedLangs.includes(code)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-blue-300'
              }`}
            >
              {langNames[code] || code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
        {isPending ? t.quote.sending : t.quote.submitButton}
      </button>
    </form>
  );
}
