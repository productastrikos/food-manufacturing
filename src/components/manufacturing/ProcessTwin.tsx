import { useState } from 'react';
import { useAppStore } from '../../store/appStore';
import { Activity, AlertTriangle, TrendingUp, Zap, Clock, User, CheckCircle2 } from 'lucide-react';

const lineProcesses = {
  biscuit: {
    name: 'Biscuit Production Line',
    stages: [
      { id: 'sieving', name: 'Sieving', duration: '5 min', status: 'complete', temp: null, health: 100 },
      { id: 'mixing', name: 'Mixing/Rest', duration: '12 min', status: 'complete', temp: 28, health: 98 },
      { id: 'forming', name: 'Forming', duration: '8 min', status: 'complete', temp: null, health: 95 },
      { id: 'baking-z1', name: 'Baking Zone 1', duration: '4 min', status: 'active', temp: 165, health: 92 },
      { id: 'baking-z2', name: 'Baking Zone 2', duration: '4 min', status: 'active', temp: 178, health: 90 },
      { id: 'baking-z3', name: 'Baking Zone 3', duration: '4 min', status: 'warning', temp: 182, health: 78 },
      { id: 'baking-z4', name: 'Baking Zone 4', duration: '4 min', status: 'active', temp: 155, health: 94 },
      { id: 'cooling', name: 'Cooling', duration: '10 min', status: 'queued', temp: 45, health: 100 },
      { id: 'stacking', name: 'Stacking', duration: '3 min', status: 'queued', temp: null, health: 100 },
      { id: 'packaging', name: 'Packaging', duration: '5 min', status: 'queued', temp: null, health: 100 },
    ],
    batchInfo: {
      id: 'B-8821',
      recipe: 'Classic Butter Biscuit v2.4',
      bom: 'BOM-BCT-001-Rev08',
      crew: 'Team A - Shift 1',
      planned: '2,840 kg',
      current: '2,073 kg',
      progress: 73,
      startTime: '08:42 AM',
      estComplete: '11:28 AM'
    },
    goldenTargets: {
      oee: 85,
      fpy: 96,
      cycleTime: 45,
      moisture: '2.5±0.3%',
      color: 'ΔE < 2.0'
    }
  },
  snacks: {
    name: 'Snacks Production Line',
    stages: [
      { id: 'mixing', name: 'Mixing', duration: '10 min', status: 'complete', temp: 25, health: 100 },
      { id: 'extrusion', name: 'Extrusion', duration: '15 min', status: 'active', temp: 145, health: 88 },
      { id: 'frying-z1', name: 'Frying Zone 1', duration: '3 min', status: 'active', temp: 180, health: 92 },
      { id: 'frying-z2', name: 'Frying Zone 2', duration: '3 min', status: 'active', temp: 185, health: 91 },
      { id: 'seasoning', name: 'Seasoning', duration: '2 min', status: 'queued', temp: null, health: 100 },
      { id: 'cooling', name: 'Cooling', duration: '8 min', status: 'queued', temp: 40, health: 100 },
      { id: 'packaging', name: 'Packaging', duration: '6 min', status: 'queued', temp: null, health: 100 },
    ],
    batchInfo: {
      id: 'S-5512',
      recipe: 'Spicy Corn Chips v1.8',
      bom: 'BOM-SNK-002-Rev05',
      crew: 'Team B - Shift 1',
      planned: '1,920 kg',
      current: '1,450 kg',
      progress: 75,
      startTime: '09:15 AM',
      estComplete: '12:45 PM'
    },
    goldenTargets: {
      oee: 88,
      fpy: 97,
      cycleTime: 32,
      oilContent: '28±2%',
      crispness: '>12N'
    }
  },
  confectionery: {
    name: 'Confectionery Line',
    stages: [
      { id: 'cooking', name: 'Cooking', duration: '20 min', status: 'idle', temp: null, health: 100 },
      { id: 'cooling', name: 'Cooling', duration: '15 min', status: 'idle', temp: null, health: 100 },
      { id: 'forming', name: 'Forming', duration: '5 min', status: 'idle', temp: null, health: 100 },
      { id: 'wrapping', name: 'Wrapping', duration: '8 min', status: 'idle', temp: null, health: 100 },
      { id: 'cartoning', name: 'Cartoning', duration: '4 min', status: 'idle', temp: null, health: 100 },
    ],
    batchInfo: {
      id: 'C-3301',
      recipe: 'Caramel Chews v3.1',
      bom: 'BOM-CNF-001-Rev12',
      crew: 'Team C - Shift 1',
      planned: '0 kg',
      current: '0 kg',
      progress: 0,
      startTime: 'Changeover in progress',
      estComplete: '42 min remaining'
    },
    goldenTargets: {
      oee: 82,
      fpy: 98,
      cycleTime: 52,
      hardness: '85±5 Shore A',
      wrapIntegrity: '>99.5%'
    }
  }
};

interface ProcessTwinProps {
  lineId: string;
}

