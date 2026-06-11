import StandardsPanel from './StandardsPanel';
import CCMTable from './CCMTable';
import AuditPacks from './AuditPacks';
import ConfigurationPanel from './ConfigurationPanel';

export default function GovernanceHome() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StandardsPanel />
        <ConfigurationPanel />
      </div>
      <CCMTable />
      <AuditPacks />
    </div>
  );
}
