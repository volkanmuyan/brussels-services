import { cookies } from 'next/headers';
import { Locale } from './types';
import { getT } from './i18n';

export function getLocale(): Locale {
  return (cookies().get('locale')?.value as Locale) || 'en';
}

export function useServerT() {
  return getT(getLocale());
}
