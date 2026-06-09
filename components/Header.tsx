import Link from 'next/link';
import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { MapPin } from 'lucide-react';

export default function Header() {
  const locale = getLocale();
  const t = getT(locale);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span>
              Brux<span className="text-blue-600">Services</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              {t.nav.home}
            </Link>
            <Link href="/services/plumber" className="hover:text-slate-900 transition-colors">
              {t.nav.services}
            </Link>
            <Link href="/join" className="hover:text-slate-900 transition-colors">
              {t.nav.forProviders}
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              href="/join"
              className="hidden sm:inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t.nav.listBusiness}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
