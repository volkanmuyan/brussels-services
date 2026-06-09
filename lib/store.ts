import { Provider, Lead } from './types';
import { SEED_PROVIDERS } from './data';

interface MockStore {
  providers: Provider[];
  leads: Lead[];
  nextLeadId: number;
  nextProviderId: number;
}

function createStore(): MockStore {
  return {
    providers: JSON.parse(JSON.stringify(SEED_PROVIDERS)),
    leads: [],
    nextLeadId: 1,
    nextProviderId: SEED_PROVIDERS.length + 1,
  };
}

declare global {
  // eslint-disable-next-line no-var
  var __mockStore: MockStore | undefined;
}

function getStore(): MockStore {
  if (!globalThis.__mockStore) {
    globalThis.__mockStore = createStore();
  }
  return globalThis.__mockStore;
}

// ── Providers ─────────────────────────────────────────────────────────────────

export function getProviders(opts?: {
  category?: string;
  commune?: string;
  search?: string;
}): Provider[] {
  let list = getStore().providers;

  if (opts?.category) {
    list = list.filter((p) => p.categories.includes(opts.category!));
  }
  if (opts?.commune) {
    list = list.filter((p) => p.communes.includes(opts.commune!));
  }
  if (opts?.search) {
    const q = opts.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  // Featured always first
  return [
    ...list.filter((p) => p.isFeatured),
    ...list.filter((p) => !p.isFeatured),
  ];
}

export function getProvider(slug: string): Provider | null {
  return getStore().providers.find((p) => p.slug === slug) ?? null;
}

export function getFeaturedProviders(): Provider[] {
  return getStore().providers.filter((p) => p.isFeatured);
}

export function getAllProviders(): Provider[] {
  return getStore().providers;
}

export function createProvider(
  data: Omit<Provider, 'id' | 'createdAt'>
): Provider {
  const store = getStore();
  const provider: Provider = {
    ...data,
    id: String(store.nextProviderId++),
    createdAt: new Date().toISOString(),
  };
  store.providers.push(provider);
  return provider;
}

export function updateProvider(
  id: string,
  data: Partial<Omit<Provider, 'id' | 'createdAt'>>
): Provider | null {
  const store = getStore();
  const idx = store.providers.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  store.providers[idx] = { ...store.providers[idx], ...data };
  return store.providers[idx];
}

export function deleteProvider(id: string): boolean {
  const store = getStore();
  const before = store.providers.length;
  store.providers = store.providers.filter((p) => p.id !== id);
  return store.providers.length < before;
}

// ── Leads ─────────────────────────────────────────────────────────────────────

export function getLeads(): Lead[] {
  return getStore().leads;
}

export function createLead(data: Omit<Lead, 'id' | 'createdAt'>): Lead {
  const store = getStore();
  const lead: Lead = {
    ...data,
    id: String(store.nextLeadId++),
    createdAt: new Date().toISOString(),
  };
  store.leads.push(lead);
  return lead;
}

export function updateLeadStatus(
  id: string,
  status: Lead['status']
): Lead | null {
  const store = getStore();
  const lead = store.leads.find((l) => l.id === id);
  if (!lead) return null;
  lead.status = status;
  return lead;
}
