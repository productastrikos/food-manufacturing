import { X, Thermometer, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { ProcessStep } from '../../mock/manufacturing';

interface ProcessStepModalProps {
  step: ProcessStep;
  onClose: () => void;
}

export default function ProcessStepModal({ step, onClose }: ProcessStepModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'active':
        return 'text-blue-400';
      case 'warning':
        return 'text-yellow-400';
      default:
        return 'text-slate-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 border-green-500/30';
      case 'active':
        return 'bg-blue-500/20 border-blue-500/30';
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/30';
      default:
        return 'bg-slate-700/50 border-slate-600/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-xl shadow-2xl border border-blue-500/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4">
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-sm border-b border-blue-500/30 p-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{step.name}</h2>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBg(step.status)}`}>
              {step.status === 'completed' && <CheckCircle className="w-4 h-4" />}
              {step.status === 'active' && <AlertCircle className="w-4 h-4" />}
              <span className={getStatusColor(step.status)}>
                {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
            <h3 className="text-sm font-semibold text-blue-400 mb-2">Process Description</h3>
            <p className="text-slate-200 leading-relaxed">{step.details.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {step.details.temperature && (
              <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Thermometer className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Temperature</span>
                </div>
                <div className="text-2xl font-bold text-white">{step.details.temperature}</div>
              </div>
            )}

            {step.details.workers && (
              <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Workers</span>
                </div>
                <div className="text-2xl font-bold text-white">{step.details.workers}</div>
              </div>
            )}

            {step.details.duration && (
              <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Duration</span>
                </div>
                <div className="text-2xl font-bold text-white">{step.details.duration}</div>
              </div>
            )}

            {step.details.quality && (
              <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Quality Status</span>
                </div>
                <div className="text-2xl font-bold text-white">{step.details.quality}</div>
              </div>
            )}
          </div>

          {step.details.parameters && step.details.parameters.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-blue-400 mb-3">Process Parameters</h3>
              <div className="grid grid-cols-2 gap-3">
                {step.details.parameters.map((param, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-700/30 rounded-lg p-3 border border-blue-500/10"
                  >
                    <div className="text-xs text-slate-400 mb-1">{param.label}</div>
                    <div className="text-base font-semibold text-white">{param.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step.progress > 0 && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Progress</span>
                <span className="text-white font-semibold">{step.progress}%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                  style={{ width: `${step.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
