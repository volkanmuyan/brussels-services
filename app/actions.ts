'use server';

import { revalidatePath } from 'next/cache';
import { createLead, createProvider, updateProvider, deleteProvider, updateLeadStatus } from '@/lib/store';
import { Provider } from '@/lib/types';

// ── Quote / Lead ──────────────────────────────────────────────────────────────

export async function submitQuoteAction(formData: FormData) {
  const languages = formData.getAll('languages') as string[];

  const lead = createLead({
    customerName: (formData.get('customerName') as string) || '',
    email: (formData.get('email') as string) || '',
    phone: (formData.get('phone') as string) || '',
    commune: (formData.get('commune') as string) || '',
    category: (formData.get('category') as string) || '',
    description: (formData.get('description') as string) || '',
    photoUrl: '',
    languages,
    providerId: (formData.get('providerId') as string) || null,
    status: 'new',
  });

  revalidatePath('/admin');
  return { success: true, leadId: lead.id };
}

// ── Provider signup ────────────────────────────────────────────────────────────

export async function submitJoinAction(formData: FormData) {
  const categories = formData.getAll('categories') as string[];
  const communes = formData.getAll('communes') as string[];
  const languages = formData.getAll('languages') as string[];

  const name = (formData.get('name') as string) || '';
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    + '-' + Date.now();

  createProvider({
    slug,
    name,
    logoUrl: '',
    description: (formData.get('description') as string) || '',
    categories,
    communes,
    languages,
    kboNumber: (formData.get('kboNumber') as string) || '',
    phone: (formData.get('phone') as string) || '',
    email: (formData.get('email') as string) || '',
    website: (formData.get('website') as string) || '',
    gallery: [],
    isFeatured: false,
    isVerified: false,
  });

  revalidatePath('/admin');
  revalidatePath('/');
  return { success: true };
}

// ── Admin actions ─────────────────────────────────────────────────────────────

export async function toggleFeaturedAction(id: string, current: boolean) {
  updateProvider(id, { isFeatured: !current });
  revalidatePath('/admin');
  revalidatePath('/');
}

export async function toggleVerifiedAction(id: string, current: boolean) {
  updateProvider(id, { isVerified: !current });
  revalidatePath('/admin');
}

export async function deleteProviderAction(id: string) {
  deleteProvider(id);
  revalidatePath('/admin');
  revalidatePath('/');
}

export async function updateLeadStatusAction(id: string, status: 'new' | 'contacted' | 'closed') {
  updateLeadStatus(id, status);
  revalidatePath('/admin');
}

export async function saveProviderAction(formData: FormData) {
  const id = formData.get('id') as string | null;
  const categories = formData.getAll('categories') as string[];
  const communes = formData.getAll('communes') as string[];
  const languages = formData.getAll('languages') as string[];

  const name = (formData.get('name') as string) || '';

  const data: Partial<Omit<Provider, 'id' | 'createdAt'>> = {
    name,
    description: (formData.get('description') as string) || '',
    categories,
    communes,
    languages,
    kboNumber: (formData.get('kboNumber') as string) || '',
    phone: (formData.get('phone') as string) || '',
    email: (formData.get('email') as string) || '',
    website: (formData.get('website') as string) || '',
    isFeatured: formData.get('isFeatured') === 'true',
    isVerified: formData.get('isVerified') === 'true',
  };

  if (id) {
    updateProvider(id, data);
  } else {
    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
      '-' +
      Date.now();
    createProvider({ slug, logoUrl: '', gallery: [], ...data } as Omit<Provider, 'id' | 'createdAt'>);
  }

  revalidatePath('/admin');
  revalidatePath('/');
}
