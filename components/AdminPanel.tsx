'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  BadgeCheck,
  Trash2,
  Plus,
  X,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import { Provider, Lead, Category, Commune } from '@/lib/types';
import {
  toggleFeaturedAction,
  toggleVerifiedAction,
  deleteProviderAction,
  updateLeadStatusAction,
  saveProviderAction,
} from '@/app/actions';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'ar', label: 'Arabic' },
  { code: 'tr', label: 'Turkish' },
  { code: 'es', label: 'Spanish' },
];

interface AdminPanelProps {
  providers: Provider[];
  leads: Lead[];
  categories: Category[];
  communes: Commune[];
}

function ProviderForm({
  provider,
  categories,
  communes,
  onClose,
}: {
  provider?: Provider;
  categories: Category[];
  communes: Commune[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedCats, setSelectedCats] = useState<string[]>(provider?.categories ?? []);
  const [selectedCommunes, setSelectedCommunes] = useState<string[]>(provider?.communes ?? []);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(provider?.languages ?? ['en']);

  function toggleItem(code: string, selected: string[], set: (v: string[]) => void) {
    set(selected.includes(code) ? selected.filter((x) => x !== code) : [...selected, code]);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    selectedCats.forEach((c) => formData.append('categories', c));
    selectedCommunes.forEach((c) => formData.append('communes', c));
    selectedLangs.forEach((l) => formData.append('languages', l));

    startTransition(async () => {
      await saveProviderAction(formData);
      router.refresh();
      onClose();
    });
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 flex items-start justify-center p-4 pt-10">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="font-bold text-slate-900 text-lg">
            {provider ? 'Edit Provider' : 'Add Provider'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {provider && <input type="hidden" name="id" value={provider.id} />}

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
              <input
                type="text"
                name="name"
                defaultValue={provider?.name}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <input type="tel" name="phone" defaultValue={provider?.phone}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input type="email" name="email" defaultValue={provider?.email}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Website</label>
              <input type="url" name="website" defaultValue={provider?.website} placeholder="https://"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">KBO Number</label>
              <input type="text" name="kboNumber" defaultValue={provider?.kboNumber} placeholder="BE0123456789"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
              <textarea name="description" defaultValue={provider?.description} required rows={3}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="hidden" name="isFeatured" value="false" />
              <input type="checkbox" name="isFeatured" value="true"
                defaultChecked={provider?.isFeatured}
                onChange={(e) => {
                  const hidden = e.currentTarget.form?.querySelector('input[name="isFeatured"][type="hidden"]') as HTMLInputElement;
                  if (hidden) hidden.disabled = e.currentTarget.checked;
                }}
                className="rounded" />
              <span className="text-sm text-slate-700">Featured</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="hidden" name="isVerified" value="false" />
              <input type="checkbox" name="isVerified" value="true"
                defaultChecked={provider?.isVerified}
                className="rounded" />
              <span className="text-sm text-slate-700">Verified</span>
            </label>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Services *</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto border rounded-lg p-2 bg-slate-50">
              {categories.map((cat) => (
                <label key={cat.slug} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={selectedCats.includes(cat.slug)}
                    onChange={() => toggleItem(cat.slug, selectedCats, setSelectedCats)}
                    className="rounded border-slate-300 text-blue-600" />
                  <span className="text-xs text-slate-700">{cat.name.en}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Communes */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Communes *</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 border rounded-lg p-2 bg-slate-50">
              {communes.map((c) => (
                <label key={c.slug} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={selectedCommunes.includes(c.name)}
                    onChange={() => toggleItem(c.name, selectedCommunes, setSelectedCommunes)}
                    className="rounded border-slate-300 text-blue-600" />
                  <span className="text-xs text-slate-700">{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Languages</label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map(({ code, label }) => (
                <button key={code} type="button"
                  onClick={() => toggleItem(code, selectedLangs, setSelectedLangs)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
                    selectedLangs.includes(code)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={isPending}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60">
              {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminPanel({ providers, leads, categories, communes }: AdminPanelProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [tab, setTab] = useState<'providers' | 'leads'>('providers');
  const [editingProvider, setEditingProvider] = useState<Provider | undefined>();
  const [showForm, setShowForm] = useState(false);

  function action(fn: () => Promise<void>) {
    startTransition(async () => {
      await fn();
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {(['providers', 'leads'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors capitalize ${
              tab === t
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t === 'providers' ? `Providers (${providers.length})` : `Leads (${leads.length})`}
          </button>
        ))}
      </div>

      {/* Providers tab */}
      {tab === 'providers' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-slate-500">{providers.length} providers in system</p>
            <button
              onClick={() => { setEditingProvider(undefined); setShowForm(true); }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Add Provider
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-slate-600">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden md:table-cell">Categories</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden lg:table-cell">Communes</th>
                  <th className="text-center px-3 py-3 font-semibold text-slate-600">Featured</th>
                  <th className="text-center px-3 py-3 font-semibold text-slate-600">Verified</th>
                  <th className="text-right px-4 py-3 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {providers.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/provider/${p.slug}`} className="font-medium text-slate-900 hover:text-blue-600">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-slate-500 text-xs">
                      {p.categories.slice(0, 2).join(', ')}{p.categories.length > 2 && ` +${p.categories.length - 2}`}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-slate-500 text-xs">
                      {p.communes.slice(0, 2).join(', ')}{p.communes.length > 2 && ` +${p.communes.length - 2}`}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <button
                        onClick={() => action(() => toggleFeaturedAction(p.id, p.isFeatured))}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto transition-colors ${
                          p.isFeatured ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 hover:bg-amber-50 hover:text-amber-500'
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`w-4 h-4 ${p.isFeatured ? 'fill-amber-500' : ''}`} />
                      </button>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <button
                        onClick={() => action(() => toggleVerifiedAction(p.id, p.isVerified))}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto transition-colors ${
                          p.isVerified ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'
                        }`}
                        title="Toggle Verified"
                      >
                        <BadgeCheck className="w-4 h-4" />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => { setEditingProvider(p); setShowForm(true); }}
                          className="px-2.5 py-1 text-xs bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${p.name}?`)) {
                              action(() => deleteProviderAction(p.id));
                            }
                          }}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {providers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-400">No providers yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Leads tab */}
      {tab === 'leads' && (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-slate-600">Customer</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden md:table-cell">Commune</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden lg:table-cell">Description</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600">Date</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{lead.customerName}</div>
                    <div className="text-xs text-slate-400">{lead.email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 hidden sm:table-cell">{lead.category}</td>
                  <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{lead.commune}</td>
                  <td className="px-4 py-3 text-slate-500 hidden lg:table-cell text-xs max-w-xs truncate">
                    {lead.description}
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          action(() =>
                            updateLeadStatusAction(lead.id, e.target.value as Lead['status'])
                          )
                        }
                        className={`appearance-none pl-2 pr-6 py-1 text-xs rounded-full font-medium border-0 outline-none cursor-pointer ${
                          lead.status === 'new'
                            ? 'bg-blue-100 text-blue-700'
                            : lead.status === 'contacted'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-60" />
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">No leads yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Provider form modal */}
      {showForm && (
        <ProviderForm
          provider={editingProvider}
          categories={categories}
          communes={communes}
          onClose={() => setShowForm(false)}
        />
      )}

      {isPending && (
        <div className="fixed bottom-4 right-4 bg-slate-800 text-white text-sm px-3 py-2 rounded-lg flex items-center gap-2 shadow-lg">
          <Loader2 className="w-4 h-4 animate-spin" />
          Saving…
        </div>
      )}
    </div>
  );
}
