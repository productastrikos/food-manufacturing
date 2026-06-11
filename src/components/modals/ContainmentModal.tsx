import { UniversalModal, ModalButton } from '../ui/UniversalModal';
import { AlertTriangle, CheckCircle, Clock, User } from 'lucide-react';

interface ContainmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const containmentActions = [
  {
    id: 'CA-001',
    batch: '#45287',
    status: 'Active',
    severity: 'High',
    issue: 'Viscosity out of specification',
    deviation: '+8.2% from target',
    initiatedBy: 'QC Lab Supervisor',
    initiatedAt: '2 hours ago',
    affectedQty: '2,400 kg',
    rootCause: 'Under investigation',
    actions: [
      { step: 'Batch placed on hold', status: 'Complete', time: '2h ago' },
      { step: 'Lab analysis in progress', status: 'In Progress', time: '1h ago' },
      { step: 'Root cause investigation', status: 'Pending', time: '-' },
      { step: 'Disposition decision', status: 'Pending', time: '-' },
    ],
  },
  {
    id: 'CA-002',
    batch: '#45201',
    status: 'Pending',
    severity: 'Medium',
    issue: 'Weight variation detected',
    deviation: 'Individual pieces: 18.2-19.8g (spec: 19.0±0.5g)',
    initiatedBy: 'Line QC Inspector',
    initiatedAt: '1 day ago',
    affectedQty: '1,200 kg',
    rootCause: 'Dough cutter blade wear suspected',
    actions: [
      { step: 'Batch quarantined', status: 'Complete', time: '1d ago' },
      { step: 'Sample weight verification', status: 'Complete', time: '18h ago' },
      { step: 'Process equipment inspection', status: 'In Progress', time: '12h ago' },
      { step: 'Rework/Release decision', status: 'Pending', time: '-' },
    ],
  },
];

export function ContainmentModal({ isOpen, onClose }: ContainmentModalProps) {
  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title="Active Containment Actions"
      size="xl"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="primary" onClick={() => {
            alert('Opening full containment management system...');
          }}>
            View All Actions
          </ModalButton>
        </>
      }
    >
      <div className="space-y-6">
        {containmentActions.map((action) => (
          <div
            key={action.id}
            className={`border-l-4 rounded-lg p-5 ${
              action.severity === 'High'
                ? 'border-red-500 bg-red-500/10'
                : 'border-yellow-500 bg-yellow-500/10'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-white">
                    {action.id} - Batch {action.batch}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      action.status === 'Active'
                        ? 'bg-red-600 text-white'
                        : 'bg-yellow-600 text-white'
                    }`}
                  >
                    {action.status}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      action.severity === 'High'
                        ? 'bg-red-500/30 text-red-300 border border-red-500/50'
                        : 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50'
                    }`}
                  >
                    {action.severity} Severity
                  </span>
                </div>
                <p className="text-slate-200 font-medium">{action.issue}</p>
                <p className="text-sm text-slate-400 mt-1">{action.deviation}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-slate-700/50 rounded p-3">
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="text-xs text-slate-400">Initiated By</span>
                </div>
                <div className="text-sm text-white font-medium">{action.initiatedBy}</div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-xs text-slate-400">Time</span>
                </div>
                <div className="text-sm text-white font-medium">{action.initiatedAt}</div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="text-xs text-slate-400 mb-1">Affected Quantity</div>
                <div className="text-sm text-white font-medium">{action.affectedQty}</div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="text-xs text-slate-400 mb-1">Root Cause</div>
                <div className="text-sm text-white font-medium">{action.rootCause}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-blue-400 mb-2">Action Steps</h4>
              {action.actions.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-slate-700/30 rounded p-3"
                >
                  <div className="flex items-center gap-3">
                    {step.status === 'Complete' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : step.status === 'In Progress' ? (
                      <Clock className="w-5 h-5 text-yellow-400 animate-pulse" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-500" />
                    )}
                    <span className="text-slate-200">{step.step}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-400">{step.time}</span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        step.status === 'Complete'
                          ? 'bg-green-600 text-white'
                          : step.status === 'In Progress'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-slate-600 text-slate-300'
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </UniversalModal>
  );
}
