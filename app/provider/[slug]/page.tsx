import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  BadgeCheck,
  Star,
  Phone,
  Mail,
  Globe,
  MapPin,
  ChevronLeft,
  Languages,
  Tag,
  Building2,
} from 'lucide-react';
import { getProvider } from '@/lib/store';
import { CATEGORIES } from '@/lib/data';
import { getLocale } from '@/lib/locale';
import { getT } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { slug: string };
}

export default function ProviderPage({ params }: PageProps) {
  const locale = getLocale();
  const t = getT(locale);
  const lang = locale as 'en' | 'fr' | 'nl';

  const provider = getProvider(params.slug);
  if (!provider) notFound();

  const langNames = t.common.languageNames as Record<string, string>;

  const providerCategories = CATEGORIES.filter((c) =>
    provider.categories.includes(c.slug)
  );
  const firstCategorySlug = provider.categories[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Link
        href={firstCategorySlug ? `/services/${firstCategorySlug}` : '/'}
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        {t.provider.backToCategory}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-start gap-5">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                <Image
                  src={
                    provider.logoUrl ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.name)}&background=dbeafe&color=1d4ed8&size=80`
                  }
                  alt={provider.name}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                  unoptimized
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start gap-2 mb-1">
                  <h1 className="text-2xl font-bold text-slate-900">{provider.name}</h1>
                  {provider.isFeatured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full mt-1">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {t.common.featured}
                    </span>
                  )}
                </div>
                {provider.isVerified && (
                  <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium mb-3">
                    <BadgeCheck className="w-4 h-4" />
                    {t.provider.verifiedBusiness}
                    {provider.kboNumber && (
                      <span className="text-slate-400 font-normal ml-1">
                        · {t.provider.kbo}: {provider.kboNumber}
                      </span>
                    )}
                  </div>
                )}
                {/* Communes pills */}
                <div className="flex flex-wrap gap-1.5">
                  {provider.communes.slice(0, 4).map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full"
                    >
                      <MapPin className="w-2.5 h-2.5" />
                      {c}
                    </span>
                  ))}
                  {provider.communes.length > 4 && (
                    <span className="text-xs text-slate-400 self-center">
                      +{provider.communes.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-3">{t.provider.about}</h2>
            <p className="text-slate-600 leading-relaxed">{provider.description}</p>
          </div>

          {/* Gallery */}
          {provider.gallery.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">{t.provider.gallery}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {provider.gallery.map((url, i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden bg-slate-100">
                    <Image
                      src={url}
                      alt={`${provider.name} — photo ${i + 1}`}
                      width={400}
                      height={300}
                      className="object-cover w-full h-full"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Services */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-slate-400" />
              {t.provider.categories}
            </h2>
            <div className="flex flex-wrap gap-2">
              {providerCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/services/${cat.slug}`}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors"
                >
                  {cat.name[lang]}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Quote CTA */}
          <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-sm">
            <h3 className="font-bold text-lg mb-2">{t.provider.requestQuote}</h3>
            <p className="text-blue-100 text-sm mb-4">
              Get a free, no-obligation quote from {provider.name}.
            </p>
            <Link
              href={`/quote?providerId=${provider.id}&category=${provider.categories[0] ?? ''}`}
              className="block w-full text-center px-4 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
            >
              {t.provider.requestQuote}
            </Link>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-900">{t.provider.contactProvider}</h3>

            {provider.phone && (
              <a
                href={`tel:${provider.phone}`}
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-blue-600 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Phone className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
                </div>
                <span>{provider.phone}</span>
              </a>
            )}

            {provider.email && (
              <a
                href={`mailto:${provider.email}`}
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-blue-600 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
                </div>
                <span className="truncate">{provider.email}</span>
              </a>
            )}

            {provider.website && (
              <a
                href={provider.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-700 hover:text-blue-600 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Globe className="w-4 h-4 text-slate-500 group-hover:text-blue-600" />
                </div>
                <span className="truncate">{t.provider.website}</span>
              </a>
            )}
          </div>

          {/* Languages */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Languages className="w-4 h-4 text-slate-400" />
              {t.provider.languages}
            </h3>
            <div className="flex flex-wrap gap-2">
              {provider.languages.map((l) => (
                <span
                  key={l}
                  className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                >
                  {langNames[l] || l.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* All communes */}
          {provider.communes.length > 4 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-400" />
                {t.provider.communes}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {provider.communes.map((c) => (
                  <span
                    key={c}
                    className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
