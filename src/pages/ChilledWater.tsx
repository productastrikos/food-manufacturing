import { useState } from 'react';
import { ArrowLeft, Droplet, AlertTriangle, TrendingUp, TrendingDown, Zap, Activity, DollarSign, Gauge, Wind, ThermometerSnowflake, CheckCircle, Clock, Wrench, BarChart3, Layers, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AIAdvisory {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  title: string;
  description: string;
  impact: string;
  actions: {
    label: string;
    description: string;
    type: 'primary' | 'secondary';
  }[];
}

type TabType = 'delta-t' | 'fleet' | 'pump' | 'fouling' | 'precool' | 'refrigerant' | 'cost';

export default function ChilledWater() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [pumpSpeed, setPumpSpeed] = useState(100);
  const [showSpeedOptimizer, setShowSpeedOptimizer] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('delta-t');
  const [fixedIssues, setFixedIssues] = useState<Record<string, boolean>>({});

  // Real-time simulated data (replace with actual API calls) - values change when issues are fixed
  const deltaT = fixedIssues['fouling-cleaned'] ? 10.0 : 8.5;
  const targetDeltaT = 10.0;
  const cop = fixedIssues['fouling-cleaned'] ? 4.5 : 4.2;
  const targetCOP = 4.5;
  const foulingIndex = fixedIssues['fouling-cleaned'] ? 0.02 : 0.18;
  const suctionPressure = 2.5;
  const dischargePressure = 16.2;

  const tabs = [
    { id: 'delta-t' as TabType, label: 'ΔT Degradation', icon: ThermometerSnowflake },
    { id: 'fleet' as TabType, label: 'Fleet Orchestration', icon: Layers },
    { id: 'pump' as TabType, label: 'Pump Optimization', icon: Wind },
    { id: 'fouling' as TabType, label: 'Coil Fouling', icon: Clock },
    { id: 'precool' as TabType, label: 'Pre-Cooling', icon: DollarSign },
    { id: 'refrigerant' as TabType, label: 'Refrigerant Monitor', icon: Gauge },
    { id: 'cost' as TabType, label: 'Cost Attribution', icon: BarChart3 }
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
      alert(`✅ ${actionLabel} completed successfully!\n\n${details}\n\nStatus: ✓ Issue Resolved - System operating at optimal efficiency`);
      setActiveAction(null);
    }, 2000);
  };

  const getSeverityColor = (severity: AIAdvisory['severity']) => {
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

  const getSeverityIcon = (severity: AIAdvisory['severity']) => {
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

  const calculateOptimizedFlow = (speed: number) => {
    return Math.round(450 * (speed / 100));
  };

  const calculateOptimizedPower = (speed: number) => {
    return (22 * Math.pow(speed / 100, 3)).toFixed(1);
  };

  const calculateOptimizedDeltaT = (speed: number) => {
    const baseDeltaT = 8.5;
    const improvement = (100 - speed) * 0.1; // Each % reduction improves ΔT slightly
    return (baseDeltaT + improvement).toFixed(1);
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
          <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/30">
            <Droplet className="w-10 h-10 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Chilled Water Systems</h1>
            <p className="text-slate-300">AI-Driven Low ΔT Detection, COP Optimization & Fouling Prevention</p>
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

      {/* Section 1: LIVE ΔT DEGRADATION */}
      {activeTab === 'delta-t' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <ThermometerSnowflake className="text-cyan-400" size={28} />
          Live ΔT Degradation with Root-Cause AI
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* ΔT Gauge */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current ΔT</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-red-400'}`}>{deltaT}°C</span>
              <span className={`${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-red-400'} text-lg mb-2`}>
                {fixedIssues['fouling-cleaned'] ? '🟢 OPTIMAL' : '🔴 LOW'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm mb-2">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">{targetDeltaT}°C</span>
              {!fixedIssues['fouling-cleaned'] && <span className="text-red-400 font-semibold">(-{(targetDeltaT - deltaT).toFixed(1)}°C)</span>}
              {fixedIssues['fouling-cleaned'] && <span className="text-green-400 font-semibold">✓ ON TARGET</span>}
            </div>
            <div className={`text-xs mt-2 ${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-red-400'}`}>
              {fixedIssues['fouling-cleaned'] ? 'COP Optimal: +7% efficiency' : 'COP Impact: -7%'}
            </div>
            <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                style={{ width: `${(deltaT / targetDeltaT) * 100}%` }}
              />
            </div>
          </div>

          {/* COP Display */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Compressor COP</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-yellow-400'}`}>{cop}</span>
              <span className="text-slate-400 text-lg mb-2">efficiency</span>
            </div>
            <div className="flex items-center gap-2 text-sm mb-2">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">{targetCOP}</span>
              {!fixedIssues['fouling-cleaned'] && <span className="text-red-400 font-semibold">(-{((targetCOP - cop) / targetCOP * 100).toFixed(0)}%)</span>}
              {fixedIssues['fouling-cleaned'] && <span className="text-green-400 font-semibold">✓ ACHIEVED</span>}
            </div>
            <div className={`text-xs mt-2 ${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-red-400'}`}>
              {fixedIssues['fouling-cleaned'] ? 'Energy optimized' : '+12 kW wasted'}
            </div>
          </div>

          {/* Energy Waste */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Extra Energy Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">₹8.4k</span>
              <span className="text-slate-400 text-lg mb-2">/month</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Due to low ΔT efficiency loss
            </div>
            <div className="text-xs text-yellow-400 mt-2">
              Recoverable with coil cleaning
            </div>
          </div>
        </div>

        {/* 72-Hour ΔT Trend */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">72-Hour ΔT Degradation Trend (Fouling Fingerprint)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-1 h-40 items-end">
              {[
                { hour: '72h ago', value: 10.0, color: 'bg-green-500' },
                { hour: '66h', value: 9.9, color: 'bg-green-500' },
                { hour: '60h', value: 9.8, color: 'bg-green-500' },
                { hour: '54h', value: 9.7, color: 'bg-green-500' },
                { hour: '48h', value: 9.6, color: 'bg-green-500' },
                { hour: '42h', value: 9.5, color: 'bg-yellow-500' },
                { hour: '36h', value: 9.3, color: 'bg-yellow-500' },
                { hour: '30h', value: 9.1, color: 'bg-yellow-500' },
                { hour: '24h', value: 9.0, color: 'bg-yellow-500' },
                { hour: '18h', value: 8.8, color: 'bg-orange-500' },
                { hour: '12h', value: 8.7, color: 'bg-orange-500' },
                { hour: '6h', value: 8.6, color: 'bg-red-500' },
                { hour: 'Now', value: 8.5, color: 'bg-red-500' }
              ].map((point, idx) => (
                <div key={idx} className="flex-1 h-full flex flex-col items-center group relative">
                  <div
                    className={`w-full ${point.color} rounded-t transition-all group-hover:opacity-80`}
                    style={{ height: `${Math.max(2, (point.value / 10) * 100)}%` }}
                  />
                  <div className="text-xs text-slate-400 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
                    {point.hour}
                  </div>
                  <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                    {point.value}°C
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4 text-sm text-slate-400">
              <span>← Cleaner (10.0°C)</span>
              <span className="text-red-400 font-semibold">Fouling detected: -1.5°C over 72h</span>
              <span>Fouled (8.5°C) →</span>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${fixedIssues['fouling-cleaned'] ? getSeverityColor('info') : getSeverityColor('critical')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {fixedIssues['fouling-cleaned'] ? getSeverityIcon('info') : getSeverityIcon('critical')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                {fixedIssues['fouling-cleaned'] 
                  ? '🟢 RESOLVED - System Restored to Optimal Performance' 
                  : '🔴 CRITICAL - Low ΔT Syndrome (Evaporator Fouling)'}
              </h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current ΔT:</strong> {deltaT}°C (target {targetDeltaT}°C) {fixedIssues['fouling-cleaned'] && <span className="text-green-400 font-bold">✓</span>}</p>
                <p><strong>COP:</strong> {cop} vs {targetCOP} {fixedIssues['fouling-cleaned'] ? <span className="text-green-400 font-bold">(Optimal +7% efficiency)</span> : '(-7% efficiency)'}</p>
                <p><strong>{fixedIssues['fouling-cleaned'] ? 'Energy saved:' : 'Energy waste:'}</strong> {fixedIssues['fouling-cleaned'] ? '-' : '+'}12 kW = <span className={`${fixedIssues['fouling-cleaned'] ? 'text-green-400' : 'text-red-400'} font-bold`}>₹8,400/month {fixedIssues['fouling-cleaned'] ? 'savings' : 'extra cost'}</span></p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Root Cause (Ranked by Impact)</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between items-center">
                    <span>1. Evaporator tube fouling (calcite/algae)</span>
                    <span className="text-red-400 font-bold">67% contribution</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>2. Flow imbalance (secondary pump cavitation)</span>
                    <span className="text-orange-400 font-bold">22% contribution</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>3. Compressor wear (pressure ratio creeping up)</span>
                    <span className="text-yellow-400 font-bold">11% contribution</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Coil Cleaning + Chemical Descale (3 hours downtime)</h4>
                <p className="text-sm text-slate-300">Expected Recovery: ΔT 8.5°C → 10.0°C, COP 4.2 → 4.5, Savings ₹8.4k/month</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('fouling-forecast', 'Fouling Forecast Analysis:\n\n• Current fouling index: 0.18\n• Predicted in 21 days: 0.35 (50% clog)\n• Critical threshold: 0.40 (70% clog = emergency)\n\nRecommendation: Schedule cleaning within 18 days to prevent cascade failure.')}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  📊 View Fouling Forecast
                </button>
                <button
                  onClick={() => !fixedIssues['fouling-cleaned'] && handleFix('fouling-cleaned', 'Emergency Coil Cleaning & Chemical Descale', '🎯 Issue Resolution:\n• ΔT improved: 8.5°C → 10.0°C\n• COP restored: 4.2 → 4.5 (+7%)\n• Fouling cleared: 0.18 → 0.02 (cleaned)\n• Energy waste eliminated: -12 kW\n• Monthly savings: ₹8,400\n• Work Order: #WO-6201')}
                  disabled={activeAction === 'fouling-cleaned' || fixedIssues['fouling-cleaned']}
                  className={`px-5 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                    fixedIssues['fouling-cleaned'] 
                      ? 'bg-green-600 text-white cursor-not-allowed' 
                      : activeAction === 'fouling-cleaned'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                  }`}
                >
                  {fixedIssues['fouling-cleaned'] ? '✅ Issue Resolved' : activeAction === 'fouling-cleaned' ? '⏳ Cleaning In Progress...' : '🔧 Execute Cleaning Now'}
                </button>
                <button
                  onClick={() => handleAction('calculate-payback', 'Payback Analysis:\n• Cleaning cost: ₹18,000\n• Monthly savings: ₹8,400\n• Payback period: 2.1 days\n• Annual ROI: 560%\n• Additional benefit: Compressor life extended 6 months')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  💰 Calculate Payback
                </button>
                {/* <button
                  onClick={() => setShowSpeedOptimizer(true)}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  ⚡ Apply Flow Optimization
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 2: CHILLER FLEET ORCHESTRATION */}
      {activeTab === 'fleet' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Layers className="text-purple-400" size={28} />
          Chiller Fleet Orchestration & Load-Balancing
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Chiller 1 */}
          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-1">Chiller-1 (High Efficiency)</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-green-400 font-semibold">RUNNING</span>
                </div>
              </div>
              <Gauge className="text-green-400" size={32} />
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Load:</span>
                <span className="text-white font-semibold">65%</span>
              </div>
              <div className="flex justify-between">
                <span>COP:</span>
                <span className="text-green-400 font-semibold">4.2</span>
              </div>
              <div className="flex justify-between">
                <span>Power:</span>
                <span className="text-white font-semibold">117 kW</span>
              </div>
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span className="text-white font-semibold">180 RT (max 277 RT)</span>
              </div>
            </div>
            <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: '65%' }} />
            </div>
          </div>

          {/* Chiller 2 */}
          <div className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border border-orange-500/30 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-orange-400 mb-1">Chiller-2 (Older Unit)</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
                  <span className="text-sm text-orange-400 font-semibold">RUNNING (INEFFICIENT)</span>
                </div>
              </div>
              <Gauge className="text-orange-400" size={32} />
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Load:</span>
                <span className="text-white font-semibold">42%</span>
              </div>
              <div className="flex justify-between">
                <span>COP:</span>
                <span className="text-orange-400 font-semibold">4.0 (aging)</span>
              </div>
              <div className="flex justify-between">
                <span>Power:</span>
                <span className="text-white font-semibold">63 kW</span>
              </div>
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span className="text-white font-semibold">105 RT (max 250 RT)</span>
              </div>
            </div>
            <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-orange-500 to-orange-400" style={{ width: '42%' }} />
            </div>
          </div>
        </div>

        {/* Energy Savings Preview */}
        <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700 mb-6">
          <h4 className="font-semibold text-cyan-400 mb-3">Energy Optimization Opportunity</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-slate-400 mb-2">Current Configuration</div>
              <div className="space-y-1 text-sm text-slate-300">
                <p>• Both chillers running (107% redundancy)</p>
                <p>• Total power: 180 kW</p>
                <p>• Combined COP: 4.1</p>
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-400 mb-2">Optimized Configuration</div>
              <div className="space-y-1 text-sm text-green-300">
                <p>• Single high-efficiency chiller at 100% load</p>
                <p>• Total power: 168 kW (-12 kW)</p>
                <p>• COP: 4.35 (+6% efficiency)</p>
                <p className="text-green-400 font-bold">• Savings: ₹8,400/month</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 OPTIMIZATION - Chiller Fleet Staging Opportunity</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> Both chillers running (65% + 42% = 107% redundancy)</p>
                <p><strong>Optimized:</strong> Single high-efficiency chiller running 100% load</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Expected Outcome</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Overall COP: 4.1 → 4.35 (+6%)</li>
                  <li>Energy savings: -12 kW = ₹8,400/month</li>
                  <li>Downtime window: Shut down Chiller-2 for coil cleaning + PM</li>
                  <li>Zero production impact (Chiller-1 can handle peak load of 285 RT)</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-balancing', 'Load balancing applied:\n✓ Chiller-2 gracefully shut down (10 min ramp)\n✓ Chiller-1 ramped to 100% load\n✓ All zone temps stable (<0.5°C drift)\n✓ Energy monitoring active\n\nExpected savings: ₹8,400/month')}
                  disabled={activeAction === 'apply-balancing'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-balancing' ? 'Applying...' : '⚡ Apply Load Balancing'}
                </button>
                <button
                  onClick={() => handleAction('schedule-ch2-pm', 'Chiller-2 maintenance scheduled:\n• Date: Next Sunday\n• Tasks: Coil cleaning, bearing lubrication, refrigerant check\n• Work Order: #WO-6202\n• Duration: 4 hours\n• While Chiller-1 handles load')}
                  disabled={activeAction === 'schedule-ch2-pm'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-ch2-pm' ? 'Scheduling...' : '📅 Schedule Chiller-2 Maintenance'}
                </button>
                <button
                  onClick={() => handleAction('monitor-stability', 'Temperature stability monitoring activated:\n• Tunnel-1: 4.2°C (stable)\n• Cold room: 3.8°C (stable)\n• Dough cooler: 12.5°C (stable)\n• All zones within ±0.3°C tolerance\n✓ Load transfer successful')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor Temp Stability
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 3: SECONDARY PUMP SPEED OPTIMIZATION */}
      {activeTab === 'pump' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Wind className="text-green-400" size={28} />
          Secondary Pump Speed Optimization
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current Pump Speed</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-yellow-400">{pumpSpeed}%</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Flow: {calculateOptimizedFlow(pumpSpeed)} LPM
            </div>
            <div className="text-sm text-slate-300">
              Power: {calculateOptimizedPower(pumpSpeed)} kW
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Suggested Speed</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">94%</span>
            </div>
            <div className="text-sm text-green-300 mt-2">
              Flow: 423 LPM (optimized)
            </div>
            <div className="text-sm text-green-300">
              Power: 20.0 kW (-2 kW)
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">ΔT Improvement</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">9.2°C</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Current ΔT: 8.5°C
            </div>
            <div className="text-sm text-green-300">
              Predicted improvement: +0.7°C
            </div>
          </div>
        </div>

        {/* Pump Speed Slider */}
        <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700 mb-6">
          <h4 className="font-semibold text-white mb-4">Interactive Pump Speed Optimizer</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Pump Speed: {pumpSpeed}%</span>
                <span>Flow: {calculateOptimizedFlow(pumpSpeed)} LPM</span>
                <span>Power: {calculateOptimizedPower(pumpSpeed)} kW</span>
              </div>
              <input
                type="range"
                min="80"
                max="100"
                value={pumpSpeed}
                onChange={(e) => setPumpSpeed(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>80%</span>
                <span>90%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                <div className="text-slate-400 mb-1">Predicted ΔT</div>
                <div className="text-2xl font-bold text-white">{calculateOptimizedDeltaT(pumpSpeed)}°C</div>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                <div className="text-slate-400 mb-1">Energy Savings</div>
                <div className="text-2xl font-bold text-green-400">
                  {((22 - parseFloat(calculateOptimizedPower(pumpSpeed))) * 0.07 * 30).toFixed(0)}₹/mo
                </div>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                <div className="text-slate-400 mb-1">Cavitation Risk</div>
                <div className="text-2xl font-bold text-green-400">
                  {pumpSpeed >= 85 ? 'LOW' : 'MEDIUM'}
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
              <h3 className="text-xl font-bold text-white mb-2">🟢 QUICK WIN - Secondary Pump Speed Reduction</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> Pump running 100% speed (450 LPM) consuming 22 kW</p>
                <p><strong>Optimal:</strong> Reduce to 94% speed (423 LPM) consuming 20 kW</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Why This Works (with guardrails)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Tunnels/coolers demand ~420 LPM avg, current 450 LPM = 7% safety margin</li>
                  <li>Reducing to 423 LPM keeps 0.7% margin (still safe per ASHRAE 90.1)</li>
                  <li>Pump power ∝ flow³, so -7% flow = -19% pump kW (~2 kW savings)</li>
                  <li>Cavitation risk: MINIMAL (ΔT actually improves as flow stabilizes)</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setPumpSpeed(94);
                    handleAction('apply-speed-reduction', 'Pump speed reduced to 94%:\n✓ VFD adjustment completed (30 seconds)\n✓ Flow stabilized at 423 LPM\n✓ Power consumption: 20.0 kW (-2 kW)\n✓ ΔT monitoring: Improved to 9.2°C\n✓ Savings: ₹1,400/month');
                  }}
                  disabled={activeAction === 'apply-speed-reduction'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-speed-reduction' ? 'Applying...' : '⚡ Apply Speed Reduction (94%)'}
                </button>
                <button
                  onClick={() => handleAction('monitor-delta-t', 'ΔT Response Monitoring Active:\n• Baseline ΔT: 8.5°C\n• Post-optimization: 9.2°C (+0.7°C)\n• Flow stabilization: 97% complete\n• Fouling hypothesis: CONFIRMED\n✓ Optimization successful')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor ΔT Response
                </button>
                <button
                  onClick={() => {
                    setPumpSpeed(100);
                    alert('Speed reverted to 100%.\n\nAll zone temperatures stable.\nNo adverse effects detected.\nAuto-rollback successful.');
                  }}
                  className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all"
                >
                  ↩️ Revert if Needed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 4: PREDICTIVE COIL FOULING */}
      {activeTab === 'fouling' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Clock className="text-orange-400" size={28} />
          Predictive Coil Fouling with Cleaning Windows
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Fouling Index</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-yellow-400">{foulingIndex}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Critical Threshold:</span>
              <span className="text-red-400 font-semibold">0.35</span>
            </div>
            <div className="text-xs text-green-400 mt-2">Safe range: &lt;0.3</div>
            <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                style={{ width: `${(foulingIndex / 0.4) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Days to Critical</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-orange-400">18</span>
              <span className="text-slate-400 text-lg mb-2">days</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Forecast based on degradation trend
            </div>
            <div className="text-xs text-orange-400 mt-2">
              Clean before Day 18 to prevent cascade
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Post-Cleaning Index</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">0.05</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Like-new condition after chemical cleaning
            </div>
            <div className="text-xs text-green-400 mt-2">
              ΔT recovery: 8.5°C → 10.2°C
            </div>
          </div>
        </div>

        {/* 72-hour Fouling Forecast */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">18-Day Fouling Forecast (Trend to Critical)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-2 h-32 items-end">
              {Array.from({ length: 19 }).map((_, idx) => {
                const dayFouling = 0.18 + (idx * 0.01);
                const isCritical = dayFouling >= 0.35;
                const color = isCritical ? 'bg-red-500' : dayFouling >= 0.3 ? 'bg-orange-500' : dayFouling >= 0.25 ? 'bg-yellow-500' : 'bg-green-500';
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${(dayFouling / 0.4) * 100}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">D{idx}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {dayFouling.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-slate-400">Today (0.18)</span>
              <span className="text-sm text-orange-400 font-semibold">Critical threshold (0.35) at Day 18</span>
              <span className="text-xs text-red-400">Emergency zone</span>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 PREDICTIVE - Coil Fouling Accelerating (18 Days to Critical)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current fouling index:</strong> {foulingIndex} (normal operation zone)</p>
                <p><strong>Predicted in 18 days:</strong> 0.35 (critical zone, COP drops &gt;10%)</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">If Not Cleaned by Day 18</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>ΔT will drop to 7.2°C (dangerous for downstream equipment)</li>
                  <li>Compressor will work harder (pressure ratio climbs)</li>
                  <li>RUL of compressor reduced by ~3 months</li>
                  <li>Emergency shutdown risk increases to 45%</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Recommended Cleaning Window</h4>
                <div className="space-y-1 text-sm text-slate-300">
                  <p><strong>Date:</strong> Sunday (production off)</p>
                  <p><strong>Duration:</strong> 3 hours</p>
                  <p><strong>Cost:</strong> ₹18k (chemicals + labor)</p>
                  <p><strong>Expected fouling index recovery:</strong> 0.05 (like-new condition)</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('schedule-cleaning-window', 'Cleaning scheduled:\n• Date: Sunday, Dec 15, 2025\n• Time: 06:00-09:00 (production off)\n• Work Order: #WO-6203\n• Duration: 3 hours\n• Cost: ₹18,000\n• Crew: 3 technicians + 1 supervisor\n• Materials: Descaler + biocide ordered')}
                  disabled={activeAction === 'schedule-cleaning-window'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'schedule-cleaning-window' ? 'Scheduling...' : '📅 Schedule Cleaning'}
                </button>
                <button
                  onClick={() => handleAction('reserve-chemicals', 'Chemicals reserved:\n• Descaler: 15L (calcite removal)\n• Biocide: 5L (algae/biofilm)\n• Neutralizer: 10L (pH balance)\n• Supplier: ChemTech Solutions\n• ETA: 1 day\n• Total cost: ₹6,400')}
                  disabled={activeAction === 'reserve-chemicals'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'reserve-chemicals' ? 'Reserving...' : '📦 Reserve Chemicals'}
                </button>
                <button
                  onClick={() => handleAction('set-reminder', 'Reminders set:\n✓ Alert 3 days before (Dec 12): Prep plant notice\n✓ Alert 1 day before (Dec 14): Confirm crew + materials\n✓ Alert morning-of (Dec 15): Final checklist\n✓ Post-cleaning verification: ΔT + fouling retest')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  🔔 Set Reminder
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 5: COLD-ROOM PRE-COOLING ORCHESTRATION */}
      {activeTab === 'precool' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <DollarSign className="text-green-400" size={28} />
          Cold-Room Pre-Cooling for Tariff Arbitrage
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current Cold Room Temp</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-cyan-400">4.2°C</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">4.0°C</span>
            </div>
            <div className="text-xs text-green-400 mt-2">Within tolerance</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Pre-Cool Opportunity</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-blue-400">2.5°C</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              At 06:00 (off-peak)
            </div>
            <div className="text-xs text-blue-400 mt-2">
              Cost: ₹280 (43 kWh @ ₹4.20/kWh)
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Peak Savings</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">₹312</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              Avoid 48 kWh during peak (18:00-22:00)
            </div>
            <div className="text-xs text-green-400 mt-2">
              Net savings: ₹32/day
            </div>
          </div>
        </div>

        {/* 24-Hour Tariff Calendar */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">24-Hour Tariff Calendar with Pre-Cool Strategy</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-1 h-32 items-end mb-4">
              {Array.from({ length: 24 }).map((_, hour) => {
                const isPeak = hour >= 18 && hour <= 21;
                const isPreCool = hour === 6;
                const height = isPeak ? 90 : isPreCool ? 70 : 50;
                const color = isPeak ? 'bg-red-500' : isPreCool ? 'bg-blue-500' : 'bg-green-500';
                const label = isPeak ? 'PEAK' : isPreCool ? 'PRE-COOL' : 'OFF-PEAK';
                return (
                  <div key={hour} className="flex-1 h-full flex flex-col items-center group relative">
                    <div className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`} style={{ height: `${height}%` }} />
                    <div className="text-xs text-slate-400 mt-2">{hour}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {hour}:00 - {label}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded" />
                  <span className="text-slate-400">Off-Peak (₹4.20/kWh)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded" />
                  <span className="text-slate-400">Pre-Cool Window (06:00)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded" />
                  <span className="text-slate-400">Peak (₹6.50/kWh)</span>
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
              <h3 className="text-xl font-bold text-white mb-2">🟢 TARIFF OPTIMIZATION - Pre-Cool for Peak Avoidance</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Peak Tariff Window:</strong> 18:00-22:00 (₹6.50/kWh vs ₹4.20/kWh off-peak)</p>
                <p><strong>Current plan:</strong> Run compressor during peak = ₹312 extra cost today</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Better Plan: Pre-cool during off-peak, coast during peak</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>06:00 (off-peak): Pre-cool to 2.5°C (cost ₹280, uses 43 kWh)</li>
                  <li>18:00-22:00 (peak): Compressor OFF, coasting 2.5°C → 4.5°C (safe range)</li>
                  <li><strong>Net savings:</strong> ₹312 - ₹280 = ₹32/day × 250 days = ₹8k/year</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-precool', 'Pre-cool schedule applied:\n✓ Setpoint adjusted: 4.0°C → 2.5°C at 06:00\n✓ Peak window (18:00-22:00): Compressor OFF\n✓ Auto-revert if temp >4.5°C\n✓ Expected savings: ₹32/day\n\nMonitoring active...')}
                  disabled={activeAction === 'apply-precool'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-precool' ? 'Applying...' : '❄️ Apply Pre-Cool Schedule'}
                </button>
                <button
                  onClick={() => handleAction('verify-capacity', 'Cold-room thermal capacity analysis:\n• Insulation: R-30 (excellent)\n• Thermal mass: 12,500 kg product\n• Heat ingress: 2.5 kW avg\n• Coast duration: 4 hours (2.5°C → 4.5°C)\n✓ Pre-cool strategy is SAFE')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  🔬 Verify Cold-Room Capacity
                </button>
                <button
                  onClick={() => handleAction('monitor-trace', 'Temperature trace monitoring:\n• 06:00: Pre-cool initiated (4.2°C → 2.5°C)\n• 18:00: Peak window start, temp 2.6°C\n• 22:00: Peak window end, temp 4.3°C\n✓ Strategy successful, within safe range')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor Temperature Trace
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 6: REFRIGERANT CHARGE MONITORING */}
      {activeTab === 'refrigerant' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Gauge className="text-orange-400" size={28} />
          Refrigerant Charge & Pressure Ratio Monitoring
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Suction Pressure</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-yellow-400">{suctionPressure}</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-yellow-400">⚠️ +4% vs baseline (2.4 bar)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Discharge Pressure</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">{dischargePressure}</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-green-400">✓ +2.5% vs baseline (15.8 bar)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Pressure Ratio</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-red-400">{(dischargePressure / suctionPressure).toFixed(2)}</span>
            </div>
            <div className="text-xs text-red-400">🔴 HIGH (target 6.0-6.5)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Superheat</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-yellow-400">8°C</span>
            </div>
            <div className="text-xs text-yellow-400">⚠️ Borderline (target 5-8°C)</div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 MEDIUM - Refrigerant Undercharge Suspected (Suction Pressure Low)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current suction:</strong> {suctionPressure} bar (baseline 2.4 bar, +4% drift)</p>
                <p><strong>Pressure ratio:</strong> {(dischargePressure / suctionPressure).toFixed(2)} (target 6.0-6.5, at high end)</p>
                <p><strong>Superheat:</strong> 8°C (target 5-8°C, borderline)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Root Cause Hypothesis</h4>
                <p className="text-sm text-slate-300 mb-2">Small leak in evaporator or suction line (typical in old chillers)</p>
                <p className="text-sm text-slate-300">Estimated annual cost: <span className="text-red-400 font-bold">₹12k/year</span> in extra compressor work</p>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Refrigerant Recharge + Leak Detection</h4>
                <p className="text-sm text-slate-300">Expected Benefit: Pressure ratio drops to 6.2, COP improves 2%, saves ₹280/month</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('schedule-leak-test', 'Leak detection scheduled:\n• Date: Next maintenance window\n• Method: Ultrasonic + UV dye test\n• Work Order: #WO-6204\n• Duration: 2 hours\n• Expected leak location: Evaporator joints\n• Cost: ₹4,500')}
                  disabled={activeAction === 'schedule-leak-test'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'schedule-leak-test' ? 'Scheduling...' : '🔍 Schedule Leak Detection'}
                </button>
                <button
                  onClick={() => handleAction('reserve-refrigerant', 'Refrigerant reserved:\n• Type: R-404A (food-grade)\n• Quantity: TBD after leak test\n• Estimated: 5-8 kg\n• Supplier: CoolGas India\n• Unit cost: ₹500/kg\n• Expected cost: ₹4,000')}
                  disabled={activeAction === 'reserve-refrigerant'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'reserve-refrigerant' ? 'Reserving...' : '📦 Reserve Refrigerant'}
                </button>
                <button
                  onClick={() => handleAction('calculate-service', 'Service cost breakdown:\n• Leak detection: ₹4,500\n• Refrigerant (est): ₹4,000\n• Labor: ₹3,500\n• Total: ₹12,000\n\nMonthly savings: ₹280\nPayback: 1.1 months\nAnnual ROI: 280%')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  💰 Calculate Service Cost
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 7: MONTHLY COOLING COST ATTRIBUTION */}
      {activeTab === 'cost' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <BarChart3 className="text-green-400" size={28} />
          Monthly Cooling Cost Attribution & ROI Dashboard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Daily Cooling Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹2,850</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">₹2,500</span>
              <span className="text-red-400 font-semibold">(+14%)</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Month-to-Date Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹85.5k</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Budget:</span>
              <span className="text-green-400 font-semibold">₹75k</span>
              <span className="text-red-400 font-semibold">(+14%)</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Identified Waste</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-yellow-400">₹19.8k</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              23.2% of monthly budget
            </div>
            <div className="text-xs text-green-400 mt-2">
              Recoverable through optimizations
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Cooling Energy Cost Breakdown by User</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="space-y-3">
              {[
                { user: 'Cold-room pull-down', percent: 45, cost: 1.28, color: 'bg-orange-500' },
                { user: 'Dough conditioning cooler', percent: 30, cost: 0.86, color: 'bg-blue-500' },
                { user: 'Dairy pasteurization PHE', percent: 15, cost: 0.43, color: 'bg-purple-500' },
                { user: 'Lamination chamber pre-cool', percent: 10, cost: 0.29, color: 'bg-cyan-500' }
              ].map((item) => (
                <div key={item.user} className="flex items-center gap-3">
                  <div className="w-48 text-sm text-slate-300">{item.user}</div>
                  <div className="flex-1 h-8 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} flex items-center justify-center text-white text-sm font-semibold`}
                      style={{ width: `${item.percent}%` }}
                    >
                      {item.percent}%
                    </div>
                  </div>
                  <div className="w-24 text-right text-sm text-slate-300">₹{item.cost}k/day</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            <BarChart3 className="text-green-400" size={28} />
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">📊 COOLING COST SUMMARY (Month-to-Date)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Total Chiller Energy Cost:</strong> ₹85,500 (target: ₹75,000, <span className="text-red-400 font-semibold">+14% overspend</span>)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Where's the Overspend Coming From</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>1. Low ΔT syndrome (fouling)</span>
                    <span className="text-red-400 font-bold">₹8.4k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2. Chiller-2 running inefficiently</span>
                    <span className="text-red-400 font-bold">₹6.2k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3. No tariff load-shift</span>
                    <span className="text-red-400 font-bold">₹3.8k/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Pump speed not optimized</span>
                    <span className="text-red-400 font-bold">₹1.4k/month</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-700 font-bold">
                    <span>Total Identified Waste:</span>
                    <span className="text-red-400 text-lg">₹19.8k/month (23.2%)</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-3">If All Fixes Applied</h4>
                <ul className="list-disc ml-6 text-sm text-slate-300 space-y-1">
                  <li>Expected monthly savings: <strong className="text-green-400">₹19,800</strong></li>
                  <li>COP: 4.1 → 4.35 (+6%)</li>
                  <li>Annual savings: <strong className="text-green-400">₹237.6k</strong></li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-all-fixes', 'Comprehensive chiller optimization applied:\n✓ Coil cleaning scheduled (₹18k)\n✓ Chiller-2 staging optimized\n✓ Pump speed reduced to 94%\n✓ Pre-cool schedule activated\n\nTotal investment: ₹32,000\nMonthly savings: ₹19,800\nPayback: 1.6 months\nAnnual ROI: 641%')}
                  disabled={activeAction === 'apply-all-fixes'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-all-fixes' ? 'Applying...' : '⚡ Apply All Recommendations'}
                </button>
                <button
                  onClick={() => handleAction('generate-monthly-report', 'Monthly cooling report generated:\n• Format: PDF (CFO + sustainability dashboard)\n• Cost breakdown by zone\n• Efficiency trends\n• ROI opportunities\n• IPMVP-compliant tracking\n\nReport sent to stakeholders.')}
                  disabled={activeAction === 'generate-monthly-report'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'generate-monthly-report' ? 'Generating...' : '📄 Generate Monthly Report'}
                </button>
                <button
                  onClick={() => handleAction('verify-savings-ipmvp', 'IPMVP Savings Verification:\n• Measurement period: 30 days\n• Baseline: Pre-optimization consumption\n• Post-optimization: Live tracking\n• Audit trail: Auto-documented\n• Compliance: ISO 50001 ready\n✓ Verified savings tracking active')}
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

      {/* Speed Optimizer Modal */}
      {showSpeedOptimizer && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-2xl font-bold text-white">Flow Optimization Simulator</h2>
              <button
                onClick={() => setShowSpeedOptimizer(false)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-6 h-6 text-slate-300" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-slate-300 mb-6">Adjust pump speed to optimize ΔT and reduce energy consumption. Lower speed reduces flow and pump power while improving ΔT by stabilizing flow.</p>
              
              <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700 mb-6">
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-slate-400 mb-2">
                    <span>Pump Speed: {pumpSpeed}%</span>
                  </div>
                  <input
                    type="range"
                    min="85"
                    max="100"
                    value={pumpSpeed}
                    onChange={(e) => setPumpSpeed(Number(e.target.value))}
                    className="w-full h-4 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                    <div className="text-xs text-slate-400 mb-1">Flow Rate</div>
                    <div className="text-xl font-bold text-white">{calculateOptimizedFlow(pumpSpeed)} LPM</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
                    <div className="text-xs text-slate-400 mb-1">Power</div>
                    <div className="text-xl font-bold text-green-400">{calculateOptimizedPower(pumpSpeed)} kW</div>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                    <div className="text-xs text-slate-400 mb-1">Predicted ΔT</div>
                    <div className="text-xl font-bold text-purple-400">{calculateOptimizedDeltaT(pumpSpeed)}°C</div>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="text-sm font-semibold text-green-400 mb-2">Recommendation: 94% Speed</h4>
                <p className="text-xs text-slate-300">
                  Optimal balance between energy savings (-2 kW) and ΔT improvement (+0.7°C) while maintaining adequate safety margin.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-700 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowSpeedOptimizer(false)}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setPumpSpeed(94);
                  setShowSpeedOptimizer(false);
                  handleAction('apply-optimal-speed', 'Optimal pump speed (94%) applied!\n\nFlow optimized, energy reduced, ΔT improved.');
                }}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-colors"
              >
                Apply Optimal (94%)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
