import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import { CATEGORIES, COMMUNES } from '@/lib/data';
import JoinForm from '@/components/JoinForm';
import { BadgeCheck, Star, Zap } from 'lucide-react';

export default function JoinPage() {
  const locale = getLocale();
  const t = getT(locale);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left — Benefits */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-slate-900 mb-3">{t.join.title}</h1>
          <p className="text-slate-600 mb-8">{t.join.subtitle}</p>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">
                  Get found by expats & locals
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">
                  Thousands of Brussels residents search for services each month.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">
                  "Verified Business" badge
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">
                  Add your KBO number and earn instant trust from potential customers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">
                  Featured placement (coming soon)
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">
                  Pin your business to the top of your category for maximum visibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <JoinForm categories={CATEGORIES} communes={COMMUNES} />
          </div>
        </div>
      </div>
    </div>
  );
}
