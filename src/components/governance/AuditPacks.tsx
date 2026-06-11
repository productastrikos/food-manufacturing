import { useAppStore } from '../../store/appStore';

export default function AuditPacks() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('audit-packs')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Audit Packs</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-blue-500/30 rounded-lg bg-slate-700/30">
          <h4 className="font-semibold text-white mb-2">Internal Audit Q1</h4>
          <p className="text-sm text-slate-300 mb-3">Scheduled: March 15-18</p>
          <span className="text-sm text-blue-400 hover:underline">View Pack</span>
        </div>
        <div className="p-4 border border-blue-500/30 rounded-lg bg-slate-700/30">
          <h4 className="font-semibold text-white mb-2">External Audit - ISO</h4>
          <p className="text-sm text-slate-300 mb-3">Scheduled: April 22-24</p>
          <span className="text-sm text-blue-400 hover:underline">View Pack</span>
        </div>
        <div className="p-4 border border-blue-500/30 rounded-lg bg-slate-700/30">
          <h4 className="font-semibold text-white mb-2">Supplier Audit</h4>
          <p className="text-sm text-slate-300 mb-3">Completed: Feb 10</p>
          <span className="text-sm text-blue-400 hover:underline">View Report</span>
        </div>
      </div>
    </button>
  );
}
