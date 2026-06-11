import { useAppStore } from '../../store/appStore';

export default function TraceHistory() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('trace-history')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Batch Traceability</h3>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter batch number..."
          className="w-full px-4 py-2 border border-blue-500/30 bg-slate-700/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      <div className="space-y-3">
        <div className="p-3 bg-slate-700/50 rounded">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-white">Batch #45287</span>
            <span className="text-xs bg-slate-600 text-slate-300 px-2 py-1 rounded">
              In Progress
            </span>
          </div>
          <p className="text-sm text-slate-300">Product: Premium Biscuits</p>
          <p className="text-xs text-slate-400">Started: Today 08:30</p>
        </div>
        <div className="p-3 bg-slate-700/50 rounded">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-white">Batch #45286</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded border border-green-500/30">
              Completed
            </span>
          </div>
          <p className="text-sm text-slate-300">Product: Premium Biscuits</p>
          <p className="text-xs text-slate-400">Completed: Yesterday 16:45</p>
        </div>
      </div>
    </button>
  );
}
