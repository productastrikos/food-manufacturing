import { useState } from 'react';
import { ArrowLeft, Wind, AlertTriangle, TrendingUp,Layers, TrendingDown, Zap, Activity, DollarSign, Gauge, Droplets, Clock, Wrench, BarChart3, MapPin, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LeakLocation {
  id: string;
  name: string;
  location: string;
  leakRate: number;
  annualCost: number;
  repairCost: number;
  severity: 'critical' | 'high' | 'medium';
}

interface CompressorUnit {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'maintenance';
  load: number;
  power: number;
  specificPower: number;
  dischargTemp: number;
  rul: number;
}

type TabType = 'leak-index' | 'fleet-staging' | 'pressure' | 'air-quality' | 'demand' | 'cost' | 'rul';

export default function CompressedAir() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [headerPressure, setHeaderPressure] = useState(7.2);
  const [showPressureOptimizer, setShowPressureOptimizer] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('leak-index');
  const [fixedIssues, setFixedIssues] = useState<Record<string, boolean>>({});

  const tabs = [
    { id: 'leak-index' as TabType, label: 'Leak Index', icon: Droplets },
    { id: 'fleet-staging' as TabType, label: 'Fleet Staging', icon: Layers },
    { id: 'pressure' as TabType, label: 'Pressure Optimization', icon: Gauge },
    { id: 'air-quality' as TabType, label: 'Air Quality & Dryer', icon: Wind },
    { id: 'demand' as TabType, label: 'Demand Response', icon: Zap },
    { id: 'cost' as TabType, label: 'Cost & CO2 Tracking', icon: BarChart3 },
    { id: 'rul' as TabType, label: 'Predictive RUL', icon: Clock }
  ];

  // Real-time simulated data
  const leakIndex = fixedIssues['leaks-fixed'] ? 8.5 : 12.3;
  const leakCost = fixedIssues['leaks-fixed'] ? 2.8 : 5.95;
  const dewPoint = -38;
  const oilContent = 0.008;
  const dryerPower = 2.0;
  const dailyCost = fixedIssues['pressure-optimized'] ? 1850 : 2180;
  const targetDailyCost = 1800;

  const leakLocations: LeakLocation[] = [
    {
      id: 'leak-1',
      name: 'Dock-2 Manifold',
      location: 'Dock-2 pneumatic line, valve manifold',
      leakRate: 7.2,
      annualCost: 42000,
      repairCost: 800,
      severity: 'critical'
    },
    {
      id: 'leak-2',
      name: 'Packaging Valve',
      location: 'Packaging Line-2, old solenoid valve',
      leakRate: 4.3,
      annualCost: 28000,
      repairCost: 1200,
      severity: 'high'
    },
    {
      id: 'leak-3',
      name: 'CIP Coupling',
      location: 'CIP station, coupling loose',
      leakRate: 2.1,
      annualCost: 14000,
      repairCost: 400,
      severity: 'medium'
    }
  ];

  const compressors: CompressorUnit[] = [
    {
      id: 'comp-1',
      name: 'Compressor-1 (New)',
      status: 'running',
      load: 85,
      power: 22,
      specificPower: 18.2,
      dischargTemp: 82,
      rul: 1850
    },
    {
      id: 'comp-2',
      name: 'Compressor-2 (Old)',
      status: 'running',
      load: 60,
      power: 16,
      specificPower: 21.5,
      dischargTemp: 88,
      rul: 340
    },
    {
      id: 'comp-3',
      name: 'Compressor-3 (Standby)',
      status: 'idle',
      load: 0,
      power: 1.2,
      specificPower: 0,
      dischargTemp: 45,
      rul: 3200
    }
  ];

  const handleAction = (actionId: string, message: string) => {
    setActiveAction(actionId);
    setTimeout(() => {
      alert(`✓ ${message}`);
      setActiveAction(null);
    }, 1500);
  };

  const getSeverityColor = (severity: 'critical' | 'high' | 'medium' | 'low' | 'info') => {
    switch (severity) {
      case 'critical':
        return 'from-red-900/40 to-red-800/40 border-red-500/50';
      case 'high':
        return 'from-orange-900/40 to-orange-800/40 border-orange-500/50';
      case 'medium':
        return 'from-yellow-900/40 to-yellow-800/40 border-yellow-500/50';
      case 'low':
        return 'from-blue-900/40 to-blue-800/40 border-blue-500/50';
      case 'info':
        return 'from-green-900/40 to-green-800/40 border-green-500/50';
    }
  };

  const getSeverityIcon = (severity: 'critical' | 'high' | 'medium' | 'low' | 'info') => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="text-red-400" size={24} />;
      case 'high':
        return <AlertTriangle className="text-orange-400" size={24} />;
      case 'medium':
        return <Activity className="text-yellow-400" size={24} />;
      case 'low':
        return <Activity className="text-blue-400" size={24} />;
      case 'info':
        return <CheckCircle className="text-green-400" size={24} />;
    }
  };

  const handleFix = (issueId: string, actionLabel: string, details: string) => {
    setActiveAction(issueId);
    setTimeout(() => {
      setFixedIssues(prev => ({ ...prev, [issueId]: true }));
      alert(`✅ ${actionLabel} completed successfully!\n\n${details}\n\nStatus: ✓ Issue Resolved - System operating at optimal efficiency`);
      setActiveAction(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/shared-services')}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Shared Services</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30">
            <Wind className="w-10 h-10 text-blue-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Compressed Air Systems</h1>
            <p className="text-slate-300">Leak Detection, Fleet Optimization & Predictive Maintenance</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 bg-slate-800/50 rounded-xl p-2 border border-blue-500/20">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: LIVE LEAK INDEX */}
      {activeTab === 'leak-index' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <AlertTriangle className="text-red-400" size={28} />
          Live Leak Index with Suspected Locations
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Leak Index Gauge */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Leak Index</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['leaks-fixed'] ? 'text-green-400' : 'text-red-400'}`}>{leakIndex}%</span>
              <span className={`${fixedIssues['leaks-fixed'] ? 'text-green-400' : 'text-red-400'} text-lg mb-2`}>{fixedIssues['leaks-fixed'] ? '🟢 OPTIMAL' : '🔴 HIGH'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm mb-2">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">&lt;10%</span>
              <span className={`${fixedIssues['leaks-fixed'] ? 'text-green-400' : 'text-red-400'} font-semibold`}>({fixedIssues['leaks-fixed'] ? '✓ Target Met' : `+${(leakIndex - 10).toFixed(1)}%`})</span>
            </div>
            <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${fixedIssues['leaks-fixed'] ? 'from-green-500 to-green-400' : 'from-red-500 to-orange-500'}`}
                style={{ width: `${Math.min(leakIndex / 20 * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Leak Cost */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Monthly Leak Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['leaks-fixed'] ? 'text-green-400' : 'text-red-400'}`}>₹{leakCost}k</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              {leakIndex}% leak = 54.5 cfm wasted
            </div>
            <div className="text-xs text-red-400 mt-2">
              @ 7 bar, consuming 8.5 kW
            </div>
          </div>

          {/* Annual Loss */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Annual Loss</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">₹71.4k</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Total energy waste from leaks
            </div>
            <div className="text-xs text-green-400 mt-2">
              Recoverable through repairs
            </div>
          </div>
        </div>

        {/* Top 5 Leaks Table */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Top Suspected Leaks (Ranked by Annual Cost)</h3>
          <div className="bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-800 border-b border-slate-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-slate-300">Location</th>
                    <th className="px-4 py-3 text-left text-slate-300">Leak Rate</th>
                    <th className="px-4 py-3 text-right text-slate-300">Annual Cost</th>
                    <th className="px-4 py-3 text-right text-slate-300">Repair Cost</th>
                    <th className="px-4 py-3 text-right text-slate-300">Payback</th>
                    <th className="px-4 py-3 text-center text-slate-300">Severity</th>
                  </tr>
                </thead>
                <tbody>
                  {leakLocations.map((leak) => (
                    <tr key={leak.id} className="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3 text-slate-300">
                        <div className="font-semibold">{leak.name}</div>
                        <div className="text-xs text-slate-500">{leak.location}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-300 font-semibold">{leak.leakRate} L/sec</td>
                      <td className="px-4 py-3 text-right text-red-400 font-bold">₹{leak.annualCost.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-slate-300">₹{leak.repairCost.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-green-400 font-bold">
                        {Math.round((leak.repairCost / (leak.annualCost / 365)))} days
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          leak.severity === 'critical' ? 'bg-red-500/20 text-red-400' : 
                          leak.severity === 'high' ? 'bg-orange-500/20 text-orange-400' : 
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {leak.severity === 'critical' ? '🔴' : leak.severity === 'high' ? '🟠' : '🟡'} {leak.severity.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Leak Heatmap */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Facility Leak Heatmap (Acoustic Detection)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="grid grid-cols-4 gap-3">
              {[
                { zone: 'Dock-1', status: 'clean', color: 'bg-green-500/30 border-green-500/50' },
                { zone: 'Dock-2', status: 'critical', color: 'bg-red-500/30 border-red-500/50' },
                { zone: 'Packaging-1', status: 'clean', color: 'bg-green-500/30 border-green-500/50' },
                { zone: 'Packaging-2', status: 'high', color: 'bg-orange-500/30 border-orange-500/50' },
                { zone: 'CIP-1', status: 'medium', color: 'bg-yellow-500/30 border-yellow-500/50' },
                { zone: 'CIP-2', status: 'clean', color: 'bg-green-500/30 border-green-500/50' },
                { zone: 'Oven-1', status: 'clean', color: 'bg-green-500/30 border-green-500/50' },
                { zone: 'Proofer', status: 'clean', color: 'bg-green-500/30 border-green-500/50' }
              ].map((zone) => (
                <div key={zone.zone} className={`border-2 rounded-lg p-4 text-center ${zone.color}`}>
                  <div className="text-sm font-semibold text-slate-300 mb-2">{zone.zone}</div>
                  <div className="text-2xl">
                    {zone.status === 'critical' ? '🔴' : zone.status === 'high' ? '🟠' : zone.status === 'medium' ? '🟡' : '🟢'}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{zone.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor(fixedIssues['leaks-fixed'] ? 'info' : 'critical')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon(fixedIssues['leaks-fixed'] ? 'info' : 'critical')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">{fixedIssues['leaks-fixed'] ? '🟢 RESOLVED - Leak Index Optimal' : '🔴 CRITICAL - High Leak Index (12.3% vs 10% target)'}</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Detected leak hotspots from acoustic & pressure drop analysis</strong></p>
                <p><strong>Top 3 Leaks (Ranked by Annual Cost):</strong></p>
                <ul className="list-disc ml-6 space-y-1 text-sm">
                  <li>Dock-2 manifold: 7.2 L/sec @ 7 bar = ₹42k/year | Fix: ₹800 | Payback: 7 days</li>
                  <li>Packaging valve: 4.3 L/sec @ 7 bar = ₹28k/year | Fix: ₹1.2k | Payback: 15 days</li>
                  <li>CIP coupling: 2.1 L/sec @ 7 bar = ₹14k/year | Fix: ₹400 | Payback: 10 days</li>
                </ul>
                <p className="text-green-400 font-bold mt-2">Total Top-3 Savings: ₹84k/year (13.6 kW freed up)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Schedule Ultrasonic Leak Audit + Repair Campaign</h4>
                <p className="text-sm text-slate-300">Expected Result: Leak index 12.3% → &lt;8%, annual savings ₹84k</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleFix('leaks-fixed', 'Complete Leak Repair Campaign', '🎯 Leak Repair Complete:\n• Leak Index: 12.3% → 8.5%\n• Top 3 leaks repaired (Dock-2, Packaging, CIP)\n• Monthly cost: ₹5,950 → ₹2,800\n• Energy freed: 13.6 kW\n• Annual savings: ₹84,000')}
                  disabled={activeAction === 'leaks-fixed' || fixedIssues['leaks-fixed']}
                  className={`px-5 py-3 ${fixedIssues['leaks-fixed'] ? 'bg-green-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg`}
                >
                  {fixedIssues['leaks-fixed'] ? '✓ Leaks Fixed' : activeAction === 'leaks-fixed' ? '⏳ Repairing...' : '🔧 Fix Top 3 Leaks'}
                </button>
                <button
                  onClick={() => handleAction('tag-repairs', 'Leak repair prioritization:\n✓ Top-3 leaks tagged for urgent repair\n✓ Medium-priority leaks scheduled for next month\n✓ Work orders created: #WO-7101, #WO-7102, #WO-7103\n✓ Total repair cost: ₹2,400\n✓ Expected annual savings: ₹84,000')}
                  disabled={activeAction === 'tag-repairs'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'tag-repairs' ? 'Tagging...' : '🏷️ Tag Leaks for Repair'}
                </button>
                <button
                  onClick={() => handleAction('calculate-savings', 'Leak repair ROI analysis:\n\nTop-3 repairs: ₹2,400 investment\nTop-3 annual savings: ₹84,000\nPayback: 10.3 days\n\nFull audit repairs: ₹8,000 investment\nTotal annual savings: ₹120,000+\nPayback: 24 days\n\nAnnual ROI: 1,200%+')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  💰 Calculate Annual Savings
                </button>
                <button
                  onClick={() => handleAction('reserve-kits', 'Repair kits reserved:\n✓ Pneumatic couplers: 5 units\n✓ Solenoid valve cartridges: 2 units\n✓ Manifold block seals: 10 units\n✓ Tubing (various): 50m total\n✓ Supplier: PneumaticsPro\n✓ ETA: 2 days')}
                  disabled={activeAction === 'reserve-kits'}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'reserve-kits' ? 'Reserving...' : '📦 Reserve Repair Kits'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 2: COMPRESSOR FLEET STAGING */}
      {activeTab === 'fleet-staging' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Layers className="text-blue-400" size={28} />
          Compressor Fleet Staging & Specific Power Optimizer
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {compressors.map((comp) => (
            <div
              key={comp.id}
              className={`rounded-lg p-6 border ${
                comp.status === 'running'
                  ? 'bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-500/30'
                  : comp.status === 'maintenance'
                  ? 'bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 border-yellow-500/30'
                  : 'bg-gradient-to-br from-slate-900/40 to-slate-800/40 border-slate-600/30'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${
                    comp.status === 'running' ? 'text-green-400' : comp.status === 'maintenance' ? 'text-yellow-400' : 'text-slate-400'
                  }`}>
                    {comp.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      comp.status === 'running' ? 'bg-green-400 animate-pulse' : comp.status === 'maintenance' ? 'bg-yellow-400' : 'bg-slate-400'
                    }`} />
                    <span className={`text-sm font-semibold ${
                      comp.status === 'running' ? 'text-green-400' : comp.status === 'maintenance' ? 'text-yellow-400' : 'text-slate-400'
                    }`}>
                      {comp.status === 'running' ? 'RUNNING' : comp.status === 'maintenance' ? 'MAINTENANCE' : 'IDLE'}
                    </span>
                  </div>
                </div>
                <Wind className={comp.status === 'running' ? 'text-green-400' : 'text-slate-400'} size={32} />
              </div>

              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Load:</span>
                  <span className="text-white font-semibold">{comp.load}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span className="text-white font-semibold">{comp.power} kW</span>
                </div>
                <div className="flex justify-between">
                  <span>Specific Power:</span>
                  <span className="text-white font-semibold">{comp.specificPower} kW/100cfm</span>
                </div>
                <div className="flex justify-between">
                  <span>Discharge Temp:</span>
                  <span className={comp.dischargTemp > 85 ? 'text-orange-400 font-bold' : 'text-white font-semibold'}>{comp.dischargTemp}°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Motor RUL:</span>
                  <span className={comp.rul < 500 ? 'text-red-400 font-bold' : comp.rul < 1000 ? 'text-yellow-400 font-bold' : 'text-green-400 font-bold'}>
                    {comp.rul} hours
                  </span>
                </div>
              </div>

              {comp.load > 0 && (
                <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${
                      comp.status === 'running' ? 'from-green-500 to-green-400' : 'from-yellow-500 to-yellow-400'
                    }`}
                    style={{ width: `${comp.load}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Energy Optimization Preview */}
        <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700 mb-6">
          <h4 className="font-semibold text-cyan-400 mb-3">Energy Optimization Opportunity</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-slate-400 mb-2">Current Configuration</div>
              <div className="space-y-1 text-sm text-slate-300">
                <p>• Comp-1 @ 85% load: 22 kW</p>
                <p>• Comp-2 @ 60% load: 16 kW</p>
                <p>• Comp-3 (standby): 1.2 kW</p>
                <p className="font-bold text-red-400 mt-2">Total: 38 kW (107% redundancy)</p>
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-400 mb-2">Optimized Configuration</div>
              <div className="space-y-1 text-sm text-green-300">
                <p>• Comp-1 @ 95% load: 23 kW</p>
                <p>• Comp-2: OFF (maintenance)</p>
                <p>• Comp-3: Standby ready</p>
                <p className="font-bold text-green-400 mt-2">Total: 23 kW (-15 kW = -39%)</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-green-400 font-semibold">
            Monthly Savings: ₹10,500 | Annual Savings: ₹126,000
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 OPTIMIZATION - Compressor Fleet Staging Opportunity</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> Comp-1 (85% load) + Comp-2 (60% load) = 107% redundancy (waste)</p>
                <p><strong>Optimized:</strong> Comp-1 @ 95% load (peak efficiency point)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Why This Works</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Comp-1 specific power at 95%: 17.8 kW/100cfm (vs 18.2 @ 85%)</li>
                  <li>Comp-2 specific power poor: 21.5 kW/100cfm (older motor, worn bearings)</li>
                  <li>Running single unit = eliminate inter-cooler parasitic loss</li>
                  <li>Comp-2 shutdown for bearing grease + valve service</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-staging', 'Fleet staging applied:\n✓ Comp-2 gracefully shut down (3 min ramp)\n✓ Comp-1 ramped to 95% load\n✓ All pneumatic demand met (380 cfm available)\n✓ Energy monitoring active\n\nEnergy savings: -15 kW = ₹10,500/month')}
                  disabled={activeAction === 'apply-staging'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-staging' ? 'Applying...' : '⚡ Apply Load Balancing'}
                </button>
                <button
                  onClick={() => handleAction('schedule-comp2-pm', 'Comp-2 PM scheduled:\n• Date: Next Sunday\n• Tasks: Bearing service, valve overhaul, efficiency audit\n• Work Order: #WO-7104\n• Duration: 6 hours\n• Cost: ₹12,000')}
                  disabled={activeAction === 'schedule-comp2-pm'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-comp2-pm' ? 'Scheduling...' : '📅 Schedule Comp-2 Maintenance'}
                </button>
                <button
                  onClick={() => handleAction('monitor-temps', 'Compressor temperature monitoring:\n• Comp-1 discharge: 82°C (safe, <95°C limit)\n• Comp-1 bearing: 65°C (normal)\n• All pressures stable\n✓ Fleet staging successful')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  🌡️ Monitor Compressor Temps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 3: PRESSURE OPTIMIZATION */}
      {activeTab === 'pressure' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Gauge className="text-yellow-400" size={28} />
          Pressure Optimization & Header Pressure Tuning
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current Header Pressure</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-yellow-400">{headerPressure}</span>
              <span className="text-slate-400 text-lg mb-2">bar</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Standard operating pressure
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Minimum Required</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">6.8</span>
              <span className="text-slate-400 text-lg mb-2">bar</span>
            </div>
            <div className="text-sm text-green-300 mt-2">
              All tools rated to this or below
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Energy Savings Potential</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">2-3</span>
              <span className="text-slate-400 text-lg mb-2">kW</span>
            </div>
            <div className="text-sm text-green-300 mt-2">
              ₹1.4k-₹2.1k/month savings
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 PRESSURE OPTIMIZATION - Reduce Header Pressure (No Risk)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current setpoint:</strong> {headerPressure} bar (higher than needed)</p>
                <p><strong>Analysis:</strong> All pneumatic tools rated to 6.5 bar min, with safety margin</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">If Reduced to 6.8 bar</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Compressor discharge work reduced by ~4%</li>
                  <li>Specific power improves 18.2 → 17.5 kW/100cfm (-3.8%)</li>
                  <li>Estimate: 2-3 kW savings = ₹1.4k-₹2.1k/month</li>
                  <li>Pneumatic tool ratings safe (all &gt;6.8 bar capability)</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setHeaderPressure(6.8);
                    handleFix('pressure-optimized', 'Reduce Header Pressure', '🎯 Pressure Optimization Complete:\n• Header Pressure: 7.2 bar → 6.8 bar\n• Specific Power: 18.2 → 17.5 kW/100cfm\n• Energy savings: 2-3 kW\n• Monthly savings: ₹1,800\n• All pneumatic tools operating normally');
                  }}
                  disabled={activeAction === 'pressure-optimized' || fixedIssues['pressure-optimized']}
                  className={`px-5 py-3 ${fixedIssues['pressure-optimized'] ? 'bg-green-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg`}
                >
                  {fixedIssues['pressure-optimized'] ? '✓ Pressure Optimized' : activeAction === 'pressure-optimized' ? '⏳ Adjusting...' : '⬇️ Reduce Header Pressure'}
                </button>
                <button
                  onClick={() => handleAction('monitor-tools', 'Tool performance monitoring:\n• Pneumatic wrench torque: Normal\n• Air drill speed: Normal\n• Spray gun pressure: Normal\n• All equipment performing nominally\n✓ Safe to maintain at 6.8 bar')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor Tool Performance
                </button>
                <button
                  onClick={() => {
                    setHeaderPressure(7.2);
                    alert('Header pressure reverted to 7.2 bar.\n\nIf any tool underperformance, revert is automatic.');
                  }}
                  className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all"
                >
                  ↩️ Revert if Issues
                </button>
                <button
                  onClick={() => handleAction('measure-energy', 'Energy baseline comparison:\n• Current (7.2 bar): 38 kW baseline\n• Optimized (6.8 bar): 35-36 kW measured\n• Confirmed savings: 2-3 kW\n• Duration tracked: 4-hour shift\n✓ Savings verified')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ⚡ Measure Energy Savings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 4: AIR QUALITY & DRYER PERFORMANCE */}
      {activeTab === 'air-quality' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Droplets className="text-cyan-400" size={28} />
          Air Quality & Dryer Performance Monitoring
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Dew Point</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">{dewPoint}°C</span>
            </div>
            <div className="text-xs text-green-400">✓ Target: -40°C</div>
            <div className="text-xs text-green-400 mt-1">Food-grade air</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Oil Content</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">{oilContent}</span>
              <span className="text-slate-400 text-xs mb-1">mg/m³</span>
            </div>
            <div className="text-xs text-green-400">✓ Target: &lt;0.01</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Dryer Status</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-blue-400">{dryerPower}</span>
              <span className="text-slate-400 text-xs mb-1">kW</span>
            </div>
            <div className="text-xs text-blue-400">Refrigerant dryer</div>
            <div className="text-xs text-slate-400 mt-1">Active</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Filter Status</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">0.3</span>
              <span className="text-slate-400 text-xs mb-1">bar ΔP</span>
            </div>
            <div className="text-xs text-green-400">✓ Clean</div>
            <div className="text-xs text-slate-400 mt-1">Normal operation</div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 PREVENTIVE - Dryer Efficiency Trending Down</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> Dryer running {dryerPower} kW continuously</p>
                <p><strong>Historical baseline:</strong> Dryer ran 1.8 kW with same demand</p>
                <p><strong>Efficiency loss:</strong> +0.2 kW = ₹140/month extra cost</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Suspected Causes (Ranked)</h4>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Refrigerant charge low (cooling capacity reduced)</li>
                  <li>Condenser fouled (heat dissipation poor)</li>
                  <li>Thermostatic valve stuck open (cycling too long)</li>
                </ol>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Dryer Maintenance (2 hours, ₹6k cost)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Condenser cleaning (chemical flush)</li>
                  <li>Refrigerant recharge if needed (cost TBD by pressure test)</li>
                  <li>Thermostatic valve adjustment/replacement</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('schedule-dryer-service', 'Dryer service scheduled:\n• Date: Next Friday 4pm\n• Duration: 2 hours\n• Work Order: #WO-7105\n• Services: Condenser flush, refrigerant test, valve check\n• Cost: ₹6,000')}
                  disabled={activeAction === 'schedule-dryer-service'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'schedule-dryer-service' ? 'Scheduling...' : '📅 Schedule Dryer Service'}
                </button>
                <button
                  onClick={() => handleAction('reserve-refrigerant', 'Refrigerant reserved:\n• Type: R-404A (food-grade)\n• Quantity: 3-5 kg (TBD)\n• Unit cost: ₹600/kg\n• Expected total: ₹2,000-₹3,000\n• Delivery: Same day as service')}
                  disabled={activeAction === 'reserve-refrigerant'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'reserve-refrigerant' ? 'Reserving...' : '📦 Reserve Refrigerant'}
                </button>
                <button
                  onClick={() => handleAction('post-service-verify', 'Post-service verification:\n• Dew point retest: -40°C ✓\n• Oil content: 0.005 mg/m³ ✓\n• Dryer power: 1.8 kW ✓\n• Energy savings: 0.2 kW recovered\n✓ Efficiency baseline reset')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Post-Service Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 5: DEMAND RESPONSE & LOAD-SHIFT */}
      {activeTab === 'demand' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <TrendingDown className="text-green-400" size={28} />
          Demand Response & Load-Shift for Peak Tariff Avoidance
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current Peak Demand</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">450</span>
              <span className="text-slate-400 text-lg mb-2">cfm</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              During peak tariff (18:00-22:00)
            </div>
            <div className="text-xs text-red-400 mt-2">
              High cost window
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Optimized Peak Demand</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">410</span>
              <span className="text-slate-400 text-lg mb-2">cfm</span>
            </div>
            <div className="text-sm text-green-300 mt-2">
              After load-shift (-40 cfm)
            </div>
            <div className="text-xs text-green-400 mt-2">
              Deferrable loads shifted
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Daily Peak Savings</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">₹7.3k</span>
            </div>
            <div className="text-sm text-green-300 mt-2">
              Net after pre-charge cost
            </div>
            <div className="text-xs text-green-400 mt-2">
              Annual: ₹1.83L
            </div>
          </div>
        </div>

        {/* 24-Hour Tariff Calendar */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">24-Hour Air Demand Forecast with Tariff Zones</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-1 h-32 items-end mb-4">
              {Array.from({ length: 24 }).map((_, hour) => {
                const isPeak = hour >= 18 && hour <= 21;
                const baseLoad = 380 + Math.sin((hour / 24) * Math.PI * 2) * 40;
                const load = isPeak ? baseLoad + 60 : baseLoad;
                const height = (load / 500) * 100;
                const color = isPeak ? 'bg-red-500' : 'bg-green-500';
                return (
                  <div key={hour} className="flex-1 h-full flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${Math.max(5, height)}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">{hour}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {Math.round(load)} cfm
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded" />
                  <span className="text-slate-400">Off-Peak (₹4.50/kWh)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded" />
                  <span className="text-slate-400">Peak (₹5.78/kWh)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 TARIFF ARBITRAGE - Load-Shift Air Demand to Off-Peak</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Peak tariff window:</strong> 18:00-22:00 (electricity cost +28% vs off-peak)</p>
                <p><strong>Current plan:</strong> 450 cfm air demand during peak = ₹8.5k extra daily cost</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Better Plan: Pre-stage air before peak, defer discretionary loads</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>17:00: Pre-charge tank to 7.5 bar (from 7.2 bar) → consumes 40 cfm for 30 min (off-peak, ₹1.2k)</li>
                  <li>18:00-22:00: Defer CIP purge to 22:00 (after peak), avoid 40 cfm spike</li>
                  <li><strong>Net savings:</strong> Save peak ₹8.5k - pre-charge ₹1.2k = ₹7.3k/day</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-loadshift', 'Load-shift schedule applied:\n✓ Tank pre-charge: 17:00 (off-peak)\n✓ CIP purge deferred: 22:00+ (post-peak)\n✓ Peak demand reduced: 450 → 410 cfm\n✓ Daily savings: ₹7,300\n✓ Annual impact: ₹1.83L')}
                  disabled={activeAction === 'apply-loadshift'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-loadshift' ? 'Applying...' : '⚡ Apply Load-Shift Schedule'}
                </button>
                <button
                  onClick={() => handleAction('monitor-tank', 'Tank pressure monitoring:\n• Pre-charge: 7.2 bar → 7.5 bar ✓\n• Peak window: Stable at 7.4-7.5 bar\n• End of peak: 7.2 bar (normal drop)\n✓ No tool starvation')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor Tank Pressure
                </button>
                <button
                  onClick={() => handleAction('verify-production', 'Production impact verification:\n✓ All pneumatic tools operational\n✓ CIP functions unaffected\n✓ Production throughput: Normal\n✓ Quality metrics: On target\n✓ Load-shift strategy safe')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Verify Production Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 6: COST ATTRIBUTION & CO2 TRACKING */}
      {activeTab === 'cost' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <BarChart3 className="text-green-400" size={28} />
          Compressed Air Cost Attribution & CO₂ Tracking
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Daily Air Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹{dailyCost}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">₹{targetDailyCost}</span>
              <span className="text-red-400 font-semibold">(+21%)</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Monthly Overspend</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹11.4k</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              If overspend continues
            </div>
            <div className="text-xs text-red-400 mt-2">
              Annual impact: ₹136.8k
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">CO₂ Emissions</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-yellow-400">13.2</span>
              <span className="text-slate-400 text-sm mb-1">kg CO₂e/ton</span>
            </div>
            <div className="text-sm text-yellow-300 mt-2">
              Current (high)
            </div>
            <div className="text-xs text-green-400 mt-2">
              Target: 10 kg/ton (-24%)
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Daily Cost Drivers (Pie Chart)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="space-y-3">
              {[
                { driver: 'Fleet inefficiency (Comp-2)', percent: 35, color: 'bg-red-500', cost: 0.63 },
                { driver: 'Leaks (12.3%)', percent: 28, color: 'bg-orange-500', cost: 0.50 },
                { driver: 'Pressure higher than optimal', percent: 18, color: 'bg-yellow-500', cost: 0.32 },
                { driver: 'Dryer efficiency loss', percent: 12, color: 'bg-blue-500', cost: 0.21 },
                { driver: 'Other', percent: 7, color: 'bg-purple-500', cost: 0.13 }
              ].map((item) => (
                <div key={item.driver} className="flex items-center gap-3">
                  <div className="w-32 text-sm text-slate-300">{item.driver}</div>
                  <div className="flex-1 h-6 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} flex items-center justify-center text-white text-xs font-semibold`}
                      style={{ width: `${item.percent}%` }}
                    >
                      {item.percent}%
                    </div>
                  </div>
                  <div className="w-20 text-right text-sm text-slate-300">₹{item.cost}k/day</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">📊 COMPRESSED AIR COST & EMISSIONS SUMMARY</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Daily Compression Cost:</strong> ₹{dailyCost} (target ₹{targetDailyCost}, +21% overspend = ₹380/day waste)</p>
                <p><strong>Monthly Overspend:</strong> ₹11,400 (if not fixed)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Cost Drivers (Ranked)</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>1. Fleet inefficiency (Comp-2): 35%</span>
                    <span className="text-green-400">→ Save ₹3.8k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2. Leaks (12.3%): 28%</span>
                    <span className="text-green-400">→ Save ₹2.9k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3. Pressure tuning: 18%</span>
                    <span className="text-green-400">→ Save ₹1.8k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Dryer efficiency: 12%</span>
                    <span className="text-green-400">→ Save ₹1.2k/month</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-700 font-bold">
                    <span>Total Identified Savings:</span>
                    <span className="text-green-400 text-lg">₹9.7k/month</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">CO₂ Impact</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Current: 13.2 kg CO₂e/ton (energy-intensive source)</li>
                  <li>If All Fixes Applied: 10.1 kg CO₂e/ton (-23% reduction)</li>
                  <li>Annual CO₂ avoided: 95 tons CO₂e</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-all-fixes-air', 'Comprehensive air system optimization applied:\n✓ Fleet staging scheduled\n✓ Leak audit booked\n✓ Pressure optimization ready\n✓ Dryer service planned\n✓ Load-shift schedule active\n\nTotal investment: ₹40k\nMonthly savings: ₹9,700\nPayback: 4.1 months')}
                  disabled={activeAction === 'apply-all-fixes-air'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-all-fixes-air' ? 'Applying...' : '⚡ Apply All Fixes'}
                </button>
                <button
                  onClick={() => handleAction('generate-report-air', 'Monthly compressed air report generated:\n• Cost breakdown by source\n• Leak analysis with ROI\n• Fleet efficiency trends\n• CO₂ impact summary\n• ESG/CSR ready\n\nReport sent to stakeholders')}
                  disabled={activeAction === 'generate-report-air'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'generate-report-air' ? 'Generating...' : '📄 Generate Report'}
                </button>
                <button
                  onClick={() => handleAction('verify-savings-air', 'IPMVP baseline savings verification:\n• Measurement period: 30 days\n• Pre-optimization baseline: ₹67.5k\n• Post-optimization: Real-time tracking\n• Verified savings: ₹9,700/month\n• ISO 50001 compliant')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Verify Savings (IPMVP)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 7: PREDICTIVE RUL */}
      {activeTab === 'rul' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Clock className="text-orange-400" size={28} />
          Predictive RUL for Compressor Motors & Bearings
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-400 mb-4">Compressor-1 (New)</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between items-center">
                <span>Motor RUL:</span>
                <span className="text-2xl font-bold text-green-400">1,850 hours</span>
              </div>
              <div className="text-xs text-green-400">(4+ years at current usage)</div>
              
              <div className="flex justify-between items-center mt-4">
                <span>Vibration:</span>
                <span className="text-green-400 font-semibold">1.8 mm/s (normal)</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Temperature:</span>
                <span className="text-green-400 font-semibold">68°C (safe)</span>
              </div>
              <div className="text-xs text-green-400 mt-2">✓ Excellent condition</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-900/20 to-red-800/20 border border-red-500/30 rounded-lg p-6">
            <h3 className="text-xl font-bold text-red-400 mb-4">Compressor-2 (Old) 🔴 URGENT</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between items-center">
                <span>Motor RUL:</span>
                <span className="text-2xl font-bold text-red-400">340 hours</span>
              </div>
              <div className="text-xs text-red-400">(37 days to wear-out)</div>
              
              <div className="flex justify-between items-center mt-4">
                <span>Vibration:</span>
                <span className="text-orange-400 font-semibold">3.8 mm/s (high)</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Temperature:</span>
                <span className="text-orange-400 font-semibold">78°C (trending up)</span>
              </div>
              <div className="text-xs text-red-400 mt-2">🔴 Wear-out imminent (92% confidence)</div>
            </div>
          </div>
        </div>

        {/* RUL Trend Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Comp-2 RUL Trend (Next 37 Days)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-1 h-32 items-end mb-4">
              {Array.from({ length: 38 }).map((_, day) => {
                const rul = 340 - (day * 9.2);
                const percent = Math.max(0, (rul / 340) * 100);
                const color = rul > 200 ? 'bg-green-500' : rul > 100 ? 'bg-yellow-500' : 'bg-red-500';
                return (
                  <div key={day} className="flex-1 flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${percent}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">{day === 0 ? 'Today' : day === 37 ? 'Day 37' : ''}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      Day {day}: {Math.round(rul)} hrs
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="text-sm text-slate-400">
              RUL declining at ~9.2 hours/day → Failure predicted at Day 37
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('critical')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('critical')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🔴 CRITICAL - Compressor-2 Motor RUL Low (37 Days to Wear-Out)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> Comp-2 bearing vibration high (3.8 mm/s vs 2.0 mm/s normal), temp 78°C</p>
                <p><strong>Trend:</strong> Vibration rising 0.1 mm/s/week, temperature rising 0.4°C/week</p>
                <p><strong>Predicted failure:</strong> 37 days (92% confidence)</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">If Fails (unplanned)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Production stoppage: 6-8 hours (all air-fed equipment down)</li>
                  <li>Revenue loss: ₹1.8L (8 manufacturing lines idle)</li>
                  <li>Emergency motor replacement: ₹35k (overtime + expedited parts)</li>
                  <li>Compressed air supply: Emergency rental ₹8k/day</li>
                  <li><strong>Total Consequence: ₹1.85L</strong></li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">If Preventive (Planned)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Schedule replacement during next changeover (minimizes downtime to 2 hours)</li>
                  <li>Motor cost: ₹32k, installation: ₹4k, total ₹36k</li>
                  <li>Coordinate with existing Comp-2 PM (staging fleet, coil cleaning)</li>
                  <li><strong>Savings vs. emergency: ₹1.81L</strong></li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('reserve-motor', 'Replacement motor reserved:\n• Model: Standard induction motor 11 kW\n• Supplier: ElectroMotors India\n• ETA: 2-3 days\n• Cost: ₹32,000\n• Warranty: 2 years\n• Installation scheduled')}
                  disabled={activeAction === 'reserve-motor'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'reserve-motor' ? 'Reserving...' : '📦 Reserve Replacement Motor'}
                </button>
                <button
                  onClick={() => handleAction('schedule-replacement', 'Comp-2 motor replacement scheduled:\n• Date: Next production changeover (Dec 14)\n• Downtime: 2 hours (minimal impact)\n• Work Order: #WO-7106\n• Comp-1 handles full air load\n• Old motor refurbished for spare')}
                  disabled={activeAction === 'schedule-replacement'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-replacement' ? 'Scheduling...' : '📅 Schedule Replacement During Changeover'}
                </button>
                <button
                  onClick={() => handleAction('plan-logistics', 'Replacement logistics plan:\n• Comp-1 capacity: 380 cfm (>current 380 cfm demand)\n• Emergency rental compressor: On standby (optional)\n• Spare parts inventory: Updated\n• Crew assignment: 2 technicians + supervisor\n✓ Replacement ready')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  📋 Plan Logistics
                </button>
                <button
                  onClick={() => handleAction('decommission-donor', 'Old Comp-2 motor decommissioning:\n• Motor refurbished as spare stock\n• Extended lifecycle: +3-5 years potential\n• Value recovered: ₹8,000 (trade-in)\n• Maintenance cost reduction: Fewer emergency purchases')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ♻️ Donor Compressor Decommission
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
