import { useNavigate } from 'react-router-dom';
import KPIStat from '../../ui/KPIStat';
import { useAppStore } from '../../../store/appStore';
import { Flame } from 'lucide-react';

export default function SteamCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/thermic-page')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <div className="flex items-center gap-3 mb-4">
        <Flame className="text-orange-400" size={24} />
        <h3 className="text-xl font-semibold text-blue-400">Steam / Thermic Fluid</h3>
      </div>
      <KPIStat label="Boiler Efficiency" value={82.5} unit="%" trend={-2.5} />
      <div className="mt-3 text-xs text-slate-400">📋 Opens detailed modal</div>
    </button>
  );
}
