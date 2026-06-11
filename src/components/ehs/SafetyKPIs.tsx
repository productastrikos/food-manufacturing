import KPIStat from '../ui/KPIStat';
import { useAppStore } from '../../store/appStore';

export default function SafetyKPIs() {
  const { openModal } = useAppStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <button
        onClick={() => openModal('safety-incident-rate')}
        className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
      >
        <KPIStat label="Incident Rate" value={0.42} unit="/100 FTE" trend={-12} />
      </button>
      <button
        onClick={() => openModal('safety-near-misses')}
        className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
      >
        <KPIStat label="Near Misses" value={8} unit="this month" trend={3} />
      </button>
      <button
        onClick={() => openModal('safety-days-lost')}
        className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
      >
        <KPIStat label="Days Without Incident" value={127} unit="days" trend={0} />
      </button>
    </div>
  );
}
