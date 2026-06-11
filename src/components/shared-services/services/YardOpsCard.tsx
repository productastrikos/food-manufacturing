import { useNavigate } from 'react-router-dom';
import { Truck, Camera, UserCheck } from 'lucide-react';

export default function YardOpsCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/yard-operations')}
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left w-full hover:scale-[1.02]"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Truck className="text-blue-400" size={20} />
          <Camera className="text-cyan-400" size={20} />
          <UserCheck className="text-green-400" size={20} />
        </div>
        <h3 className="text-xl font-semibold text-blue-400">Yard Operations</h3>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-400">Truck TAT:</span>
          <span className="text-green-400 font-semibold">42 min</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">CCTV Uptime:</span>
          <span className="text-yellow-400 font-semibold">98.7%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Access Compliance:</span>
          <span className="text-green-400 font-semibold">99.1%</span>
        </div>
      </div>
      <div className="mt-3 text-xs text-slate-400">Merged: Fleet/WMS + CCTV/IT + Access Control</div>
    </button>
  );
}
