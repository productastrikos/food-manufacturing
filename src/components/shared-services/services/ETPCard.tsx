import KPIStat from '../../ui/KPIStat';
import { useAppStore } from '../../../store/appStore';
import { Recycle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ETPCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/etp')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <div className="flex items-center gap-3 mb-4">
        <Recycle className="text-green-400" size={24} />
        <h3 className="text-xl font-semibold text-blue-400">ETP</h3>
      </div>
      <KPIStat label="COD Level" value={245} unit="mg/L" trend={8} />
      <div className="mt-3 text-xs text-slate-400">📋 Opens detailed modal</div>
    </button>
  );
}
