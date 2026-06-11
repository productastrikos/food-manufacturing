import { useAppStore } from '../../store/appStore';

export default function StandardsPanel() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('standards')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Standards Compliance</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-medium text-white">ISO 9001:2015</span>
          <span className="text-sm text-green-400">Compliant</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium text-white">HACCP</span>
          <span className="text-sm text-green-400">Compliant</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium text-white">ISO 14001:2015</span>
          <span className="text-sm text-green-400">Compliant</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium text-white">ISO 45001:2018</span>
          <span className="text-sm text-yellow-400">Review Pending</span>
        </div>
      </div>
    </button>
  );
}
