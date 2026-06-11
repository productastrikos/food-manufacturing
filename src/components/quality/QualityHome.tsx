import ContainmentActions from './ContainmentActions';
import TraceHistory from './TraceHistory';

export default function QualityHome() {
  return (
    <div className="space-y-6">
      <ContainmentActions />
      <TraceHistory />
    </div>
  );
}
