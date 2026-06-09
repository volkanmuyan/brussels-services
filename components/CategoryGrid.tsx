import Link from 'next/link';
import { CATEGORIES, CATEGORY_GROUPS } from '@/lib/data';
import CategoryIcon from './CategoryIcon';
import { Translations } from '@/lib/i18n';

const GROUP_COLORS: Record<string, { bg: string; icon: string; border: string }> = {
  'home-repair': { bg: 'bg-blue-50', icon: 'text-blue-600', border: 'border-blue-100' },
  cleaning: { bg: 'bg-teal-50', icon: 'text-teal-600', border: 'border-teal-100' },
  moving: { bg: 'bg-orange-50', icon: 'text-orange-600', border: 'border-orange-100' },
  'home-services': { bg: 'bg-purple-50', icon: 'text-purple-600', border: 'border-purple-100' },
  personal: { bg: 'bg-pink-50', icon: 'text-pink-600', border: 'border-pink-100' },
  'print-signage': { bg: 'bg-yellow-50', icon: 'text-yellow-600', border: 'border-yellow-100' },
  auto: { bg: 'bg-slate-100', icon: 'text-slate-600', border: 'border-slate-200' },
  beauty: { bg: 'bg-rose-50', icon: 'text-rose-600', border: 'border-rose-100' },
  family: { bg: 'bg-cyan-50', icon: 'text-cyan-600', border: 'border-cyan-100' },
  events: { bg: 'bg-amber-50', icon: 'text-amber-600', border: 'border-amber-100' },
  professional: { bg: 'bg-indigo-50', icon: 'text-indigo-600', border: 'border-indigo-100' },
};

interface CategoryGridProps {
  t: Translations;
  locale: string;
}

export default function CategoryGrid({ t, locale }: CategoryGridProps) {
  const lang = locale as 'en' | 'fr' | 'nl';

  return (
    <section className="space-y-10">
      <h2 className="text-2xl font-bold text-slate-900">{t.home.categoriesTitle}</h2>

      {CATEGORY_GROUPS.map(({ group, label }) => {
        const groupCats = CATEGORIES.filter((c) => c.group === group);
        const colors = GROUP_COLORS[group] ?? { bg: 'bg-slate-50', icon: 'text-slate-600', border: 'border-slate-200' };

        return (
          <div key={group}>
            <h3 className="text-base font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${colors.icon.replace('text-', 'bg-')}`} />
              {label[lang]}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {groupCats.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/services/${cat.slug}`}
                  className={`group flex flex-col items-center gap-2 p-4 rounded-xl border ${colors.bg} ${colors.border} hover:shadow-md transition-all duration-200 text-center`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors.bg}`}>
                    <CategoryIcon name={cat.icon} className={`w-5 h-5 ${colors.icon}`} />
                  </div>
                  <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900 leading-tight">
                    {cat.name[lang]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
