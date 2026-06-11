import SafetyKPIs from './SafetyKPIs';
import PermitsPanel from './PermitsPanel';
import EnvironmentalPanel from './EnvironmentalPanel';

export default function EHSHome() {
  return (
    <div className="space-y-6">
      <SafetyKPIs />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PermitsPanel />
        <EnvironmentalPanel />
      </div>
    </div>
  );
}
