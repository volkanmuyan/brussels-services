import { Globe, BadgeCheck, MapPin, Sparkles } from 'lucide-react';
import { Translations } from '@/lib/i18n';

interface TrustSectionProps {
  t: Translations;
}

const ITEMS = [
  { key: 'english', Icon: Globe, color: 'blue' },
  { key: 'verified', Icon: BadgeCheck, color: 'emerald' },
  { key: 'local', Icon: MapPin, color: 'violet' },
  { key: 'free', Icon: Sparkles, color: 'amber' },
] as const;

const COLOR_MAP: Record<string, { bg: string; icon: string }> = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-600' },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600' },
  violet: { bg: 'bg-violet-50', icon: 'text-violet-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600' },
};

export default function TrustSection({ t }: TrustSectionProps) {
  const trust = t.trust;

  return (
    <section className="bg-slate-50 rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">{t.home.trustTitle}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map(({ key, Icon, color }) => {
          const { bg, icon } = COLOR_MAP[color];
          return (
            <div key={key} className="flex flex-col items-center text-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${icon}`} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">
                  {trust[key as keyof typeof trust]}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {trust[`${key}Desc` as keyof typeof trust]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
