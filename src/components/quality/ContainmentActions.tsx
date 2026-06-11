import { useAppStore } from '../../store/appStore';
import { AlertTriangle, Clock } from 'lucide-react';

export default function ContainmentActions() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('containment-actions')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-blue-400">Containment Actions</h2>
        <span className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
          Click for details →
        </span>
      </div>

      <div className="space-y-4">
        <div className="p-4 border-l-4 border-red-500 bg-red-500/10 rounded-lg">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h4 className="font-semibold text-white">Batch #45287 - Hold</h4>
            </div>
            <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full font-medium">
              Active
            </span>
          </div>
          <p className="text-sm text-slate-200 mb-2">
            Quality deviation detected - Out of spec viscosity
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-4 h-4" />
            Initiated: 2 hours ago
          </div>
        </div>

        <div className="p-4 border-l-4 border-yellow-500 bg-yellow-500/10 rounded-lg">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <h4 className="font-semibold text-white">Batch #45201 - Review</h4>
            </div>
            <span className="text-xs bg-yellow-600 text-white px-3 py-1 rounded-full font-medium">
              Pending
            </span>
          </div>
          <p className="text-sm text-slate-200 mb-2">
            Weight variation detected - Under investigation
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-4 h-4" />
            Initiated: 1 day ago
          </div>
        </div>
      </div>
    </button>
  );
}
