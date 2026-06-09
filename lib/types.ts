export type Locale = 'en' | 'fr' | 'nl';

export type CategoryGroup =
  | 'home-repair'
  | 'cleaning'
  | 'moving'
  | 'home-services'
  | 'personal'
  | 'print-signage'
  | 'auto'
  | 'beauty'
  | 'family'
  | 'events'
  | 'professional';

export interface Category {
  id: string;
  slug: string;
  name: { en: string; fr: string; nl: string };
  icon: string;
  description: { en: string; fr: string; nl: string };
  group: CategoryGroup;
  color: string;
}

export interface Commune {
  id: string;
  slug: string;
  name: string;
}

export interface Provider {
  id: string;
  slug: string;
  name: string;
  logoUrl: string;
  description: string;
  categories: string[];
  communes: string[];
  languages: string[];
  kboNumber: string;
  phone: string;
  email: string;
  website: string;
  gallery: string[];
  isFeatured: boolean;
  isVerified: boolean;
  createdAt: string;
}

export interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  commune: string;
  category: string;
  description: string;
  photoUrl: string;
  languages: string[];
  providerId: string | null;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}
