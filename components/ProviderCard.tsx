import Link from 'next/link';
import Image from 'next/image';
import { BadgeCheck, Star, MapPin } from 'lucide-react';
import { Provider } from '@/lib/types';
import { Translations } from '@/lib/i18n';

interface ProviderCardProps {
  provider: Provider;
  t: Translations;
  locale: string;
}

export default function ProviderCard({ provider, t, locale }: ProviderCardProps) {
  const langNames = t.common.languageNames as Record<string, string>;

  return (
    <Link
      href={`/provider/${provider.slug}`}
      className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* Top section */}
      <div className="p-5 flex items-start gap-4 flex-1">
        <div className="relative flex-shrink-0">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <Image
              src={provider.logoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(provider.name)}&background=dbeafe&color=1d4ed8&size=56`}
              alt={provider.name}
              width={56}
              height={56}
              className="object-cover w-full h-full"
              unoptimized
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
              {provider.name}
            </h3>
            {provider.isFeatured && (
              <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {t.common.featured}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 mt-1">
            {provider.isVerified && (
              <span className="inline-flex items-center gap-0.5 text-emerald-600 text-xs font-medium">
                <BadgeCheck className="w-3.5 h-3.5" />
                {t.common.verified}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-slate-500 line-clamp-2">
            {provider.description}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-4 flex flex-wrap items-center gap-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          {provider.communes.slice(0, 2).join(', ')}
          {provider.communes.length > 2 && ` +${provider.communes.length - 2}`}
        </span>
        <span className="text-slate-300">·</span>
        <span>
          {provider.languages
            .slice(0, 3)
            .map((l) => langNames[l] || l.toUpperCase())
            .join(', ')}
        </span>
      </div>
    </Link>
  );
}
