import KPIStat from '../ui/KPIStat';
import { useAppStore } from '../../store/appStore';

export default function EnvironmentalPanel() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('environmental')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Environmental Metrics</h3>
      <div className="space-y-4">
        <KPIStat label="Water Usage" value={1842} unit="m³" trend={-5.2} />
        <KPIStat label="Carbon Emissions" value={245} unit="tCO₂" trend={-8.1} />
        <KPIStat label="Waste Recycled" value={87} unit="%" trend={3.4} />
      </div>
    </button>
  );
}
