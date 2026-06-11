import { useAppStore } from '../../store/appStore';

export default function FleetHealth() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('fleet-health')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Fleet Health Overview</h3>
      <div className="grid grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-3xl font-bold text-green-400">245</p>
          <p className="text-sm text-slate-300">Operational</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold text-yellow-400">18</p>
          <p className="text-sm text-slate-300">Maintenance</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold text-red-400">3</p>
          <p className="text-sm text-slate-300">Critical</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold text-slate-300">94</p>
          <p className="text-sm text-slate-400">Availability %</p>
        </div>
      </div>
    </button>
  );
}
