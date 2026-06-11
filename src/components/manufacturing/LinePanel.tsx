import { useAppStore } from '../../store/appStore';
import ReusableCard from '../ui/ReusableCard';
import KPIStat from '../ui/KPIStat';
import { AlertTriangle, TrendingUp, Gauge, Clock } from 'lucide-react';

export default function LinePanel() {
  const { selectedLine, openModal, telemetry, advisories } = useAppStore();

  if (!selectedLine) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-md p-12 text-center border border-blue-500/20">
        <p className="text-slate-400">Select a manufacturing line to view data</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => openModal(`line-detail-${selectedLine}`)}
        className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-blue-400 capitalize">
            {selectedLine} Line - Current Status
          </h2>
          <span className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
            Click for details →
          </span>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-5 h-5 text-blue-400" />
              <span className="text-slate-400 text-sm">OEE</span>
            </div>
            <div className="text-3xl font-bold text-white">{telemetry.oee}%</div>
            <div className="text-xs text-green-400 mt-1">+2.3%</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span className="text-slate-400 text-sm">FPY</span>
            </div>
            <div className="text-3xl font-bold text-white">{telemetry.fpy}%</div>
            <div className="text-xs text-green-400 mt-1">+1.1%</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-slate-400 text-sm">SEC</span>
            </div>
            <div className="text-3xl font-bold text-white">{telemetry.sec}</div>
            <div className="text-xs text-yellow-400 mt-1">+0.4</div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span className="text-slate-400 text-sm">Golden Window</span>
            </div>
            <div className="text-3xl font-bold text-blue-400">{telemetry.goldenWindow}%</div>
            <div className="text-xs text-green-400 mt-1">Target: 90%</div>
          </div>
        </div>

        {advisories.length > 0 && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-yellow-400 mb-1">
                  {advisories[0].message}
                </div>
                <div className="text-sm text-slate-300">
                  {advisories[0].source} • Confidence: {advisories[0].confidence}%
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  Impact: FPY {advisories[0].kpiDelta?.fpy}% • SEC +{advisories[0].kpiDelta?.sec}
                </div>
              </div>
            </div>
          </div>
        )}
      </button>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-xl p-5 border border-blue-500/20">
          <h3 className="text-lg font-semibold text-blue-400 mb-4">Oven Zone Telemetry</h3>
          <div className="space-y-3">
            {telemetry.zones.map((zone) => (
              <div key={zone.id} className="flex items-center justify-between bg-slate-700/50 rounded p-3">
                <span className="text-slate-200 font-medium">{zone.id}</span>
                <div className="flex gap-6 text-sm">
                  <div>
                    <span className="text-slate-400">Temp: </span>
                    <span className={`font-semibold ${zone.id === 'Z3' ? 'text-yellow-400' : 'text-white'}`}>
                      {zone.temp}°C
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Airflow: </span>
                    <span className={`font-semibold ${zone.id === 'Z3' ? 'text-yellow-400' : 'text-white'}`}>
                      {zone.airflow}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-xl p-5 border border-blue-500/20">
          <h3 className="text-lg font-semibold text-blue-400 mb-4">Live Batch Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Batch B-8821</span>
                <span className="text-white font-semibold">73%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full w-[73%]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-slate-700/50 rounded p-2">
                <div className="text-slate-400">Start Time</div>
                <div className="text-white font-semibold">08:42 AM</div>
              </div>
              <div className="bg-slate-700/50 rounded p-2">
                <div className="text-slate-400">Est. Complete</div>
                <div className="text-white font-semibold">11:28 AM</div>
              </div>
              <div className="bg-slate-700/50 rounded p-2">
                <div className="text-slate-400">Target Weight</div>
                <div className="text-white font-semibold">2,840 kg</div>
              </div>
              <div className="bg-slate-700/50 rounded p-2">
                <div className="text-slate-400">Current Weight</div>
                <div className="text-white font-semibold">2,073 kg</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
