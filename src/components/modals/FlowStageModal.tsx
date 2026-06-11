import { UniversalModal, ModalButton } from '../ui/UniversalModal';
import { Package, Warehouse, Factory, FlaskConical, Box, Truck, Globe } from 'lucide-react';

interface FlowStageModalProps {
  isOpen: boolean;
  onClose: () => void;
  stageId: string;
}

const stageDetails = {
  procurement: {
    icon: Package,
    title: 'Procurement & Import',
    status: 'Normal',
    kpis: [
      { label: 'Active POs', value: 142, unit: '' },
      { label: 'Lead Time', value: 12.3, unit: 'days' },
      { label: 'Fill Rate', value: 96.8, unit: '%' },
    ],
    activities: [
      { time: '2h ago', desc: 'Raw sugar shipment cleared customs' },
      { time: '5h ago', desc: 'Wheat flour batch quality certified' },
      { time: '8h ago', desc: 'Packaging materials received' },
    ],
  },
  warehousing: {
    icon: Warehouse,
    title: 'Raw Material Storage',
    status: 'Warning',
    kpis: [
      { label: 'Occupancy', value: 87.5, unit: '%' },
      { label: 'Avg FIFO Age', value: 4.2, unit: 'days' },
      { label: 'Stock-outs', value: 2, unit: 'SKUs' },
    ],
    activities: [
      { time: '1h ago', desc: 'Low stock alert: Palm oil' },
      { time: '3h ago', desc: 'Inventory cycle count completed' },
      { time: '6h ago', desc: 'RM-4521 moved to production staging' },
    ],
  },
  production: {
    icon: Factory,
    title: 'Manufacturing Lines',
    status: 'Normal',
    kpis: [
      { label: 'OEE', value: 78.5, unit: '%' },
      { label: 'Throughput', value: 2840, unit: 'kg/h' },
      { label: 'Scrap Rate', value: 2.1, unit: '%' },
    ],
    activities: [
      { time: '30m ago', desc: 'Biscuit Line: Batch B-8821 completed' },
      { time: '1h ago', desc: 'Oven Zone-3 temperature adjusted' },
      { time: '2h ago', desc: 'Changeover completed in 42 minutes' },
    ],
  },
  quality: {
    icon: FlaskConical,
    title: 'Quality Control',
    status: 'Normal',
    kpis: [
      { label: 'FPY', value: 94.2, unit: '%' },
      { label: 'Pending Tests', value: 18, unit: '' },
      { label: 'NCRs', value: 3, unit: 'open' },
    ],
    activities: [
      { time: '45m ago', desc: 'Batch B-8821 approved for release' },
      { time: '2h ago', desc: 'Moisture test completed - within spec' },
      { time: '3h ago', desc: 'Sensory panel session started' },
    ],
  },
  packaging: {
    icon: Box,
    title: 'Packaging & FG Storage',
    status: 'Normal',
    kpis: [
      { label: 'Line Efficiency', value: 91.2, unit: '%' },
      { label: 'FG Inventory', value: 2840, unit: 'pallets' },
      { label: 'Labeling Errors', value: 0, unit: '' },
    ],
    activities: [
      { time: '1h ago', desc: 'Pallet P-5512 moved to FG warehouse' },
      { time: '2h ago', desc: 'New film roll loaded on Line 2' },
      { time: '4h ago', desc: 'Carton erector maintenance completed' },
    ],
  },
  dispatch: {
    icon: Truck,
    title: 'Dispatch Operations',
    status: 'Normal',
    kpis: [
      { label: 'Trucks Today', value: 24, unit: '' },
      { label: 'On-time Ship', value: 97.1, unit: '%' },
      { label: 'Loading Time', value: 38, unit: 'min avg' },
    ],
    activities: [
      { time: '20m ago', desc: 'Truck T-441 loaded and departed' },
      { time: '1h ago', desc: 'Shipment SH-9982 staged for loading' },
      { time: '2h ago', desc: 'Temperature sensor calibrated' },
    ],
  },
  distribution: {
    icon: Globe,
    title: 'Distribution & Export',
    status: 'Normal',
    kpis: [
      { label: 'In Transit', value: 48, unit: 'loads' },
      { label: 'Avg Distance', value: 342, unit: 'km' },
      { label: 'Delivery Rate', value: 98.6, unit: '%' },
    ],
    activities: [
      { time: '30m ago', desc: 'Export container sealed and departing' },
      { time: '2h ago', desc: 'T-441 arrived at DC-North' },
      { time: '5h ago', desc: 'GPS alert: Route deviation on T-398' },
    ],
  },
};

export function FlowStageModal({ isOpen, onClose, stageId }: FlowStageModalProps) {
  const stage = stageDetails[stageId as keyof typeof stageDetails];

  if (!stage) return null;

  const Icon = stage.icon;

  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title={stage.title}
      size="lg"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="primary" onClick={() => {
            alert('Drilling down to detailed view...');
          }}>
            View Full Details
          </ModalButton>
        </>
      }
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-lg">
            <Icon className="w-8 h-8 text-blue-400" />
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            stage.status === 'Normal' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            stage.status === 'Warning' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {stage.status}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {stage.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-slate-400 text-sm mb-1">{kpi.label}</div>
              <div className="text-2xl font-bold text-white">
                {kpi.value}{kpi.unit}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {stage.activities.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-slate-700/30 p-3 rounded-lg">
                <div className="text-slate-400 text-sm min-w-[60px]">{activity.time}</div>
                <div className="text-slate-200">{activity.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </UniversalModal>
  );
}
