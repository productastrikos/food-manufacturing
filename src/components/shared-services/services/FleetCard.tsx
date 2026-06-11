import { useNavigate } from 'react-router-dom';
import KPIStat from '../../ui/KPIStat';
import { Truck } from 'lucide-react';

export default function FleetCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/yard-operations')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <div className="flex items-center gap-3 mb-4">
        <Truck className="text-blue-400" size={24} />
        <h3 className="text-xl font-semibold text-blue-400">Yard / Fleet / WMS</h3>
      </div>
      <KPIStat label="Truck TAT" value={42} unit="min" trend={-8} />
      <div className="mt-3 text-xs text-slate-400">→ Opens Yard Operations page</div>
    </button>
  );
}
