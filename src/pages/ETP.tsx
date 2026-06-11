import { useState } from 'react';
import { ArrowLeft, Droplets, AlertTriangle, Activity, TrendingUp, TrendingDown, Zap, BarChart3, CheckCircle, Beaker, Gauge, Clock, FileText, Eye, Settings, Bell, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Parameter {
  name: string;
  current: number;
  limit: number;
  unit: string;
  status: 'safe' | 'caution' | 'breach';
  trend: 'up' | 'down' | 'stable';
}

interface Probe {
  id: string;
  name: string;
  status: 'healthy' | 'drift' | 'offline';
  lastCalibration: number;
  drift: number;
  accuracy: string;
}

type TabType = 'trending' | 'probe-health' | 'dosing' | 'overflow' | 'ratio' | 'sludge' | 'compliance';

export default function ETP() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [dosingRate, setDosingRate] = useState(45);
  const [showDosingOptimizer, setShowDosingOptimizer] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('trending');
  const [fixedIssues, setFixedIssues] = useState<Record<string, boolean>>({});

  const tabs = [
    { id: 'trending' as TabType, label: 'COD/BOD/pH Trending', icon: Activity },
    { id: 'probe-health' as TabType, label: 'Probe Health', icon: Eye },
    { id: 'dosing' as TabType, label: 'Dosing Optimizer', icon: Beaker },
    { id: 'overflow' as TabType, label: 'Overflow Tank', icon: Layers },
    { id: 'ratio' as TabType, label: 'COD/BOD Ratio', icon: BarChart3 },
    { id: 'sludge' as TabType, label: 'Sludge & Dewatering', icon: Gauge },
    { id: 'compliance' as TabType, label: 'Compliance Dashboard', icon: FileText }
  ];

  // Real-time data - values change when issues are fixed
  const cod = fixedIssues['cod-optimized'] ? 180 : 245;
  const codLimit = 250;
  const bod = 112;
  const bodLimit = 150;
  const ph = 7.2;
  const tss = 89;
  const complianceRisk = 85;
  const sludgeMoisture = 78;

  const parameters: Parameter[] = [
    { name: 'COD', current: 245, limit: 250, unit: 'mg/L', status: 'caution', trend: 'up' },
    { name: 'BOD', current: 112, limit: 150, unit: 'mg/L', status: 'safe', trend: 'stable' },
    { name: 'pH', current: 7.2, limit: 7.5, unit: '', status: 'safe', trend: 'stable' },
    { name: 'TSS', current: 89, limit: 100, unit: 'mg/L', status: 'safe', trend: 'up' }
  ];

  const probes: Probe[] = [
    { id: 'ph-probe', name: 'pH Probe', status: 'healthy', lastCalibration: 12, drift: 0.12, accuracy: '±0.05' },
    { id: 'cod-probe', name: 'COD Probe', status: 'drift', lastCalibration: 18, drift: 0.25, accuracy: '±15 mg/L' },
    { id: 'bod-probe', name: 'BOD Probe', status: 'healthy', lastCalibration: 2, drift: 0.08, accuracy: '±3 mg/L' },
    { id: 'tss-probe', name: 'TSS Probe', status: 'healthy', lastCalibration: 5, drift: 0.15, accuracy: '±5 mg/L' }
  ];

  const handleAction = (actionId: string, message: string) => {
    setActiveAction(actionId);
    setTimeout(() => {
      alert(`✓ ${message}`);
      setActiveAction(null);
    }, 1500);
  };

  const handleFix = (issueId: string, actionLabel: string, details: string) => {
    setActiveAction(issueId);
    setTimeout(() => {
      setFixedIssues(prev => ({ ...prev, [issueId]: true }));
      alert(`✅ ${actionLabel} completed successfully!\n\n${details}\n\nStatus: ✓ Issue Resolved - Compliance restored`);
      setActiveAction(null);
    }, 2000);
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

  const calculatePredictedCOD = (dosing: number) => {
    const baselineCOD = 245;
    const reductionFactor = (dosing - 45) / 45;
    return Math.round(baselineCOD * (1 - reductionFactor * 0.11));
  };

  const calculateDosingCost = (dosing: number) => {
    const baseCost = 180;
    return Math.round(baseCost * (dosing / 45));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 p-6">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/shared-services')}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Shared Services</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Droplets className="w-10 h-10 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Effluent Treatment Plant</h1>
            <p className="text-slate-300">AI-Driven Compliance Guardian, Dosing Optimizer & Predictive Analytics</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 bg-slate-800/50 rounded-xl p-2 border border-cyan-500/20">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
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

      {/* Section 1: LIVE COD/BOD/pH TRENDING */}
      {activeTab === 'trending' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Activity className="text-cyan-400" size={28} />
          Live Parameter Trending with Compliance Guardrails
        </h2>

        {/* Hexagonal Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* COD - Large Hexagonal Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-3xl p-8 border-2 border-orange-500/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-sm text-slate-400 mb-2">Chemical Oxygen Demand</div>
                  <div className="flex items-end gap-3">
                    <span className="text-6xl font-bold text-orange-400">{cod}</span>
                    <span className="text-2xl text-slate-400 mb-2">mg/L</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="px-4 py-2 bg-orange-500/20 border border-orange-500/40 rounded-xl">
                    <div className="text-xs text-slate-400">Limit</div>
                    <div className="text-2xl font-bold text-orange-300">{codLimit}</div>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-300">Compliance Status</span>
                  <span className={`font-bold ${fixedIssues['cod-optimized'] ? 'text-green-400' : 'text-orange-400'}`}>
                    {fixedIssues['cod-optimized'] ? '🟢 72% OF LIMIT (SAFE)' : '🟡 95% OF LIMIT'}
                  </span>
                </div>
                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${fixedIssues['cod-optimized'] ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-orange-500 to-red-500'}`} style={{ width: `${(cod / codLimit) * 100}%` }}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                  <div className="text-slate-400 mb-1">7-Day Trend</div>
                  <div className="text-white font-semibold">220 → 245 mg/L</div>
                  <div className="text-orange-400 text-xs mt-1">↗ +3.6 mg/L/day</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                  <div className="text-slate-400 mb-1">Breach Forecast</div>
                  <div className="text-red-400 font-bold">1.4 days</div>
                  <div className="text-red-400 text-xs mt-1">Tomorrow 14:30</div>
                </div>
              </div>
            </div>
          </div>

          {/* pH - Circular Card */}
          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-full aspect-square flex flex-col items-center justify-center p-6 border-2 border-green-500/40 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-green-500/5 rounded-full blur-2xl"></div>
            <div className="relative z-10 text-center">
              <div className="text-xs text-slate-400 mb-2">pH Level</div>
              <div className="text-5xl font-bold text-green-400 mb-2">{ph}</div>
              <div className="text-xs text-slate-400 mb-4">Target: 6.5-7.5</div>
              <div className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-full">
                <div className="text-sm font-bold text-green-400">🟢 STABLE</div>
              </div>
            </div>
          </div>

          {/* BOD - Angular Card */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border-2 border-blue-500/40 shadow-xl transform hover:scale-105 transition-transform">
            <div className="text-sm text-slate-400 mb-2">Biological Oxygen Demand</div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-bold text-blue-400">{bod}</span>
              <span className="text-lg text-slate-400 mb-1">mg/L</span>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Limit: {bodLimit} mg/L</span>
                <span className="text-green-400 font-bold">75%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: `${(bod / bodLimit) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-xs text-green-400 font-semibold">🟢 SAFE MARGIN</div>
          </div>

          {/* TSS - Diamond Shape */}
          <div className="lg:col-span-2 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-xl p-6 border-2 border-purple-500/40 shadow-xl transform rotate-0 hover:rotate-1 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-400 mb-2">Total Suspended Solids</div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-bold text-purple-400">{tss}</span>
                  <span className="text-lg text-slate-400 mb-1">mg/L</span>
                </div>
                <div className="text-xs text-purple-400">Limit: 100 mg/L (89% utilized)</div>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-4 border-purple-500/40 flex items-center justify-center">
                  <div className="text-3xl font-bold text-purple-400">89%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Risk Gauge - Wide Card */}
          <div className="lg:col-span-2 bg-gradient-to-r from-yellow-900/30 via-orange-900/30 to-red-900/30 rounded-2xl p-6 border-2 border-yellow-500/40 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Compliance Risk Gauge</div>
                <div className="text-5xl font-bold text-yellow-400">{complianceRisk}%</div>
              </div>
              <Gauge className="text-yellow-400" size={64} />
            </div>
            <div className="mb-3">
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${complianceRisk}%` }}></div>
              </div>
            </div>
            <div className="text-lg font-bold text-yellow-400">🟡 CAUTION - One surge away from breach</div>
          </div>
        </div>

        {/* 7-Day COD Trend Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">7-Day COD Trend with Compliance Bands</h3>
          <div className="bg-slate-900/50 rounded-2xl p-6 border border-cyan-500/20 shadow-xl">
            <div className="relative h-64">
              {/* Compliance Bands */}
              <div className="absolute inset-0 flex flex-col justify-between">
                <div className="flex-1 bg-red-500/10 border-t border-red-500/30 flex items-start justify-end pr-4 pt-2">
                  <span className="text-xs text-red-400">BREACH (&gt;250)</span>
                </div>
                <div className="flex-1 bg-yellow-500/10 border-t border-yellow-500/30 flex items-start justify-end pr-4 pt-2">
                  <span className="text-xs text-yellow-400">CAUTION (230-250)</span>
                </div>
                <div className="flex-1 bg-green-500/10 border-t border-green-500/30 flex items-start justify-end pr-4 pt-2">
                  <span className="text-xs text-green-400">SAFE (&lt;230)</span>
                </div>
              </div>

              {/* Trend Line */}
              <div className="absolute inset-0 flex gap-2 items-end px-4 pb-4">
                {[220, 225, 228, 232, 236, 240, 245].map((value, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center group relative">
                    <div
                      className="w-full bg-gradient-to-t from-orange-500 to-orange-400 rounded-t transition-all group-hover:opacity-80"
                      style={{ height: `${(value / 280) * 100}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">Day {idx + 1}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-3 py-2 rounded shadow-lg z-20">
                      <div className="font-bold">{value} mg/L</div>
                      <div className="text-slate-400">Day {idx + 1}</div>
                    </div>
                  </div>
                ))}
                {/* Projection */}
                {[250, 255].map((value, idx) => (
                  <div key={idx + 7} className="flex-1 flex flex-col items-center group relative">
                    <div
                      className="w-full bg-gradient-to-t from-red-500/50 to-red-400/50 rounded-t transition-all border-2 border-dashed border-red-400"
                      style={{ height: `${(value / 280) * 100}%` }}
                    />
                    <div className="text-xs text-red-400 mt-2">+{idx + 1}d</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-red-950 text-white text-xs px-3 py-2 rounded shadow-lg z-20">
                      <div className="font-bold">{value} mg/L</div>
                      <div className="text-red-400">Projected (No Action)</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="text-slate-400">Actual Trend</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500/50 border-2 border-dashed border-red-400 rounded"></div>
                  <span className="text-slate-400">Projected (No Action)</span>
                </div>
              </div>
              <div className="text-orange-400 font-semibold">Slope: +3.6 mg/L/day ↗</div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('high')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('high')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                {fixedIssues['cod-optimized'] 
                  ? '🟢 RESOLVED - COD Reduced Below Compliance Limit'
                  : '🟡 HIGH - COD Rising, Discharge Limit Breached in ~36 Hours'}
              </h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current COD:</strong> {cod} mg/L (limit {codLimit} mg/L) {fixedIssues['cod-optimized'] && <span className="text-green-400 font-bold">✓ SAFE</span>}</p>
                <p><strong>Trend:</strong> {fixedIssues['cod-optimized'] ? '-8 mg/L/day (decreasing, treatment optimized)' : '+3.6 mg/L/day (rising due to higher organic load from dairy line CIP wash)'}</p>
                {!fixedIssues['cod-optimized'] && <p><strong>Predicted breach time:</strong> Day 1.4 (tomorrow 14:30)</p>}
                {fixedIssues['cod-optimized'] && <p className="text-green-400 font-bold"><strong>Status:</strong> Compliance maintained, no breach risk</p>}
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Root Cause Analysis</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Dairy line CIP cycle added 40% more organic load last night (seasonal product transition)</li>
                  <li>Primary clarifier not catching all BOD (secondary treatment lag)</li>
                  <li>Aeration tank residence time borderline (marginally overloaded)</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                  <h5 className="text-sm font-semibold text-blue-400 mb-2">Option A (Quick - 30 min)</h5>
                  <p className="text-xs text-slate-300 mb-3">Increase aeration blower speed 5%, activate backup aeration tank</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">COD Reduction:</span>
                      <span className="text-green-400 font-bold">245 → 215 mg/L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Cost Impact:</span>
                      <span className="text-orange-400 font-bold">+₹400/day</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                  <h5 className="text-sm font-semibold text-purple-400 mb-2">Option B (Medium - 2 hours)</h5>
                  <p className="text-xs text-slate-300 mb-3">Increase chemical dosing +12% (aluminum sulfate coagulant)</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">COD Reduction:</span>
                      <span className="text-green-400 font-bold">245 → 220 mg/L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Cost:</span>
                      <span className="text-orange-400 font-bold">₹3,200</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <h5 className="text-sm font-semibold text-green-400 mb-2">Option C (Best - 6 hours)</h5>
                  <p className="text-xs text-slate-300 mb-3">Split treatment (batch vs continuous), defer 20% to holding tank</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">COD Reduction:</span>
                      <span className="text-green-400 font-bold">245 → 235 mg/L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Cost:</span>
                      <span className="text-green-400 font-bold">₹800</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => !fixedIssues['cod-optimized'] && handleFix('cod-optimized', 'Emergency Treatment Protocol Executed', '🎯 Treatment Results:\n• COD reduced: 245 → 180 mg/L\n• Aeration increased: +5% blower speed\n• Chemical dosing optimized: +12%\n• Backup tank activated\n• Compliance achieved: 28% below limit\n• Cost: ₹3,200 (prevents ₹50k penalty)')}
                  disabled={activeAction === 'cod-optimized' || fixedIssues['cod-optimized']}
                  className={`px-5 py-3 rounded-xl font-semibold transition-all shadow-lg ${
                    fixedIssues['cod-optimized']
                      ? 'bg-green-600 text-white cursor-not-allowed'
                      : activeAction === 'cod-optimized'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white'
                  }`}
                >
                  {fixedIssues['cod-optimized'] ? '✅ Treatment Completed' : activeAction === 'cod-optimized' ? '⏳ Treating...' : '🔧 Execute Emergency Treatment'}
                </button>
                <button
                  onClick={() => handleAction('batch-treatment', 'Batch treatment activated:\n✓ 20% flow diverted to Holding Tank-2\n✓ Off-peak treatment scheduled: 18:00-06:00\n✓ ETP maintained at optimal flow\n✓ Expected COD: 235 mg/L\n✓ Cost: ₹800 (most economical)')}
                  disabled={activeAction === 'batch-treatment'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-xl font-semibold transition-all"
                >
                  {activeAction === 'batch-treatment' ? 'Activating...' : '🔄 Activate Batch Treatment'}
                </button>
                <button
                  onClick={() => handleAction('monitor-cod', 'Hourly COD monitoring enabled:\n✓ Auto-sampling every 60 minutes\n✓ Alerts if COD >240 mg/L\n✓ SMS notification to ETP manager\n✓ Dashboard updated real-time\n✓ Trend analysis continuous')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  📊 Monitor COD Hourly
                </button>
                <button
                  onClick={() => handleAction('contingency', 'Regulatory contingency activated:\n✓ Pre-alert sent to environmental agency\n✓ Proactive transparency communicated\n✓ Mitigation measures documented\n✓ Expected to avoid penalties\n✓ Compliance officer notified')}
                  className="px-5 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-xl font-semibold transition-all"
                >
                  🚨 Activate Contingency
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 2: PROBE HEALTH & CALIBRATION */}
      {activeTab === 'probe-health' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Beaker className="text-cyan-400" size={28} />
          Probe Health & Calibration Management
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {probes.map((probe, idx) => (
            <div
              key={probe.id}
              className={`rounded-2xl p-6 border-2 shadow-xl transform hover:scale-105 transition-all ${
                probe.status === 'healthy'
                  ? 'bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-500/40'
                  : probe.status === 'drift'
                  ? 'bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-500/40'
                  : 'bg-gradient-to-br from-red-900/30 to-red-800/30 border-red-500/40'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm text-slate-400 mb-1">{probe.name}</div>
                  <div className={`text-lg font-bold ${
                    probe.status === 'healthy' ? 'text-green-400' :
                    probe.status === 'drift' ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {probe.status === 'healthy' ? '✓ HEALTHY' :
                     probe.status === 'drift' ? '⚠️ DRIFT DETECTED' : '🔴 OFFLINE'}
                  </div>
                </div>
                <Beaker className={probe.status === 'healthy' ? 'text-green-400' : probe.status === 'drift' ? 'text-yellow-400' : 'text-red-400'} size={28} />
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Calibration:</span>
                  <span className="text-white font-semibold">{probe.lastCalibration} days ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Drift:</span>
                  <span className={`font-semibold ${probe.drift > 0.2 ? 'text-orange-400' : 'text-green-400'}`}>
                    {probe.drift > 0.2 ? `+${probe.drift} (HIGH)` : `+${probe.drift} (OK)`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Accuracy:</span>
                  <span className="text-white font-semibold">{probe.accuracy}</span>
                </div>
              </div>

              {probe.status === 'drift' && (
                <div className="mt-4 px-3 py-2 bg-yellow-500/20 border border-yellow-500/40 rounded-lg text-xs text-yellow-400">
                  Calibration needed within 24 hours
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Advisory for Probe Drift */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 PROBE DRIFT - COD Sensor Accuracy Degrading</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current COD reading:</strong> 245 mg/L (but actual likely 235-250 mg/L range due to sensor drift)</p>
                <p><strong>Probe drift:</strong> +0.25 units over 7 days (rate: +0.035 units/day)</p>
                <p><strong>If uncorrected:</strong> Probe unusable in 14 days (drift &gt;0.5 units = unacceptable per ISO 14882)</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">Why This Matters</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Decisions based on 245 mg/L reading are based on UNCERTAIN data</li>
                  <li>Regulatory discharge decisions must be based on VERIFIED data</li>
                  <li>If probe is wrong and plant discharges "within limits", regulators dispute data authenticity</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Calibrate COD Probe NOW (2-point calibration, 20 minutes)</h4>
                <p className="text-sm text-slate-300 mb-2"><strong>Cost:</strong> ₹1,200 (labor + calibration check gas)</p>
                <p className="text-sm text-slate-300"><strong>Expected outcome:</strong> Accuracy restored to ±5 mg/L, confidence in readings restored</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('schedule-calibration', 'Probe calibration scheduled:\n✓ Calibration specialist: Assigned\n✓ Work Order: #WO-ETP-001\n✓ Priority: URGENT\n✓ ETA: 2 hours\n✓ Duration: 20 minutes\n✓ 2-point calibration standard solutions ready')}
                  disabled={activeAction === 'schedule-calibration'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'schedule-calibration' ? 'Scheduling...' : '📅 Schedule Probe Calibration'}
                </button>
                <button
                  onClick={() => handleAction('flag-data', 'COD data flagged:\n✓ Current readings marked "PRELIMINARY"\n✓ Dashboard shows uncertainty range: ±15 mg/L\n✓ Report annotations updated\n✓ Valid after recalibration\n✓ Regulatory submission on hold')}
                  disabled={activeAction === 'flag-data'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-xl font-semibold transition-all"
                >
                  {activeAction === 'flag-data' ? 'Flagging...' : '🚩 Flag COD Data'}
                </button>
                <button
                  onClick={() => handleAction('reserve-spare', 'Spare probe reserved:\n✓ Model: COD-500 Series\n✓ Supplier: AquaSense India\n✓ Lead time: 5 days\n✓ Cost: ₹45,000\n✓ Just-in-case backup\n✓ Order placed')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  📦 Reserve Spare Probe
                </button>
                <button
                  onClick={() => handleAction('post-verification', 'Post-calibration verification:\n✓ 2-point calibration: PASSED\n✓ Standard solution 1: 200 mg/L ✓\n✓ Standard solution 2: 300 mg/L ✓\n✓ Accuracy: ±5 mg/L restored\n✓ Data flag removed\n✓ Probe operational')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all"
                >
                  ✓ Post-Calibration Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 3: ETP DOSING OPTIMIZER */}
      {activeTab === 'dosing' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Settings className="text-cyan-400" size={28} />
          ETP Dosing Optimizer with Real-Time Impact Preview
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl p-6 border-2 border-indigo-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Current Dosing Rate</div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-5xl font-bold text-indigo-400">{dosingRate}</span>
              <span className="text-lg text-slate-400 mb-2">mg/L</span>
            </div>
            <div className="text-sm text-slate-300 mb-2">Aluminum Sulfate (Coagulant)</div>
            <div className="text-xs text-slate-400">Polyelectrolyte: 3.2 mg/L</div>
          </div>

          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border-2 border-green-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Predicted COD Output</div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-5xl font-bold text-green-400">{calculatePredictedCOD(dosingRate)}</span>
              <span className="text-lg text-slate-400 mb-2">mg/L</span>
            </div>
            <div className="text-sm text-green-400">At current dosing rate</div>
            <div className="text-xs text-slate-400 mt-2">Limit: 250 mg/L</div>
          </div>

          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-2xl p-6 border-2 border-orange-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Treatment Cost</div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-bold text-orange-400">₹{calculateDosingCost(dosingRate)}</span>
              <span className="text-lg text-slate-400 mb-2">/m³</span>
            </div>
            <div className="text-sm text-orange-300">Chemical cost per cubic meter</div>
            <div className="text-xs text-slate-400 mt-2">Daily volume: 600 m³</div>
          </div>
        </div>

        {/* Interactive Dosing Slider */}
        <div className="bg-slate-900/50 rounded-2xl p-6 border border-cyan-500/20 shadow-xl mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Interactive Dosing Optimizer</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Dosing Rate: {dosingRate} mg/L</span>
                <span className="text-cyan-400">
                  {dosingRate > 45 ? `+${((dosingRate - 45) / 45 * 100).toFixed(0)}%` : 
                   dosingRate < 45 ? `-${((45 - dosingRate) / 45 * 100).toFixed(0)}%` : 'Baseline'}
                </span>
              </div>
              <input
                type="range"
                min="36"
                max="54"
                step="0.5"
                value={dosingRate}
                onChange={(e) => setDosingRate(Number(e.target.value))}
                className="w-full h-4 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>-20% (36)</span>
                <span>Baseline (45)</span>
                <span>+20% (54)</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <div className="text-slate-400 text-xs mb-1">Predicted COD</div>
                <div className="text-3xl font-bold text-white">{calculatePredictedCOD(dosingRate)}</div>
                <div className="text-xs text-slate-400 mt-1">mg/L</div>
                <div className={`text-xs mt-2 font-semibold ${
                  calculatePredictedCOD(dosingRate) < 230 ? 'text-green-400' :
                  calculatePredictedCOD(dosingRate) < 250 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {calculatePredictedCOD(dosingRate) < 230 ? '✓ SAFE' :
                   calculatePredictedCOD(dosingRate) < 250 ? '⚠️ CAUTION' : '🔴 BREACH'}
                </div>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                <div className="text-slate-400 text-xs mb-1">Treatment Cost</div>
                <div className="text-3xl font-bold text-white">₹{calculateDosingCost(dosingRate)}</div>
                <div className="text-xs text-slate-400 mt-1">/m³</div>
                <div className="text-xs text-orange-400 mt-2 font-semibold">
                  Daily: ₹{(calculateDosingCost(dosingRate) * 600 / 1000).toFixed(1)}k
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                <div className="text-slate-400 text-xs mb-1">Safety Margin</div>
                <div className="text-3xl font-bold text-white">
                  {Math.max(0, 250 - calculatePredictedCOD(dosingRate))}
                </div>
                <div className="text-xs text-slate-400 mt-1">mg/L buffer</div>
                <div className={`text-xs mt-2 font-semibold ${
                  250 - calculatePredictedCOD(dosingRate) > 20 ? 'text-green-400' : 
                  250 - calculatePredictedCOD(dosingRate) > 5 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {250 - calculatePredictedCOD(dosingRate) > 20 ? 'EXCELLENT' : 
                   250 - calculatePredictedCOD(dosingRate) > 5 ? 'ADEQUATE' : 'INADEQUATE'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory for Dosing */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 REAL-TIME DOSING OPTIMIZATION - COD Safety Window Expanding</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current dosing:</strong> 45 mg/L alum + 3.2 mg/L polyelectrolyte</p>
                <p><strong>Current COD output:</strong> 245 mg/L (95% of 250 mg/L discharge limit)</p>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-cyan-400 mb-3">If Increased to +15% (51.75 mg/L alum)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Predicted COD: 228 mg/L (9% reduction, safe margin restored)</li>
                  <li>Cost increase: +₹22.50/m³</li>
                  <li>Daily volume: 600 m³ → Daily cost increase: ₹13.5k</li>
                  <li>But daily discharge compliance risk reduced from CAUTION to SAFE</li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Trade-off Analysis</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
                  <div>
                    <div className="text-green-400 font-semibold mb-1">✓ Benefits</div>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Compliance: CAUTION → SAFE</li>
                      <li>Reduces regulatory risk</li>
                      <li>Monthly cost: ₹404.5k</li>
                    </ul>
                  </div>
                  <div>
                    <div className="text-red-400 font-semibold mb-1">✗ If Breach Occurs</div>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Fine: ₹5L</li>
                      <li>Production shutdown: ₹1.8L loss</li>
                      <li>Way more expensive than prevention</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setDosingRate(51.75);
                    handleAction('apply-dosing-opt', 'Dosing optimization applied:\n✓ Pump setpoint: 45 → 51.75 mg/L (+15%)\n✓ Predicted COD: 228 mg/L\n✓ Safety margin: 22 mg/L\n✓ Hourly monitoring active\n✓ Cost impact: +₹13.5k/day');
                  }}
                  disabled={activeAction === 'apply-dosing-opt'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-dosing-opt' ? 'Applying...' : '⚡ Apply Dosing Increase (+15%)'}
                </button>
                <button
                  onClick={() => handleAction('monitor-response', 'COD response monitoring:\n✓ Hourly COD measurements\n✓ Actual vs predicted tracking\n✓ Deviation alerts if >±10%\n✓ Auto-adjust if needed\n✓ Performance verified')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-all"
                >
                  📊 Monitor COD Response
                </button>
                <button
                  onClick={() => handleAction('calculate-roi-dosing', 'ROI Analysis:\n\nCompliance certainty value:\n• Avoided fine: ₹5L\n• Avoided shutdown: ₹1.8L\n• Total value: ₹6.8L\n\nChemical cost:\n• Monthly: ₹404.5k\n• Annual: ₹4.85M\n\nROI: 140% (compliance pays for itself)')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  💰 Calculate ROI
                </button>
                <button
                  onClick={() => {
                    if (calculatePredictedCOD(dosingRate) < 150) {
                      setDosingRate(45);
                      alert('Auto-revert triggered:\n\nCOD dropped too far (<150 mg/L)\nDosing reduced back to baseline\nPreventing over-treatment\nOptimal dosing restored');
                    } else {
                      alert('Auto-revert monitoring active:\nWill reduce dosing if COD <150 mg/L\nCurrently COD within optimal range\nNo action needed');
                    }
                  }}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all"
                >
                  ↩️ Auto-Revert if Over-Treat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Continue in next message due to length... */}
            {/* Section 4: OVERFLOW & HOLDING TANK ORCHESTRATION */}
      {activeTab === 'overflow' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Layers className="text-cyan-400" size={28} />
          Overflow & Holding Tank Orchestration
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          {/* ETP Inflow - Tall Card */}
          <div className="lg:row-span-2 bg-gradient-to-b from-blue-900/30 to-cyan-900/30 rounded-3xl p-6 border-2 border-blue-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-3">ETP Inflow Rate</div>
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="text-6xl font-bold text-blue-400 mb-2">24</div>
              <div className="text-xl text-slate-400">m³/h</div>
            </div>
            <div className="mb-4">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Current</span>
                <span>Capacity: 30 m³/h</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div className="text-xs text-green-400">✓ Within capacity (80%)</div>
          </div>

          {/* Holding Tank 1 - Wide Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Holding Tank-1</div>
                <div className="text-5xl font-bold text-purple-400">65%</div>
              </div>
              <div className="w-24 h-24 rounded-2xl border-4 border-purple-500/40 flex items-center justify-center bg-purple-500/10">
                <div className="text-2xl font-bold text-purple-400">ACTIVE</div>
              </div>
            </div>
            <div className="mb-3">
              <div className="text-xs text-slate-400 mb-2">Target Range: 40-70%</div>
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div className="text-sm text-green-400 font-semibold">🟢 OPERATIONAL RANGE</div>
          </div>

          {/* Holding Tank 2 - Wide Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900/50 to-slate-800/50 rounded-2xl p-6 border-2 border-slate-600/40 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Holding Tank-2</div>
                <div className="text-5xl font-bold text-slate-400">0%</div>
              </div>
              <div className="w-24 h-24 rounded-2xl border-4 border-slate-600/40 flex items-center justify-center bg-slate-700/10">
                <div className="text-lg font-bold text-slate-400">STANDBY</div>
              </div>
            </div>
            <div className="mb-3">
              <div className="text-xs text-slate-400 mb-2">Ready for surge capacity</div>
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-slate-600" style={{ width: '0%' }}></div>
              </div>
            </div>
            <div className="text-sm text-blue-400 font-semibold">💤 EMPTY (Ready)</div>
          </div>

          {/* Forecast - Full Width Angular Card */}
          <div className="lg:col-span-5 bg-gradient-to-r from-orange-900/30 via-red-900/30 to-pink-900/30 rounded-2xl p-6 border-2 border-orange-500/40 shadow-xl transform hover:-rotate-1 transition-transform">
            <h3 className="text-lg font-semibold text-white mb-4">12-Hour Inflow Forecast</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-900/50 rounded-xl p-4 border border-green-500/30">
                <div className="text-xs text-slate-400 mb-2">08:00-12:00 (CIP Pre-Wash)</div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-green-400">22</span>
                  <span className="text-lg text-slate-400 mb-1">m³/h</span>
                </div>
                <div className="text-xs text-green-400">✓ High organic load, manageable</div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-blue-500/30">
                <div className="text-xs text-slate-400 mb-2">12:00-14:00 (CIP Final Rinse)</div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-blue-400">18</span>
                  <span className="text-lg text-slate-400 mb-1">m³/h</span>
                </div>
                <div className="text-xs text-blue-400">Lower load, efficient</div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-red-500/30">
                <div className="text-xs text-slate-400 mb-2">14:00-18:00 (Equipment Wash)</div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-red-400">28</span>
                  <span className="text-lg text-slate-400 mb-1">m³/h</span>
                </div>
                <div className="text-xs text-red-400 font-semibold">🔴 SURGE (93% capacity)</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 SURGE ALERT - Inflow Spike Predicted (28 m³/h at 14:00-18:00)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current ETP capacity:</strong> 30 m³/h (no margin for spikes)</p>
                <p><strong>Predicted inflow:</strong> 28 m³/h (93% of capacity for 4 hours)</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">Risk if Not Mitigated</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>ETP overload → residence time drops → COD/BOD removal drops</li>
                  <li>Predicted COD output if overloaded: 245 mg/L → 275 mg/L (BREACH + regulatory fine)</li>
                  <li>If overflow occurs: Discharge directly to environment (no treatment) = worst-case scenario</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Pre-Stage Holding Tank to Absorb Surge</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Fill Holding Tank-2 to 50% during low-demand period (10:00-12:00)</li>
                  <li>When ETP hits 28 m³/h, auto-divert 8 m³/h to Holding Tank-2 (keep ETP at 20 m³/h)</li>
                  <li>Post-surge, batch-treat Holding Tank-2 volume during off-peak hours (18:00-06:00)</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('surge-mitigation', 'Surge mitigation plan activated:\n✓ Holding Tank-2 pre-fill: Scheduled 10:00-12:00\n✓ Auto-divert threshold: 27 m³/h\n✓ Target ETP flow: 20 m³/h (safe)\n✓ Batch treatment: Scheduled 18:00-06:00\n✓ Overflow risk: ELIMINATED')}
                  disabled={activeAction === 'surge-mitigation'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'surge-mitigation' ? 'Activating...' : '🚀 Activate Surge Mitigation Plan'}
                </button>
                <button
                  onClick={() => handleAction('schedule-batch', 'Batch treatment scheduled:\n✓ Volume: 32 m³ (diverted surge)\n✓ Start time: 18:00 (off-peak)\n✓ Duration: 6 hours\n✓ Treatment target: COD <230 mg/L\n✓ Energy cost optimized\n✓ Auto-start enabled')}
                  disabled={activeAction === 'schedule-batch'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-xl font-semibold transition-all"
                >
                  {activeAction === 'schedule-batch' ? 'Scheduling...' : '📅 Schedule Batch Treatment'}
                </button>
                <button
                  onClick={() => handleAction('monitor-levels', 'Real-time monitoring active:\n✓ ETP flow: Tracked every 5 minutes\n✓ Tank levels: Auto-updated\n✓ Auto-divert trigger: Armed at 27 m³/h\n✓ Alert system: Active\n✓ Overflow prevention: ON')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  📊 Monitor ETP & Tank Levels
                </button>
                <button
                  onClick={() => handleAction('verify-no-overflow', 'Overflow verification:\n✓ Holding Tank-1: 65% (safe)\n✓ Holding Tank-2: Ready for surge\n✓ Combined capacity: 150 m³\n✓ Peak surge volume: 32 m³\n✓ Safety margin: 118 m³ (370%)\n✓ Zero overflow risk')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all"
                >
                  ✓ Verify No Overflow
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 5: COD/BOD RATIO ANALYSIS */}
      {activeTab === 'ratio' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <BarChart3 className="text-cyan-400" size={28} />
          COD/BOD Ratio Analysis & Biodegradability Assessment
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* COD Value - Hexagonal */}
          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-3xl p-6 border-2 border-orange-500/40 shadow-xl clip-hexagon">
            <div className="text-sm text-slate-400 mb-2">COD</div>
            <div className="text-5xl font-bold text-orange-400 mb-2">{cod}</div>
            <div className="text-sm text-slate-300">mg/L</div>
          </div>

          {/* BOD Value - Circular */}
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-full aspect-square flex flex-col items-center justify-center p-6 border-2 border-blue-500/40 shadow-xl">
            <div className="text-xs text-slate-400 mb-2">BOD</div>
            <div className="text-4xl font-bold text-blue-400 mb-1">{bod}</div>
            <div className="text-sm text-slate-300">mg/L</div>
          </div>

          {/* Ratio - Angular */}
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl transform hover:rotate-2 transition-transform">
            <div className="text-sm text-slate-400 mb-2">COD/BOD Ratio</div>
            <div className="text-5xl font-bold text-purple-400 mb-2">2.19</div>
            <div className="text-xs text-purple-300">Historical: 1.8</div>
            <div className="text-xs text-orange-400 mt-2">↗ Rising trend</div>
          </div>

          {/* Biodegradability - Wide */}
          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border-2 border-green-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-3">Biodegradability</div>
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-green-400">Biodegradable</span>
                <span className="text-green-400 font-bold">45.8%</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: '45.8%' }}></div>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-orange-400">Recalcitrant</span>
                <span className="text-orange-400 font-bold">54.2%</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-red-500" style={{ width: '54.2%' }}></div>
              </div>
            </div>
            <div className="text-xs text-yellow-400">⚠️ Requires advanced treatment</div>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">COD/BOD Ratio Trend (12 Weeks)</h3>
          <div className="bg-slate-900/50 rounded-2xl p-6 border border-cyan-500/20 shadow-xl">
            <div className="flex gap-2 h-48 items-end">
              {[1.8, 1.82, 1.85, 1.88, 1.92, 1.95, 2.0, 2.05, 2.08, 2.12, 2.15, 2.19].map((ratio, idx) => {
                const color = ratio < 2.0 ? 'bg-green-500' : ratio < 2.1 ? 'bg-yellow-500' : 'bg-orange-500';
                return (
                  <div key={idx} className="flex-1 h-full flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${Math.max(10, (ratio / 2.5) * 100)}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">W{idx + 1}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-3 py-2 rounded shadow-lg z-20">
                      <div className="font-bold">Ratio: {ratio}</div>
                      <div className="text-slate-400">Week {idx + 1}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="text-sm text-slate-400 text-center mt-4">
              Rising ratio indicates decreasing biodegradability (+0.04/week trend)
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 MEDIUM - COD/BOD Ratio Rising (Lower Biodegradability)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current ratio:</strong> 2.19 (45.8% biodegradable, 54.2% recalcitrant)</p>
                <p><strong>Historical baseline:</strong> 1.8 (55% biodegradable, 45% recalcitrant)</p>
                <p><strong>Trend:</strong> Ratio rising 0.04/week (organic character shifting toward non-biodegradable)</p>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Root Cause Hypothesis</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Dairy line using new detergent (contains non-biodegradable surfactants)?</li>
                  <li>Biscuit line oil content increasing (rancid oil = hard to biodegrade)?</li>
                  <li>Industrial chemistry lab cleaning discharge (rare but high-impact)?</li>
                </ul>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">Operational Impact</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Current secondary treatment removes 45.8% of BOD (good)</li>
                  <li>But 54.2% of COD remains (non-biodegradable, requires chemical treatment)</li>
                  <li>If ratio reaches 3.0 (33% biodegradable): Secondary treatment becomes ineffective, COD discharge risk</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Investigate Source of Recalcitrant COD</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div><strong>Priority 1:</strong> Check dairy line detergent inventory (recent change?)</div>
                  <div><strong>Priority 2:</strong> Analyze biscuit line waste profile (oil content up?)</div>
                  <div><strong>Priority 3:</strong> Audit lab discharge (proper neutralization?)</div>
                  <div className="mt-3 pt-3 border-t border-slate-700">
                    <strong>If Source Identified:</strong>
                    <ul className="list-disc ml-6 mt-2">
                      <li>Switch to biodegradable detergent (cost +₹8k/month, saves ₹15k/month in advanced treatment)</li>
                      <li>Implement source pre-treatment (oil separator before ETP for biscuit waste)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('view-history', 'COD/BOD History Analysis:\n\n12-Month Trend:\n• Ratio baseline: 1.75-1.85 (stable)\n• Month 9: Sharp rise to 2.0\n• Month 10-12: Continued rise to 2.19\n\nCorrelation detected:\n• New detergent introduced Month 9\n• Biscuit line product change Month 10\n\nRecommendation: Investigate both sources')}
                  disabled={activeAction === 'view-history'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'view-history' ? 'Loading...' : '📈 View COD/BOD History'}
                </button>
                <button
                  onClick={() => handleAction('source-audit', 'Source audit scheduled:\n✓ Work Order: #WO-ETP-002\n✓ Dairy line detergent check: Tomorrow\n✓ Biscuit line waste sampling: Tomorrow\n✓ Lab discharge audit: This week\n✓ Report due: 3 days\n✓ Action plan ready')}
                  disabled={activeAction === 'source-audit'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-xl font-semibold transition-all"
                >
                  {activeAction === 'source-audit' ? 'Scheduling...' : '🔍 Schedule Source Audit'}
                </button>
                <button
                  onClick={() => handleAction('reserve-pretreatment', 'Pre-treatment equipment quote:\n\nOil Separator (Biscuit Line):\n• Capacity: 50 m³/day\n• Efficiency: 95% oil removal\n• Cost: ₹2.8L (installed)\n• Payback: 18 months\n• ROI: 67%\n\nQuote reserved for approval')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  📦 Reserve Pre-Treatment Equipment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 6: SLUDGE MOISTURE & DEWATERING */}
      {activeTab === 'sludge' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Activity className="text-cyan-400" size={28} />
          Sludge Moisture & Dewatering Optimization
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Moisture Gauge - Circular */}
          <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-full aspect-square flex flex-col items-center justify-center p-8 border-2 border-cyan-500/40 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-cyan-500/5 rounded-full blur-3xl"></div>
            <div className="relative z-10 text-center">
              <div className="text-sm text-slate-400 mb-3">Sludge Moisture</div>
              <div className="text-6xl font-bold text-cyan-400 mb-2">{sludgeMoisture}%</div>
              <div className="text-xs text-slate-400 mb-4">Target: 75-80%</div>
              <div className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-full">
                <div className="text-sm font-bold text-green-400">🟢 OPTIMAL</div>
              </div>
            </div>
          </div>

          {/* Volume & Cost - Wide Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl">
              <div className="text-sm text-slate-400 mb-2">Daily Sludge Volume</div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-4xl font-bold text-purple-400">3.2</span>
                <span className="text-lg text-slate-400 mb-1">tons/day</span>
              </div>
              <div className="text-xs text-slate-300 mb-2">Wet weight basis</div>
              <div className="text-xs text-purple-300">Dry solids: 0.7 tons/day</div>
            </div>

            <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-2xl p-6 border-2 border-orange-500/40 shadow-xl">
              <div className="text-sm text-slate-400 mb-2">Daily Sludge Cost</div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-4xl font-bold text-orange-400">₹12.6k</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Drying:</span>
                  <span className="text-slate-300">₹2.1k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Disposal:</span>
                  <span className="text-slate-300">₹10.5k</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border-2 border-green-500/40 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-slate-400 mb-2">Optimized Moisture Target</div>
                  <div className="text-5xl font-bold text-green-400">72%</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 mb-1">Volume Reduction</div>
                  <div className="text-3xl font-bold text-green-400">-34%</div>
                  <div className="text-xs text-green-300 mt-1">3.2 → 2.1 tons/day</div>
                </div>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                <div className="text-sm font-semibold text-green-400 mb-2">Annual Savings Potential</div>
                <div className="text-3xl font-bold text-green-400">₹1.512M</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 OPTIMIZATION - Sludge Moisture Tuning</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> 78% moisture (3.2 tons/day wet)</p>
                <p><strong>Optimized:</strong> 72% moisture (2.1 tons/day wet, 33% volume reduction)</p>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-cyan-400 mb-3">Method</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Increase polyelectrolyte dosing +8% (improves coagulation floc structure)</li>
                  <li>Extend dewatering time on press filter 2 min (+3 min total)</li>
                  <li>Pre-dry on drying beds 4 hours before thermal drying</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-3">Expected Outcome</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
                  <div>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Sludge volume: 3.2 → 2.1 tons/day (-34%)</li>
                      <li>Drying fuel: ₹2.1k → ₹1.4k/day (-33%)</li>
                    </ul>
                  </div>
                  <div>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Disposal volume: 0.7 → 0.47 tons/day dry solids</li>
                      <li>Total cost reduction: ₹4.2k/day = ₹126k/month</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-green-500/30">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-green-400">Annual Savings:</span>
                    <span className="text-3xl font-bold text-green-400">₹1.512M/year!</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mb-4 text-sm text-slate-300">
                <strong>Investment:</strong> Polyelectrolyte cost +₹400/day, <strong className="text-green-400">payback 3 days</strong>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-moisture-opt', 'Moisture optimization applied:\n✓ Polyelectrolyte: +8% dosing\n✓ Press filter time: +2 minutes\n✓ Pre-drying: 4 hours activated\n✓ Expected moisture: 72%\n✓ Volume reduction tracking: ON\n✓ Cost savings: ₹4.2k/day')}
                  disabled={activeAction === 'apply-moisture-opt'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-moisture-opt' ? 'Applying...' : '⚡ Apply Moisture Optimization'}
                </button>
                <button
                  onClick={() => handleAction('monitor-cake', 'Sludge cake quality monitoring:\n✓ Visual inspection: Daily\n✓ Moisture test: Every 4 hours\n✓ Cake consistency: Firm, stackable\n✓ Baseline comparison: Improved\n✓ Quality verified')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-all"
                >
                  📊 Monitor Sludge Cake Quality
                </button>
                <button
                  onClick={() => handleAction('calculate-savings-sludge', 'Annual Savings Business Case:\n\nCost Reduction:\n• Drying: ₹255.5k/year\n• Disposal: ₹1,257k/year\n• Total: ₹1,512k/year\n\nInvestment:\n• Polyelectrolyte: +₹146k/year\n• Net savings: ₹1,366k/year\n\nROI: 936% | Payback: 3 days\nCFO approval ready ✓')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  💰 Calculate Annual Savings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 7: REGULATORY COMPLIANCE DASHBOARD */}
      {activeTab === 'compliance' && (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <FileText className="text-cyan-400" size={28} />
          Regulatory Compliance Dashboard & Audit-Ready Evidence
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border-2 border-green-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Current Month Compliance</div>
            <div className="text-5xl font-bold text-green-400 mb-2">98.5%</div>
            <div className="text-xs text-green-300 mt-2">Target: &gt;95%</div>
            <div className="text-xs text-slate-400 mt-1">↑ From 96.2% last month</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-2xl p-6 border-2 border-yellow-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Exceedances This Month</div>
            <div className="text-5xl font-bold text-yellow-400 mb-2">2</div>
            <div className="text-xs text-green-300 mt-2">↓ Down from 5 last month (-60%)</div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border-2 border-blue-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Audit Evidence</div>
            <div className="text-5xl font-bold text-blue-400 mb-2">100%</div>
            <div className="text-xs text-blue-300 mt-2">All exceedances documented</div>
            <div className="text-xs text-green-400 mt-1">✓ Audit ready</div>
          </div>

          <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl">
            <div className="text-sm text-slate-400 mb-2">Compliance Trend</div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-green-400" size={32} />
              <span className="text-3xl font-bold text-green-400">+3.5%</span>
            </div>
            <div className="text-xs text-green-300 mt-2">3-month improvement</div>
            <div className="text-xs text-slate-400">Jan 95% → Mar 98.5%</div>
          </div>
        </div>

        {/* Exceedance Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 rounded-2xl p-6 border-2 border-red-500/30 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs text-slate-400 mb-1">Exceedance #1</div>
                <div className="text-xl font-bold text-red-400">COD Breach</div>
              </div>
              <div className="px-3 py-1 bg-red-500/20 border border-red-500/40 rounded-lg">
                <div className="text-xs font-bold text-red-400">RESOLVED</div>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-300 mb-4">
              <div className="flex justify-between">
                <span className="text-slate-400">Date/Time:</span>
                <span>Feb 3, 9:30 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Value:</span>
                <span className="text-red-400 font-bold">256 mg/L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duration:</span>
                <span>2 hours</span>
              </div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 text-xs">
              <div className="text-slate-400 mb-1">Root Cause:</div>
              <div className="text-slate-300 mb-2">Dairy line CIP surge (+40% organic load)</div>
              <div className="text-green-400">✓ Corrective Action: Increased dosing +15%, batch treatment activated</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-2xl p-6 border-2 border-yellow-500/30 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs text-slate-400 mb-1">Exceedance #2</div>
                <div className="text-xl font-bold text-yellow-400">pH Excursion</div>
              </div>
              <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-lg">
                <div className="text-xs font-bold text-yellow-400">RESOLVED</div>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-300 mb-4">
              <div className="flex justify-between">
                <span className="text-slate-400">Date/Time:</span>
                <span>Feb 15, 14:15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Value:</span>
                <span className="text-yellow-400 font-bold">7.8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duration:</span>
                <span>45 minutes</span>
              </div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 text-xs">
              <div className="text-slate-400 mb-1">Root Cause:</div>
              <div className="text-slate-300 mb-2">Acid tank empty (supply disruption)</div>
              <div className="text-green-400">✓ Corrective Action: Tank refilled, supplier reliability verified</div>
            </div>
          </div>
        </div>

        {/* Compliance Trend Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">3-Month Compliance Trend</h3>
          <div className="bg-slate-900/50 rounded-2xl p-6 border border-cyan-500/20 shadow-xl">
            <div className="grid grid-cols-3 gap-6">
              {[
                { month: 'January', compliance: 95.0, exceedances: 5, color: 'from-orange-500 to-yellow-500' },
                { month: 'February', compliance: 96.2, exceedances: 4, color: 'from-yellow-500 to-green-500' },
                { month: 'March', compliance: 98.5, exceedances: 2, color: 'from-green-500 to-emerald-500' }
              ].map((data, idx) => (
                <div key={idx} className="text-center">
                  <div className="mb-4">
                    <div className={`w-32 h-32 mx-auto rounded-full border-8 border-slate-800 flex items-center justify-center bg-gradient-to-br ${data.color}`}>
                      <div className="text-3xl font-bold text-white">{data.compliance}%</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-white mb-2">{data.month}</div>
                  <div className="text-xs text-slate-400">{data.exceedances} exceedances</div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-full">
                <TrendingUp className="text-green-400" size={20} />
                <span className="text-green-400 font-semibold">TREND: IMPROVING (proactive measures working)</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-2xl p-6 border shadow-2xl`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">📊 COMPLIANCE REPORT (Month-to-Date)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current Compliance:</strong> 98.5% (target &gt;95%)</p>
                <p><strong>Exceedances:</strong> 2 (down from 5 last month, -60% improvement)</p>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-cyan-400 mb-3">Exceedance Details (Audit-Ready)</h4>
                <div className="space-y-3 text-sm text-slate-300">
                  <div>
                    <div className="font-semibold text-white mb-1">1. COD breach 256 mg/L (Feb 3, 9:30, 2 hours)</div>
                    <div className="ml-4 space-y-1 text-xs">
                      <div><strong>Root Cause:</strong> Dairy line CIP surge (+40% organic load)</div>
                      <div><strong>Corrective Action:</strong> Increased dosing +15%, activated batch treatment</div>
                      <div className="text-green-400"><strong>Verification:</strong> COD confirmed &lt;240 mg/L next 7 days ✓</div>
                      <div><strong>Evidence:</strong> Photos of dosing pump adjustment, COD probe readings, shift log notes</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-white mb-1">2. pH excursion 7.8 (Feb 15, 14:15, 45 min)</div>
                    <div className="ml-4 space-y-1 text-xs">
                      <div><strong>Root Cause:</strong> Acid tank empty (supply disruption)</div>
                      <div><strong>Corrective Action:</strong> Refilled acid tank, verified supplier reliability</div>
                      <div className="text-green-400"><strong>Verification:</strong> pH stable 7.1-7.3 for 14 days ✓</div>
                      <div><strong>Evidence:</strong> Acid tank receipt, pump calibration certificate, shift log</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Monthly Trend</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Jan: 95.0% compliance (5 exceedances)</li>
                  <li>Feb: 96.2% compliance (4 exceedances)</li>
                  <li>Mar: 98.5% compliance (2 exceedances)</li>
                  <li className="text-green-400 font-semibold">→ TREND = IMPROVING (proactive measures working)</li>
                </ul>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mb-4 text-sm text-slate-300">
                <strong>Regulatory Communication:</strong>
                <ul className="list-disc ml-6 mt-2 space-y-1">
                  <li>All exceedances &lt;10% over limit (minor breaches)</li>
                  <li>Corrective actions prompt & documented</li>
                  <li>No pattern detected (not systemic failure)</li>
                  <li className="text-green-400">Recommendation: Continue current dosing/batch treatment strategy</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('generate-audit-pack', 'Audit pack generated:\n✓ PDF with all exceedance details\n✓ Root cause analysis documented\n✓ Corrective actions with evidence\n✓ Probe calibration certificates\n✓ Photos & shift logs included\n✓ Ready for regulatory submission')}
                  disabled={activeAction === 'generate-audit-pack'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'generate-audit-pack' ? 'Generating...' : '📄 Generate Audit Pack'}
                </button>
                <button
                  onClick={() => handleAction('regulatory-submission', 'Regulatory submission sent:\n✓ Compliance summary: Feb-Mar 2025\n✓ Email sent to: Environmental Agency\n✓ Proactive transparency maintained\n✓ All exceedances disclosed\n✓ Corrective actions documented\n✓ Response expected: 7 days')}
                  disabled={activeAction === 'regulatory-submission'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-xl font-semibold transition-all"
                >
                  {activeAction === 'regulatory-submission' ? 'Sending...' : '📧 Regulatory Submission'}
                </button>
                <button
                  onClick={() => handleAction('export-csv', 'Monthly CSV exported:\n✓ File: ETP_Compliance_Mar2025.csv\n✓ Contains: All parameters, timestamps\n✓ Exceedances flagged\n✓ Cost of compliance tracked\n✓ ROI of optimization initiatives\n✓ Sent to Finance team')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  📊 Export CSV Report
                </button>
                <button
                  onClick={() => handleAction('archive-evidence', 'Evidence archived:\n✓ All probe data stored\n✓ Photos uploaded to cloud\n✓ Signatures collected\n✓ Immutable storage enabled\n✓ 7-year retention compliant\n✓ Audit trail complete')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all"
                >
                  📦 Archive Evidence (7-Year)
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

