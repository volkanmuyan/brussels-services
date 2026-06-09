import { getAllProviders, getLeads } from '@/lib/store';
import { CATEGORIES, COMMUNES } from '@/lib/data';
import AdminPanel from '@/components/AdminPanel';
import { Settings } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const providers = getAllProviders();
  const leads = getLeads();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
          <p className="text-slate-500 text-sm">Manage providers and leads</p>
        </div>
      </div>

      <AdminPanel
        providers={providers}
        leads={leads}
        categories={CATEGORIES}
        communes={COMMUNES}
      />
    </div>
  );
}
