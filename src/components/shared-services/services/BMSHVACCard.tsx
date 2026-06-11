import { useNavigate } from 'react-router-dom';
import KPIStat from '../../ui/KPIStat';
import { Thermometer } from 'lucide-react';

export default function BMSHVACCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/energy-utilities')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <div className="flex items-center gap-3 mb-4">
        <Thermometer className="text-orange-400" size={24} />
        <h3 className="text-xl font-semibold text-blue-400">BMS/HVAC</h3>
      </div>
      <KPIStat label="IAQ Compliance" value={99.2} unit="%" trend={0.5} />
      <div className="mt-3 text-xs text-slate-400">→ Opens Energy & Utilities page</div>
    </button>
  );
}
