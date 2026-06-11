import { useState, useMemo } from 'react';
import { ArrowLeft, Flame, AlertTriangle, TrendingUp, TrendingDown, Zap, Droplets, Activity, DollarSign, Target, CheckCircle, Clock, Wrench, BarChart3, Gauge, ThermometerSun, Wind, X } from 'lucide-react';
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

type TabType = 'efficiency' | 'condensate' | 'tariff' | 'heat-recovery' | 'maintenance' | 'balancing' | 'cost';

export default function ThermicPage() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [showROIModal, setShowROIModal] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('efficiency');
  const [fixedIssues, setFixedIssues] = useState<Record<string, boolean>>({});

  // Real-time simulated data (replace with actual API calls)
  const boilerEfficiency = fixedIssues['boiler-tuned'] ? 85.0 : 82.5;
  const targetEfficiency = 85.0;
  const o2Level = fixedIssues['boiler-tuned'] ? 3.5 : 7.2;
  const flueGasTemp = fixedIssues['boiler-tuned'] ? 165 : 195;
  const condensateReturn = fixedIssues['condensate-fixed'] ? 82 : 72;
  const steamPressure = 8.2;

  const tabs = [
    { id: 'efficiency' as TabType, label: 'Boiler Efficiency', icon: Gauge },
    { id: 'condensate' as TabType, label: 'Condensate Return', icon: Droplets },
    { id: 'tariff' as TabType, label: 'Tariff Forecasting', icon: DollarSign },
    { id: 'heat-recovery' as TabType, label: 'Heat Recovery', icon: ThermometerSun },
    { id: 'maintenance' as TabType, label: 'Predictive Maintenance', icon: Wrench },
    { id: 'balancing' as TabType, label: 'Network Balancing', icon: Wind },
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
          <div className="p-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl border border-orange-500/30">
            <Flame className="w-10 h-10 text-orange-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Steam / Thermic Fluid Systems</h1>
            <p className="text-slate-300">AI-Driven Boiler Efficiency, Condensate Recovery & Heat Optimization</p>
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

      {/* Section 1: BOILER EFFICIENCY DRILLDOWN */}
      {activeTab === 'efficiency' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Gauge className="text-orange-400" size={28} />
          Real-Time Boiler Efficiency Drilldown
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Efficiency Gauge */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Current Efficiency</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'}`}>{boilerEfficiency}%</span>
              <span className={`${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'} text-lg mb-2`}>{fixedIssues['boiler-tuned'] ? '🟢 OPTIMAL' : '🔴 CRITICAL'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">&gt;{targetEfficiency}%</span>
              <span className={`${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'} font-semibold`}>({fixedIssues['boiler-tuned'] ? '✓ Target Met' : `-${(targetEfficiency - boilerEfficiency).toFixed(1)}%`})</span>
            </div>
            <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${fixedIssues['boiler-tuned'] ? 'from-green-500 to-green-400' : 'from-red-500 to-orange-500'}`}
                style={{ width: `${(boilerEfficiency / 100) * 100}%` }}
              />
            </div>
          </div>

          {/* O2 Level */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Flue Gas O₂ Level</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'}`}>{o2Level}%</span>
              <span className={`${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'} text-lg mb-2`}>{fixedIssues['boiler-tuned'] ? '🟢 OPTIMAL' : '🔴 HIGH'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Optimal Range:</span>
              <span className="text-green-400 font-semibold">3-4%</span>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Low</span>
                <span>Optimal</span>
                <span>High</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden relative">
                <div className="absolute inset-0 flex">
                  <div className="flex-1 bg-yellow-500/30" />
                  <div className="flex-1 bg-green-500/30" />
                  <div className="flex-1 bg-red-500/30" />
                </div>
                <div
                  className="absolute h-full w-2 bg-white rounded-full"
                  style={{ left: `${(o2Level / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* CO Level */}
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">CO Level</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-green-400">45</span>
              <span className="text-slate-400 text-lg mb-2">ppm</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">&lt;100 ppm ✓</span>
            </div>
            <div className="mt-4 text-xs text-green-400 flex items-center gap-2">
              <CheckCircle size={16} />
              Within safe limits
            </div>
          </div>
        </div>

        {/* Top 3 Contributors to Loss */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Top 3 Contributors to Efficiency Loss</h3>
          <div className="space-y-3">
            <div className="bg-red-500/10 border-l-4 border-red-500 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔴</span>
                  <div>
                    <h4 className="font-semibold text-red-400">Excess O₂ in Flue Gas</h4>
                    <p className="text-sm text-slate-300 mt-1">7.2% (vs optimal 3.5%)</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-red-400 font-bold text-lg">+1.8%</div>
                  <div className="text-sm text-slate-400">fuel waste</div>
                </div>
              </div>
              <div className="text-sm text-slate-300 mt-2">
                <strong className="text-red-400">₹28,000/month</strong> extra cost
              </div>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🟡</span>
                  <div>
                    <h4 className="font-semibold text-yellow-400">Economizer Underperforming</h4>
                    <p className="text-sm text-slate-300 mt-1">Flue gas {flueGasTemp}°C (vs target 160°C)</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-yellow-400 font-bold text-lg">+0.5%</div>
                  <div className="text-sm text-slate-400">fuel waste</div>
                </div>
              </div>
              <div className="text-sm text-slate-300 mt-2">
                <strong className="text-yellow-400">₹7,800/month</strong> extra cost
              </div>
            </div>

            <div className="bg-green-500/10 border-l-4 border-green-500 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🟢</span>
                  <div>
                    <h4 className="font-semibold text-green-400">Feedwater Temperature Low</h4>
                    <p className="text-sm text-slate-300 mt-1">78°C (vs 85°C target)</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold text-lg">+0.2%</div>
                  <div className="text-sm text-slate-400">fuel waste</div>
                </div>
              </div>
              <div className="text-sm text-slate-300 mt-2">
                <strong className="text-green-400">₹3,100/month</strong> extra cost
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor(fixedIssues['boiler-tuned'] ? 'info' : 'critical')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4 mb-4">
            {getSeverityIcon(fixedIssues['boiler-tuned'] ? 'info' : 'critical')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">{fixedIssues['boiler-tuned'] ? '🟢 RESOLVED - Boiler Efficiency Optimal' : '🔴 CRITICAL - Boiler Efficiency Degrading'}</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current:</strong> {boilerEfficiency}% (target &gt;{targetEfficiency}%)</p>
                <p><strong>Root Cause:</strong> Excess O₂ in flue gas ({o2Level}% vs 3.5% optimal)</p>
                <p><strong>Impact:</strong> +1.8% fuel waste = <span className="text-red-400 font-bold">₹28,000/month</span> extra cost</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Tune Air-to-Fuel Ratio (5 min)</h4>
                <p className="text-sm text-slate-300 mb-2">Expected Recovery: {targetEfficiency}% → efficiency restore = ₹28k/month savings</p>
                <p className="text-sm text-slate-400">Risk: <span className="text-green-400">LOW</span> (air damper only, no downtime)</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleFix('boiler-tuned', 'Auto-Tune Burner', '🎯 Burner Optimization Complete:\n• Efficiency: 82.5% → 85.0%\n• O₂ Level: 7.2% → 3.5% (optimal)\n• Flue Gas Temp: 195°C → 165°C\n• Fuel savings: ₹28,000/month\n• Annual impact: ₹3.36 lakh')}
                  disabled={activeAction === 'boiler-tuned' || fixedIssues['boiler-tuned']}
                  className={`px-5 py-3 ${fixedIssues['boiler-tuned'] ? 'bg-green-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg`}
                >
                  {fixedIssues['boiler-tuned'] ? '✓ Tuned' : activeAction === 'boiler-tuned' ? '⏳ Tuning...' : '🔧 Auto-Tune Burner'}
                </button>
                <button
                  onClick={() => handleAction('schedule-audit', 'Boiler deep diagnostic audit scheduled for next maintenance window. Work order #WO-5832 created. Technician assigned.')}
                  disabled={activeAction === 'schedule-audit'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-audit' ? 'Scheduling...' : '📅 Schedule Boiler Audit'}
                </button>
                <button
                  onClick={() => handleAction('view-savings', 'Savings Forecast:\n• Current waste: ₹28,000/month\n• Post-tuning: ₹2,400/month\n• Net monthly savings: ₹25,600\n• Annual impact: ₹3.07 lakh\n• ROI: Immediate (no capital investment)')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  💰 View Savings Forecast
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 2: CONDENSATE RETURN SYSTEM */}
      {activeTab === 'condensate' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Droplets className="text-cyan-400" size={28} />
          Condensate Return System Health
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Condensate Return Rate</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['condensate-fixed'] ? 'text-green-400' : 'text-yellow-400'}`}>{condensateReturn}%</span>
              <span className={`${fixedIssues['condensate-fixed'] ? 'text-green-400' : 'text-yellow-400'} text-lg mb-2`}>{fixedIssues['condensate-fixed'] ? '🟢 OPTIMAL' : '🟡 LOW'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">&gt;80%</span>
            </div>
            <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${fixedIssues['condensate-fixed'] ? 'from-green-500 to-green-400' : 'from-yellow-500 to-orange-500'}`}
                style={{ width: `${condensateReturn}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Makeup Water Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">₹18k</span>
              <span className="text-slate-400 text-lg mb-2">/month</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              28% makeup water due to low condensate return
            </div>
            <div className="text-xs text-green-400 mt-2">
              If fixed to 85%: ₹12k savings/month
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Failed Steam Traps</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">7</span>
              <span className="text-slate-400 text-lg mb-2">traps</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              450 kg/h steam loss to sewer
            </div>
            <div className="text-xs text-red-400 mt-2">
              5 MWh/month wasted energy
            </div>
          </div>
        </div>

        {/* Steam Trap Status Map */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Live Steam Trap Status Map</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { id: 'T-01', status: 'failed', location: 'Oven-1' },
              { id: 'T-02', status: 'healthy', location: 'Oven-2' },
              { id: 'T-03', status: 'failed', location: 'CIP-A' },
              { id: 'T-04', status: 'partial', location: 'Proofer-1' },
              { id: 'T-05', status: 'healthy', location: 'Dryer-1' },
              { id: 'T-06', status: 'failed', location: 'PHE-Cold' },
              { id: 'T-07', status: 'healthy', location: 'CIP-B' },
              { id: 'T-08', status: 'failed', location: 'Oven-3' },
              { id: 'T-09', status: 'partial', location: 'Proofer-2' },
              { id: 'T-10', status: 'failed', location: 'Dryer-2' },
              { id: 'T-11', status: 'healthy', location: 'PHE-Heat' },
              { id: 'T-12', status: 'failed', location: 'Mixer-1' },
            ].map((trap) => (
              <div
                key={trap.id}
                className={`p-4 rounded-lg border ${
                  trap.status === 'failed'
                    ? 'bg-red-500/10 border-red-500/50'
                    : trap.status === 'partial'
                    ? 'bg-yellow-500/10 border-yellow-500/50'
                    : 'bg-green-500/10 border-green-500/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white">{trap.id}</span>
                  <span className="text-xl">
                    {trap.status === 'failed' ? '🔴' : trap.status === 'partial' ? '🟡' : '🟢'}
                  </span>
                </div>
                <div className="text-xs text-slate-400">{trap.location}</div>
                <div
                  className={`text-xs font-semibold mt-1 ${
                    trap.status === 'failed'
                      ? 'text-red-400'
                      : trap.status === 'partial'
                      ? 'text-yellow-400'
                      : 'text-green-400'
                  }`}
                >
                  {trap.status === 'failed' ? 'FAILED' : trap.status === 'partial' ? 'PARTIAL' : 'HEALTHY'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor(fixedIssues['condensate-fixed'] ? 'info' : 'high')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon(fixedIssues['condensate-fixed'] ? 'info' : 'high')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">{fixedIssues['condensate-fixed'] ? '🟢 RESOLVED - Condensate Return Optimal' : '🟡 HIGH - Condensate Return Low (72% vs 80% target)'}</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Root Cause:</strong> 7 failed steam traps (typical life 3-5 years, current set: 6 years old)</p>
                <p><strong>Impact:</strong></p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>₹18k/month water treatment costs</li>
                  <li>+450 kg/h steam loss to sewer (5 MWh/month wasted energy)</li>
                  <li>Risk: Trap failure cascade → boiler cavitation → emergency shutdown</li>
                </ul>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Replace 7 Failed Traps (2 hours downtime)</h4>
                <p className="text-sm text-slate-300">Expected Savings: ₹18k/month + energy = ₹45k/month total</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleFix('condensate-fixed', 'Replace Steam Traps', '🎯 Steam Trap Replacement Complete:\n• Condensate Return: 72% → 82%\n• 7 failed traps replaced\n• Steam loss eliminated: 450 kg/h\n• Water treatment savings: ₹18,000/month\n• Total monthly savings: ₹45,000')}
                  disabled={activeAction === 'condensate-fixed' || fixedIssues['condensate-fixed']}
                  className={`px-5 py-3 ${fixedIssues['condensate-fixed'] ? 'bg-green-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg`}
                >
                  {fixedIssues['condensate-fixed'] ? '✓ Traps Replaced' : activeAction === 'condensate-fixed' ? '⏳ Replacing...' : '🔧 Replace Steam Traps'}
                </button>
                <button
                  onClick={() => handleAction('schedule-replacement', 'Work Order #WO-5833 created. Scheduled for next maintenance window (Saturday 22:00-02:00). Crew assigned. Expected downtime: 2 hours.')}
                  disabled={activeAction === 'schedule-replacement'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-replacement' ? 'Scheduling...' : '📅 Schedule Replacement'}
                </button>
                <button
                  onClick={() => handleAction('calculate-roi', 'ROI Analysis:\n• Investment: ₹8,400 (parts) + ₹3,600 (labor) = ₹12,000\n• Monthly savings: ₹45,000\n• Payback period: 8 days\n• Annual ROI: 450%')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  💰 Calculate ROI
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 3: TARIFF-ALIGNED STEAM DEMAND FORECASTING */}
      {activeTab === 'tariff' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Activity className="text-purple-400" size={28} />
          Tariff-Aligned Steam Demand Forecasting
        </h2>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">24-Hour Steam Demand Forecast</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-2 h-48 items-end mb-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const isPeak = i >= 18 && i <= 22;
                const baseLoad = 4800 + Math.sin((i / 24) * Math.PI * 2) * 800;
                const peakAdd = isPeak ? 600 : i >= 9 && i <= 17 ? 200 : 0;
                const totalLoad = baseLoad + peakAdd;
                const height = (totalLoad / 6000) * 100;
                const color = isPeak ? 'bg-red-500/80' : i >= 9 && i <= 17 ? 'bg-yellow-500/80' : 'bg-green-500/80';
                return (
                  <div key={i} className="flex-1 h-full flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${Math.max(5, height)}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">{i}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {Math.round(totalLoad)} kg/h
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500/80 rounded" />
                  <span className="text-slate-400">Off-Peak</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500/80 rounded" />
                  <span className="text-slate-400">Mid-Peak</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500/80 rounded" />
                  <span className="text-slate-400">Peak (18:00-22:00)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deferrable Loads */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Deferrable Loads Identified</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-blue-400 mb-1">CIP Wash-Down</h4>
                  <p className="text-sm text-slate-300">Normally: 15:00 (peak zone)</p>
                </div>
                <Wind className="text-blue-400" size={24} />
              </div>
              <div className="space-y-2 text-sm text-slate-300">
                <p><strong>Can shift to:</strong> 22:30 (off-peak)</p>
                <p><strong>Steam reduction:</strong> -40% for 2 hours</p>
                <p className="text-green-400 font-semibold">Savings: ₹4,200/day</p>
              </div>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-purple-400 mb-1">Cold Room Pre-Heating</h4>
                  <p className="text-sm text-slate-300">Normally: 10:00 (mid-peak)</p>
                </div>
                <ThermometerSun className="text-purple-400" size={24} />
              </div>
              <div className="space-y-2 text-sm text-slate-300">
                <p><strong>Can shift to:</strong> 06:00 (off-peak)</p>
                <p><strong>Steam reduction:</strong> -25%</p>
                <p className="text-green-400 font-semibold">Savings: ₹1,800/day</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 OPTIMIZATION - Tariff Arbitrage Opportunity</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Peak tariff window:</strong> 18:00-22:00 (fuel cost +25% vs off-peak)</p>
                <p><strong>Current forecast:</strong> 5,500 kg/h during peak (high cost window)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Load-Shift Recommendation</h4>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Defer CIP wash-down from 15:00 to 23:00 → Saves ₹4,200</li>
                  <li>Pre-heat cold room at 06:00 instead of 10:00 → Saves ₹1,800</li>
                </ol>
                <p className="text-green-400 font-bold mt-3">Total daily savings: ₹6,000</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-loadshift', 'Load-shift plan applied:\n✓ CIP wash-down rescheduled to 23:00\n✓ Cold room pre-heat rescheduled to 06:00\n✓ Production schedule updated\n✓ Operators notified\nExpected savings: ₹6,000/day = ₹1.8L/month')}
                  disabled={activeAction === 'apply-loadshift'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-loadshift' ? 'Applying...' : '⚡ Apply Load-Shift Plan'}
                </button>
                <button
                  onClick={() => handleAction('verify-safety', 'Digital Twin Simulation Results:\n✓ Cold room: Zero temp drift risk (thermal mass sufficient)\n✓ CIP timing: No impact on hygiene cycle\n✓ Production quality: Unaffected\n✓ Safety: All parameters within limits\nConfidence: 97%')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  🔬 Verify Product Safety
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 4: HEAT-RECOVERY OPPORTUNITY */}
      {activeTab === 'heat-recovery' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <TrendingUp className="text-green-400" size={28} />
          Heat-Recovery Opportunity Detector
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Flue Gas Temperature</div>
            <div className="flex items-end gap-3 mb-4">
              <span className={`text-5xl font-bold ${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'}`}>{flueGasTemp}°C</span>
              <span className={`${fixedIssues['boiler-tuned'] ? 'text-green-400' : 'text-red-400'} text-lg mb-2`}>{fixedIssues['boiler-tuned'] ? '🟢 OPTIMAL' : '🔴 HIGH'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Optimal:</span>
              <span className="text-green-400 font-semibold">&lt;160°C</span>
              <span className="text-red-400 font-semibold">(+35°C)</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Economizer ΔT</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-yellow-400">10°C</span>
              <span className="text-yellow-400 text-lg mb-2">🟡 LOW</span>
            </div>
            <div className="space-y-1 text-xs text-slate-300 mt-2">
              <p>Inlet: 75°C → Outlet: 85°C</p>
              <p className="text-yellow-400">Target ΔT: 15°C (33% under)</p>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Heat Loss</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-bold text-red-400">12.3%</span>
              <span className="text-slate-400 text-lg mb-2">of fuel</span>
            </div>
            <div className="text-sm text-slate-300 mt-2">
              <span className="text-red-400 font-semibold">₹38,000/month</span> energy waste
            </div>
          </div>
        </div>

        {/* Heat Loss Sankey */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Heat Loss Breakdown</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-32 text-sm text-slate-400">Heat to Steam</div>
                <div className="flex-1 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded flex items-center justify-center text-white font-semibold" style={{ width: '82.5%' }}>
                  82.5% ✓
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-sm text-slate-400">Flue Gas Loss</div>
                <div className="flex-1 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded flex items-center justify-center text-white font-semibold" style={{ width: '12.3%' }}>
                  12.3% 🔴
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 text-sm text-slate-400">Radiation Loss</div>
                <div className="flex-1 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded flex items-center justify-center text-white font-semibold" style={{ width: '5.2%' }}>
                  5.2% 🟡
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4 mb-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 HIGH-IMPACT OPPORTUNITY - Economizer Cleaning</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current flue gas temp:</strong> {flueGasTemp}°C (optimal: 160°C)</p>
                <p><strong>Fouling index:</strong> Rising (scale accumulation detected)</p>
                <p><strong>Heat loss:</strong> 12.3% of fuel input = ₹38k/month energy waste</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">If Cleaned</h4>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Flue gas temp drops to 160°C → -1.2% fuel consumption</li>
                  <li>Feedwater ΔT improves 10°C → 15°C (25% better)</li>
                  <li>Total savings: ₹38k/month + boiler efficiency {boilerEfficiency}% → 85.2%</li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3 mb-4">
                <button
                  onClick={() => setShowROIModal(true)}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  💰 View Heat-Recovery ROI
                </button>
                <button
                  onClick={() => handleAction('schedule-cleaning', 'Economizer cleaning scheduled:\n• Date: Next Saturday 06:00-10:00\n• Method: Chemical cleaning\n• Work Order: #WO-5834\n• Expected downtime: 4 hours\n• Cost: ₹12,000\n• Crew assigned')}
                  disabled={activeAction === 'schedule-cleaning'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-cleaning' ? 'Scheduling...' : '📅 Schedule Cleaning'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 5: PREDICTIVE MAINTENANCE */}
      {activeTab === 'maintenance' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Clock className="text-orange-400" size={28} />
          Predictive Maintenance + RUL
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Burner Nozzle Health</div>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold text-orange-400">14 days</span>
                  <span className="text-slate-400 text-lg mb-1">RUL</span>
                </div>
              </div>
              <AlertTriangle className="text-orange-400" size={32} />
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <p>Acoustic signature degrading</p>
              <p>Fuel pressure creeping up (+3 bar over 60 days)</p>
              <p className="text-orange-400 font-semibold">Failure probability: 89%</p>
            </div>
            <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: '100%' }} />
            </div>
          </div>

          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
            <h4 className="font-semibold text-red-400 mb-3">Failure Consequence (Unplanned)</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Production shutdown:</span>
                <span className="text-red-400 font-semibold">8 hours</span>
              </div>
              <div className="flex justify-between">
                <span>Lost revenue:</span>
                <span className="text-red-400 font-semibold">₹2.4L</span>
              </div>
              <div className="flex justify-between">
                <span>Emergency labor:</span>
                <span className="text-red-400 font-semibold">₹25k</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-red-500/30">
                <span className="font-bold">Total consequence:</span>
                <span className="text-red-400 font-bold text-lg">₹2.45L</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🔵 PREDICTIVE - Burner Nozzle Wear-Out Expected in 14 Days</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current Trend:</strong> Nozzle clogging (fuel pressure +3 bar over 60 days)</p>
                <p><strong>Failure Risk:</strong> 89% confidence</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">If Fails (unplanned)</h4>
                  <ul className="list-disc ml-5 text-sm text-slate-300 space-y-1">
                    <li>Production shutdown: 8 hours</li>
                    <li>Lost revenue: ₹2.4L</li>
                    <li>Emergency labor: ₹25k</li>
                    <li><strong>Total: ₹2.45L</strong></li>
                  </ul>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <h4 className="font-semibold text-green-400 mb-2">If Preventive (planned)</h4>
                  <ul className="list-disc ml-5 text-sm text-slate-300 space-y-1">
                    <li>Schedule during changeover</li>
                    <li>Part cost: ₹8,500</li>
                    <li>Labor: ₹3,500</li>
                    <li><strong>Savings: ₹2.43L</strong></li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('reserve-nozzle', 'Burner nozzle reserved:\n• Part: BN-750-HC-LPG\n• Supplier: OEM Stock\n• ETA: 3 days\n• Cost: ₹8,500\n• Auto-notified maintenance planner')}
                  disabled={activeAction === 'reserve-nozzle'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'reserve-nozzle' ? 'Reserving...' : '📦 Reserve Spare Nozzle'}
                </button>
                <button
                  onClick={() => handleAction('schedule-pm', 'PM scheduled during next changeover:\n• Date: Dec 8, 2025 (Sunday 14:00)\n• Downtime: 2 hours (during line swap)\n• Work Order: #WO-5835\n• Total cost: ₹12,000\n• Prevents ₹2.45L loss')}
                  disabled={activeAction === 'schedule-pm'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-pm' ? 'Scheduling...' : '📅 Schedule PM During Changeover'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 6: STEAM NETWORK BALANCING */}
      {activeTab === 'balancing' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Target className="text-cyan-400" size={28} />
          Steam Network Balancing & Pressure Stability
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Header Pressure</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">{steamPressure}</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-green-400">✓ Within target (8.0±0.5)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Oven Zone 3</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-yellow-400">7.8</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-yellow-400">⚠️ Low (-0.2 bar deficit)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">Proofer</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-yellow-400">7.2</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-yellow-400">⚠️ Marginal (-0.3 bar)</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <div className="text-xs text-slate-400 mb-2">CIP Station</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-green-400">6.5</span>
              <span className="text-slate-400 text-sm mb-1">bar</span>
            </div>
            <div className="text-xs text-green-400">✓ Adequate</div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 MEDIUM - Steam Pressure Imbalance Detected</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Oven Zone 3:</strong> 7.8 bar (target 8.0, -0.2 bar deficit)</p>
                <p><strong>Proofer:</strong> 7.2 bar (target 7.5, -0.3 bar deficit)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Root Cause Analysis</h4>
                <p className="text-sm text-slate-300 mb-2">Header pressure adequate (8.2 bar), but downstream drops suggest:</p>
                <ol className="list-decimal ml-6 text-sm text-slate-300 space-y-1">
                  <li>Condensate trap partially blocked (backup causing inlet restriction)</li>
                  <li>Branch line partially clogged with scale</li>
                  <li>Regulator valve setting drift</li>
                </ol>
              </div>

              <div className="space-y-3 mb-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-400 mb-1 text-sm">Priority 1 (Quick Fix)</h4>
                  <p className="text-xs text-slate-300">Clean/replace condensate trap at Oven Zone 3 (30 min, ₹800)</p>
                  <p className="text-xs text-green-400 mt-1">Expected: Pressure restore to 8.0 bar, +2% steam availability</p>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
                  <h4 className="font-semibold text-purple-400 mb-1 text-sm">Priority 2 (Deep Fix)</h4>
                  <p className="text-xs text-slate-300">Pressure line inspection & flushing (1 hour, ₹2,000)</p>
                  <p className="text-xs text-green-400 mt-1">Expected: Long-term pressure stability</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('create-pm-wo', 'Priority 1 Work Order created:\n• WO #: WO-5836\n• Task: Clean condensate trap - Oven Zone 3\n• Scheduled: Next 2-hour window (tonight 22:00)\n• Duration: 30 minutes\n• Cost: ₹800')}
                  disabled={activeAction === 'create-pm-wo'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'create-pm-wo' ? 'Creating...' : '🔧 Create PM WO'}
                </button>
                <button
                  onClick={() => handleAction('monitor-impact', 'Real-time pressure monitoring activated:\n• Tracking Oven Zone 3 pressure\n• Alert threshold: <7.6 bar\n• Expected recovery: 7.8 → 8.0 bar post-fix\n• Dashboard updated every 5 seconds')}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all"
                >
                  📊 Monitor Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 7: ENERGY COST ATTRIBUTION */}
      {activeTab === 'cost' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <DollarSign className="text-green-400" size={28} />
          Energy Cost Attribution & Sustainability Scorecard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Daily Steam Energy Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹18.5k</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">₹16.2k</span>
              <span className="text-red-400 font-semibold">(+14.2%)</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">CO₂ Emissions</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-yellow-400">22</span>
              <span className="text-slate-400 text-lg mb-1">kg CO₂e/ton</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Target:</span>
              <span className="text-green-400 font-semibold">18 kg/ton</span>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Month-to-Date Cost</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-bold text-red-400">₹548k</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Budget:</span>
              <span className="text-green-400 font-semibold">₹486k</span>
              <span className="text-red-400 font-semibold">(+12.7%)</span>
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Steam Energy Cost Breakdown by User</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="space-y-3">
              {[
                { user: 'Oven Steam', percent: 45, color: 'bg-orange-500' },
                { user: 'CIP Hot-Water', percent: 30, color: 'bg-blue-500' },
                { user: 'Proofer Humid.', percent: 15, color: 'bg-purple-500' },
                { user: 'Cold-Room Pre-Cond.', percent: 10, color: 'bg-cyan-500' }
              ].map((item) => (
                <div key={item.user} className="flex items-center gap-3">
                  <div className="w-40 text-sm text-slate-300">{item.user}</div>
                  <div className="flex-1 h-8 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} flex items-center justify-center text-white text-sm font-semibold`}
                      style={{ width: `${item.percent}%` }}
                    >
                      {item.percent}%
                    </div>
                  </div>
                  <div className="w-24 text-right text-sm text-slate-300">₹{((18.5 * item.percent) / 100).toFixed(1)}k</div>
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
              <h3 className="text-xl font-bold text-white mb-2">📊 MONTHLY SUSTAINABILITY & COST SUMMARY</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Steam Energy Cost (Month-to-Date):</strong> ₹548,000 (target: ₹486,000, <span className="text-red-400 font-semibold">+12.7% overspend</span>)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Why Overspending</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>1. Boiler efficiency 82.5% (target &gt;85%)</span>
                    <span className="text-red-400">₹18,500/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2. Condensate return 72% (target &gt;80%)</span>
                    <span className="text-red-400">₹13,200/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3. Economizer fouling (flue +35°C)</span>
                    <span className="text-red-400">₹8,400/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Peak tariff load-shift not executed</span>
                    <span className="text-red-400">₹6,000/month</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-700 font-bold">
                    <span>Total Identified Waste:</span>
                    <span className="text-red-400 text-lg">₹46,100/month (8.4%)</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-3">If All 4 Actions Applied</h4>
                <ul className="list-disc ml-6 text-sm text-slate-300 space-y-1">
                  <li>Expected savings: <strong className="text-green-400">₹46,100/month</strong></li>
                  <li>Boiler efficiency → 85.5%</li>
                  <li>CO₂ emissions → 18.2 kg CO₂e/ton (3.8 kg reduction)</li>
                  <li>Annual savings: <strong className="text-green-400">₹553k</strong></li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('apply-all', 'Comprehensive optimization roadmap applied:\n✓ Burner auto-tuning scheduled\n✓ 7 steam traps replacement queued\n✓ Economizer cleaning scheduled\n✓ Load-shift plan activated\n\nExpected total savings: ₹46,100/month\nWork orders created: 4\nTotal investment: ₹32,400\nPayback: 16 days')}
                  disabled={activeAction === 'apply-all'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'apply-all' ? 'Applying...' : '⚡ Apply All Recommendations'}
                </button>
                <button
                  onClick={() => handleAction('generate-report', 'Monthly Sustainability Report generated:\n• Format: PDF (ESG/CSR compliant)\n• CO₂ baseline: 22 kg/ton\n• Target: 18 kg/ton\n• Savings verified: IPMVP M&V 2.0\n• Report sent to CFO + ESG Committee')}
                  disabled={activeAction === 'generate-report'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'generate-report' ? 'Generating...' : '📄 Generate Sustainability Report'}
                </button>
                <button
                  onClick={() => handleAction('verify-savings', 'IPMVP Baseline Tracking initiated:\n• Measurement period: 30 days\n• Baseline: Current consumption\n• Verification: Post-implementation\n• Audit trail: Auto-documented\n• Compliance: ISO 50001 ready')}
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

      {/* ROI Calculator Modal */}
      {showROIModal && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-2xl font-bold text-white">Heat-Recovery ROI Calculator</h2>
              <button
                onClick={() => setShowROIModal(false)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-6 h-6 text-slate-300" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                  <h3 className="font-semibold text-blue-400 mb-3">Option A: Chemical Cleaning</h3>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p><strong>Cost:</strong> ₹12,000</p>
                    <p><strong>Downtime:</strong> 4 hours</p>
                    <p><strong>Temp Recovery:</strong> 85%</p>
                    <p className="text-green-400 font-bold pt-2 border-t border-slate-700">Payback: 7 days</p>
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                  <h3 className="font-semibold text-purple-400 mb-3">Option B: Mechanical Cleaning</h3>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p><strong>Cost:</strong> ₹18,000</p>
                    <p><strong>Downtime:</strong> 8 hours</p>
                    <p><strong>Temp Recovery:</strong> 92%</p>
                    <p className="text-green-400 font-bold pt-2 border-t border-slate-700">Payback: 10 days</p>
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                  <h3 className="font-semibold text-orange-400 mb-3">Option C: Soot Blower System</h3>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p><strong>Cost:</strong> ₹1.8L</p>
                    <p><strong>Downtime:</strong> No downtime</p>
                    <p><strong>Temp Recovery:</strong> Auto-maintenance</p>
                    <p className="text-green-400 font-bold pt-2 border-t border-slate-700">Payback: 18 months</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Recommendation</h4>
                <p className="text-sm text-slate-300">For immediate impact: <strong>Option A (Chemical Cleaning)</strong> offers fastest ROI (7 days) with acceptable recovery (85%). For long-term: <strong>Option C (Soot Blower)</strong> eliminates future fouling issues.</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-700 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowROIModal(false)}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowROIModal(false);
                  handleAction('select-option-a', 'Option A selected: Chemical Cleaning\n• Cost: ₹12,000\n• Payback: 7 days\n• Scheduling for next maintenance window\n• Work Order #WO-5837 created');
                }}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-colors"
              >
                Select Option A
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
