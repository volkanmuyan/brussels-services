'use client';

import { useLanguage } from './LanguageProvider';
import { Locale } from '@/lib/types';

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 text-sm font-medium">
      {LOCALES.map((l, i) => (
        <span key={l.code} className="flex items-center">
          <button
            onClick={() => setLocale(l.code)}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              locale === l.code
                ? 'text-blue-600 font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            aria-current={locale === l.code ? 'true' : undefined}
          >
            {l.label}
          </button>
          {i < LOCALES.length - 1 && (
            <span className="text-slate-300 select-none">|</span>
          )}
        </span>
      ))}
    </div>
  );
}
