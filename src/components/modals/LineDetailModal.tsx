import { UniversalModal, ModalButton } from '../ui/UniversalModal';
import { useAppStore } from '../../store/appStore';
import { Activity, AlertTriangle, TrendingUp, Zap } from 'lucide-react';

interface LineDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  lineId: string;
}

const lineDetails = {
  biscuit: {
    name: 'Biscuit Production Line',
    status: 'Running',
    currentBatch: 'B-8821',
    stages: [
      { name: 'Mixing', status: 'Complete', duration: '12 min', temp: null },
      { name: 'Sheeting', status: 'Complete', duration: '8 min', temp: null },
      { name: 'Cutting', status: 'Complete', duration: '6 min', temp: null },
      { name: 'Oven Z1', status: 'Active', duration: '4 min', temp: 165 },
      { name: 'Oven Z2', status: 'Active', duration: '4 min', temp: 178 },
      { name: 'Oven Z3', status: 'Warning', duration: '4 min', temp: 182 },
      { name: 'Oven Z4', status: 'Active', duration: '4 min', temp: 155 },
      { name: 'Cooling', status: 'Queued', duration: '10 min', temp: 45 },
      { name: 'Stacking', status: 'Queued', duration: '3 min', temp: null },
      { name: 'Packaging', status: 'Queued', duration: '5 min', temp: null },
    ],
    kpis: {
      oee: 78.5,
      fpy: 94.2,
      throughput: 2840,
      downtime: 12,
      goldenWindow: 87.3,
    },
  },
  snacks: {
    name: 'Snacks Production Line',
    status: 'Running',
    currentBatch: 'S-5512',
    stages: [
      { name: 'Mixing', status: 'Complete', duration: '10 min', temp: null },
      { name: 'Extrusion', status: 'Active', duration: '15 min', temp: 145 },
      { name: 'Frying Z1', status: 'Active', duration: '3 min', temp: 180 },
      { name: 'Frying Z2', status: 'Active', duration: '3 min', temp: 185 },
      { name: 'Seasoning', status: 'Queued', duration: '2 min', temp: null },
      { name: 'Cooling', status: 'Queued', duration: '8 min', temp: 40 },
      { name: 'Packaging', status: 'Queued', duration: '6 min', temp: null },
    ],
    kpis: {
      oee: 82.1,
      fpy: 96.5,
      throughput: 1920,
      downtime: 8,
      goldenWindow: 91.2,
    },
  },
  confectionery: {
    name: 'Confectionery Line',
    status: 'Changeover',
    currentBatch: 'C-3301',
    stages: [
      { name: 'Cooking', status: 'Idle', duration: '20 min', temp: null },
      { name: 'Cooling', status: 'Idle', duration: '15 min', temp: null },
      { name: 'Forming', status: 'Idle', duration: '5 min', temp: null },
      { name: 'Wrapping', status: 'Idle', duration: '8 min', temp: null },
      { name: 'Cartoning', status: 'Idle', duration: '4 min', temp: null },
    ],
    kpis: {
      oee: 0,
      fpy: 98.1,
      throughput: 0,
      downtime: 42,
      goldenWindow: 0,
    },
  },
};

export function LineDetailModal({ isOpen, onClose, lineId }: LineDetailModalProps) {
  const { telemetry, advisories } = useAppStore();
  const line = lineDetails[lineId as keyof typeof lineDetails];

  if (!line) return null;

  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title={line.name}
      size="xl"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="success" onClick={() => {
            alert('Initiating optimization sequence...');
          }}>
            <Zap className="w-4 h-4 inline mr-2" />
            Optimize
          </ModalButton>
        </>
      }
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
            line.status === 'Running' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            line.status === 'Changeover' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            <Activity className="w-4 h-4 inline mr-2" />
            {line.status}
          </span>
          <span className="text-slate-300">
            Current Batch: <span className="font-mono font-semibold text-blue-400">{line.currentBatch}</span>
          </span>
        </div>

        <div className="grid grid-cols-5 gap-3">
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="text-slate-400 text-xs mb-1">OEE</div>
            <div className="text-xl font-bold text-white">{line.kpis.oee}%</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="text-slate-400 text-xs mb-1">FPY</div>
            <div className="text-xl font-bold text-white">{line.kpis.fpy}%</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="text-slate-400 text-xs mb-1">Throughput</div>
            <div className="text-xl font-bold text-white">{line.kpis.throughput}</div>
            <div className="text-xs text-slate-400">kg/h</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="text-slate-400 text-xs mb-1">Downtime</div>
            <div className="text-xl font-bold text-white">{line.kpis.downtime}</div>
            <div className="text-xs text-slate-400">min</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="text-slate-400 text-xs mb-1">Golden Window</div>
            <div className="text-xl font-bold text-blue-400">{line.kpis.goldenWindow}%</div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Process Stages
          </h3>
          <div className="space-y-2">
            {line.stages.map((stage, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  stage.status === 'Active' ? 'bg-blue-500/20 border border-blue-500/30' :
                  stage.status === 'Warning' ? 'bg-yellow-500/20 border border-yellow-500/30' :
                  stage.status === 'Complete' ? 'bg-green-500/10 border border-green-500/20' :
                  'bg-slate-700/30 border border-slate-600/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    stage.status === 'Active' ? 'bg-blue-400 animate-pulse' :
                    stage.status === 'Warning' ? 'bg-yellow-400 animate-pulse' :
                    stage.status === 'Complete' ? 'bg-green-400' :
                    'bg-slate-500'
                  }`} />
                  <span className="font-medium text-slate-200">{stage.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  {stage.temp && (
                    <span className="text-sm text-slate-400">
                      {stage.temp}°C
                    </span>
                  )}
                  <span className="text-sm text-slate-400">{stage.duration}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    stage.status === 'Active' ? 'bg-blue-600 text-white' :
                    stage.status === 'Warning' ? 'bg-yellow-600 text-white' :
                    stage.status === 'Complete' ? 'bg-green-600 text-white' :
                    'bg-slate-600 text-slate-300'
                  }`}>
                    {stage.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {advisories.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Active Advisories
            </h3>
            <div className="space-y-2">
              {advisories.map((advisory) => (
                <div
                  key={advisory.id}
                  className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-yellow-400">{advisory.message}</div>
                      <div className="text-sm text-slate-400 mt-1">
                        Source: {advisory.source} • Confidence: {advisory.confidence}%
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-yellow-600 text-white rounded">
                      {advisory.priority}
                    </span>
                  </div>
                  {advisory.contributors && (
                    <div className="mt-3 space-y-1">
                      {advisory.contributors.map((cont, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-32 text-slate-400">{cont.tag}</div>
                          <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-500 rounded-full"
                              style={{ width: `${cont.contribution}%` }}
                            />
                          </div>
                          <div className="w-12 text-right text-slate-300">{cont.contribution}%</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </UniversalModal>
  );
}
