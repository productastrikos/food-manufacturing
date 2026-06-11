import { UniversalModal, ModalButton } from '../ui/UniversalModal';
import { Wrench, TrendingDown, AlertCircle, Calendar } from 'lucide-react';

interface MaintenanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const workOrders = [
  {
    id: 'WO-5512',
    equipment: 'Biscuit Line - Oven Zone 3 Fan',
    priority: 'High',
    status: 'Open',
    type: 'Predictive',
    issue: 'Airflow degradation detected by ML model',
    assignedTo: 'Mechanical Team A',
    dueDate: 'Today, 6:00 PM',
    predictedImpact: 'OEE -3.2%, FPY -2.1%',
    confidence: 89,
    trend: 'Degrading',
    currentHealth: 78,
    tasks: [
      'Inspect fan motor bearings',
      'Check airflow sensors and calibration',
      'Clean or replace air filters',
      'Verify fan blade integrity',
    ],
  },
  {
    id: 'WO-5489',
    equipment: 'Snacks Line - Frying Zone 2',
    priority: 'Medium',
    status: 'In Progress',
    type: 'Preventive',
    issue: 'Scheduled oil filtration and replacement',
    assignedTo: 'Process Team B',
    dueDate: 'Tomorrow, 2:00 PM',
    predictedImpact: 'Scheduled downtime: 2h',
    confidence: null,
    trend: null,
    currentHealth: 95,
    tasks: [
      'Drain frying oil',
      'Clean oil reservoir',
      'Replace filtration media',
      'Refill with fresh oil',
    ],
  },
  {
    id: 'WO-5401',
    equipment: 'Packaging Line 2 - Carton Former',
    priority: 'Low',
    status: 'Scheduled',
    type: 'Preventive',
    issue: 'Quarterly lubrication and adjustment',
    assignedTo: 'Maintenance Team C',
    dueDate: 'Next Week',
    predictedImpact: 'No production impact',
    confidence: null,
    trend: null,
    currentHealth: 98,
    tasks: [
      'Lubricate all moving parts',
      'Adjust timing belts',
      'Verify sensor alignment',
      'Update maintenance log',
    ],
  },
];

export function MaintenanceModal({ isOpen, onClose }: MaintenanceModalProps) {
  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title="Work Order Queue"
      size="xl"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="success" onClick={() => {
            alert('Creating new work order...');
          }}>
            Create Work Order
          </ModalButton>
        </>
      }
    >
      <div className="space-y-5">
        {workOrders.map((wo) => (
          <div
            key={wo.id}
            className={`border-l-4 rounded-lg p-5 ${
              wo.priority === 'High'
                ? 'border-red-500 bg-red-500/10'
                : wo.priority === 'Medium'
                ? 'border-yellow-500 bg-yellow-500/10'
                : 'border-blue-500 bg-blue-500/10'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{wo.id}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      wo.status === 'Open'
                        ? 'bg-red-600 text-white'
                        : wo.status === 'In Progress'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    {wo.status}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      wo.priority === 'High'
                        ? 'bg-red-500/30 text-red-300 border border-red-500/50'
                        : wo.priority === 'Medium'
                        ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50'
                        : 'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                    }`}
                  >
                    {wo.priority} Priority
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-700 text-slate-200">
                    {wo.type}
                  </span>
                </div>
                <div className="text-slate-200 font-medium mb-1">{wo.equipment}</div>
                <div className="text-sm text-slate-400">{wo.issue}</div>
              </div>
              <Wrench className="w-8 h-8 text-blue-400" />
            </div>

            <div className="grid grid-cols-4 gap-3 mb-4">
              <div className="bg-slate-700/50 rounded p-3">
                <div className="text-xs text-slate-400 mb-1">Assigned To</div>
                <div className="text-sm text-white font-medium">{wo.assignedTo}</div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="flex items-center gap-1 mb-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span className="text-xs text-slate-400">Due Date</span>
                </div>
                <div className="text-sm text-white font-medium">{wo.dueDate}</div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="text-xs text-slate-400 mb-1">Equipment Health</div>
                <div className="flex items-center gap-2">
                  <div className="text-sm text-white font-medium">{wo.currentHealth}%</div>
                  {wo.trend && (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                </div>
              </div>
              <div className="bg-slate-700/50 rounded p-3">
                <div className="text-xs text-slate-400 mb-1">Impact</div>
                <div className="text-sm text-white font-medium">{wo.predictedImpact}</div>
              </div>
            </div>

            {wo.confidence && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3 mb-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  <div className="flex-1">
                    <span className="text-sm text-yellow-400 font-medium">
                      ML Prediction Confidence: {wo.confidence}%
                    </span>
                    <span className="text-xs text-slate-300 ml-2">
                      Early intervention can prevent unplanned downtime
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h4 className="text-sm font-semibold text-blue-400 mb-2">Tasks</h4>
              <div className="grid grid-cols-2 gap-2">
                {wo.tasks.map((task, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-slate-700/30 rounded p-2">
                    <div className="w-4 h-4 rounded border-2 border-slate-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </UniversalModal>
  );
}
