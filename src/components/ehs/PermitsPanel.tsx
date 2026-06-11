import { useAppStore } from '../../store/appStore';

export default function PermitsPanel() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('permits')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Permits & Licenses</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-green-500/10 rounded border-l-2 border-green-500">
          <span className="font-medium text-white">Fire Safety Certificate</span>
          <span className="text-sm text-green-400">Valid: 245 days</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-yellow-500/10 rounded border-l-2 border-yellow-500">
          <span className="font-medium text-white">Environmental Clearance</span>
          <span className="text-sm text-yellow-400">Expiring: 28 days</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-green-500/10 rounded border-l-2 border-green-500">
          <span className="font-medium text-white">Boiler Operation License</span>
          <span className="text-sm text-green-400">Valid: 189 days</span>
        </div>
      </div>
    </button>
  );
}
