import Link from 'next/link';
import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import { MapPin } from 'lucide-react';
import { CATEGORIES } from '@/lib/data';

export default function Footer() {
  const locale = getLocale();
  const t = getT(locale);

  const sampleCategories = CATEGORIES.slice(0, 6);

  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-white" />
              </div>
              <span>Brux<span className="text-blue-400">Services</span></span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Browse */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">
              {t.footer.browseCategories}
            </h3>
            <ul className="space-y-2 text-sm">
              {sampleCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {cat.name[locale as 'en' | 'fr' | 'nl']}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Providers */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">
              {t.footer.forProviders}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/join" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.listFree}
                </Link>
              </li>
              <li>
                <Link href="/join" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.howItWorks}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-slate-400">{t.footer.privacy}</span>
              </li>
              <li>
                <span className="text-slate-400">{t.footer.terms}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">{t.footer.copyright}</p>
          <Link href="/admin" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">
            {t.nav.admin}
          </Link>
        </div>
      </div>
    </footer>
  );
}
