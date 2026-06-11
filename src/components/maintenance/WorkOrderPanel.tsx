import { useAppStore } from '../../store/appStore';
import { Wrench, AlertTriangle } from 'lucide-react';

export default function WorkOrderPanel() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('work-orders')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-blue-400">Open Work Orders</h2>
        <span className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
          Click for details →
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-red-500/10 rounded-lg border-l-4 border-red-500">
          <div className="flex items-center gap-3">
            <Wrench className="w-5 h-5 text-red-400" />
            <div>
              <p className="font-medium text-white">Oven Zone 3 Fan Degradation</p>
              <p className="text-sm text-slate-300">Biscuit Line - High Priority</p>
            </div>
          </div>
          <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full font-medium">
            Critical
          </span>
        </div>
        <div className="flex justify-between items-center p-4 bg-yellow-500/10 rounded-lg border-l-4 border-yellow-500">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="font-medium text-white">Oil Filtration Scheduled</p>
              <p className="text-sm text-slate-300">Snacks Line - Medium Priority</p>
            </div>
          </div>
          <span className="text-xs bg-yellow-600 text-white px-3 py-1 rounded-full font-medium">
            Medium
          </span>
        </div>
      </div>
    </button>
  );
}