export default function ProcessTwin({ lineId }: ProcessTwinProps) {
  const { telemetry, advisories, openModal } = useAppStore();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const lineData = lineProcesses[lineId as keyof typeof lineProcesses];

  if (!lineData) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-12 text-center border border-blue-500/20">
        <p className="text-slate-400">Line configuration not found</p>
      </div>
    );
  }

  const getStageColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'border-blue-500 bg-blue-500/20';
      case 'warning':
        return 'border-yellow-500 bg-yellow-500/20';
      case 'complete':
        return 'border-green-500 bg-green-500/10';
      case 'queued':
        return 'border-slate-600 bg-slate-700/30';
      case 'idle':
        return 'border-slate-700 bg-slate-800/30';
      default:
        return 'border-slate-600 bg-slate-700/30';
    }
  };

  const getStageIndicator = (status: string) => {
    switch (status) {
      case 'active':
        return <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-400 animate-pulse" />;
      case 'complete':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      default:
        return <div className="w-3 h-3 bg-slate-500 rounded-full" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-blue-400 mb-2">{lineData.name}</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                <span className="text-slate-300">Batch: <span className="font-mono font-semibold text-white">{lineData.batchInfo.id}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-blue-400" />
                <span className="text-slate-300">{lineData.batchInfo.crew}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-slate-300">{lineData.batchInfo.startTime} → {lineData.batchInfo.estComplete}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => openModal(`line-detail-${lineId}`)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-md"
          >
            Full Details
          </button>
        </div>

        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="text-xs text-slate-400 mb-1">Recipe/BOM</div>
            <div className="text-sm text-white font-semibold">{lineData.batchInfo.recipe}</div>
            <div className="text-xs text-slate-400 mt-1">{lineData.batchInfo.bom}</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="text-xs text-slate-400 mb-1">Planned Qty</div>
            <div className="text-2xl text-white font-bold">{lineData.batchInfo.planned}</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="text-xs text-slate-400 mb-1">Current Output</div>
            <div className="text-2xl text-blue-400 font-bold">{lineData.batchInfo.current}</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="text-xs text-slate-400 mb-1">Progress</div>
            <div className="text-2xl text-white font-bold">{lineData.batchInfo.progress}%</div>
            <div className="w-full h-2 bg-slate-600 rounded-full mt-2">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${lineData.batchInfo.progress}%` }}
              />
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4 border border-blue-500/20">
            <div className="text-xs text-slate-400 mb-1">OEE vs Golden</div>
            <div className="text-2xl text-white font-bold">{telemetry.oee}%</div>
            <div className="text-xs text-slate-400 mt-1">Target: {lineData.goldenTargets.oee}%</div>
          </div>
        </div>

        <div className="bg-slate-700/30 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Live Process Stage Flow
          </h3>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {lineData.stages.map((stage, idx) => (
              <div key={stage.id} className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedStage(stage.id)}
                  className={`flex-shrink-0 min-w-[160px] p-4 rounded-lg border-2 transition-all hover:scale-105 ${getStageColor(stage.status)} ${
                    selectedStage === stage.id ? 'ring-2 ring-blue-400' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-white">{stage.name}</span>
                    {getStageIndicator(stage.status)}
                  </div>
                  <div className="text-xs text-slate-300 mb-1">{stage.duration}</div>
                  {stage.temp && (
                    <div className={`text-sm font-semibold ${stage.status === 'warning' ? 'text-yellow-400' : 'text-blue-400'}`}>
                      {stage.temp}°C
                    </div>
                  )}
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex-1 h-1.5 bg-slate-600 rounded-full">
                      <div
                        className={`h-full rounded-full ${stage.health >= 90 ? 'bg-green-500' : stage.health >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${stage.health}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{stage.health}%</span>
                  </div>
                </button>
                {idx < lineData.stages.length - 1 && (
                  <div className="text-blue-500 text-xl flex-shrink-0">→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {advisories.length > 0 && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Zap className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-yellow-400 mb-2">AI-Powered Recommendations</h4>
                {advisories.map((advisory) => (
                  <div key={advisory.id} className="mb-3 last:mb-0">
                    <div className="text-white font-medium">{advisory.message}</div>
                    <div className="text-sm text-slate-300 mt-1">
                      Source: {advisory.source} • Confidence: {advisory.confidence}%
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      Predicted Impact: FPY {advisory.kpiDelta?.fpy}% • SEC +{advisory.kpiDelta?.sec}
                    </div>
                    {advisory.contributors && (
                      <div className="mt-2 space-y-1">
                        {advisory.contributors.map((cont, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 w-32">{cont.tag}</span>
                            <div className="flex-1 h-2 bg-slate-700 rounded-full">
                              <div
                                className="h-full bg-yellow-500 rounded-full"
                                style={{ width: `${cont.contribution}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-300 w-12 text-right">{cont.contribution}%</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-blue-400 mb-3">Golden Fingerprint Targets</h4>
            <div className="space-y-2 text-sm">
              {Object.entries(lineData.goldenTargets).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                  <span className="text-white font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-blue-400 mb-3">Entry Criteria Status</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-slate-200">Utilities Ready</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-slate-200">Safety Checklist Passed</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-slate-200">Tooling Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-slate-200">Ingredients Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
