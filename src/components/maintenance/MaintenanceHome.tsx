import FleetHealth from './FleetHealth';
import PMQueue from './PMQueue';
import WorkOrderPanel from './WorkOrderPanel';

export default function MaintenanceHome() {
  return (
    <div className="space-y-6">
      <FleetHealth />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PMQueue />
        <WorkOrderPanel />
      </div>
    </div>
  );
}
