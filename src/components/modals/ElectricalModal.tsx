import { useState } from 'react';
import { X, TrendingUp, Brain, Link, BarChart3, AlertTriangle } from 'lucide-react';

interface ElectricalModalProps {
  onClose: () => void;
}

export default function ElectricalModal({ onClose }: ElectricalModalProps) {
  const [activeTab, setActiveTab] = useState('monitoring');

  const tabs = [
    { id: 'monitoring', label: 'Real-Time Monitoring', icon: BarChart3 },
    { id: 'kpi', label: 'KPIs', icon: TrendingUp },
    { id: 'advisory', label: 'AI Advisory', icon: Brain },
    { id: 'integration', label: 'Integration Points', icon: Link },
  ];

  const kpis = [
    { label: 'SEC (Specific Energy Consumption)', target: '2.5 kWh/kg', current: '2.9 kWh/kg', status: 'HIGH', impact: '+16% vs target, oven Z3 inefficiency driving', color: 'yellow' },
    { label: 'Peak kVA Demand', target: '1,200 kVA', current: '1,245 kVA', status: 'CRITICAL', impact: 'Exceeded limit, demand charge surcharge applied', color: 'red' },
    { label: 'Power Factor (PF)', target: '>0.95', current: '0.92', status: 'LOW', impact: 'Penalty zone, ₹12k/month extra charges', color: 'yellow' },
    { label: 'THD (Total Harmonic Distortion)', target: '<5%', current: '4.2%', status: 'OK', impact: 'Within IEEE 519 limits', color: 'green' },
    { label: 'Energy Cost/ton', target: '₹250/ton', current: '₹285/ton', status: 'HIGH', impact: '+14% vs target, peak avoidance needed', color: 'red' },
    { label: 'Today\'s kWh', target: '2,500 kWh', current: '2,847 kWh', status: 'HIGH', impact: 'Exceeding forecast by 13.9%', color: 'yellow' },
  ];

  const advisories = [
    {
      priority: 'CRITICAL',
      title: 'Peak Demand Exceeded',
      message: '1,245 kVA drawn at 14:32 (limit: 1,200 kVA). Demand charge penalty: ₹8,500 this month.',
      actions: ['Defer Non-Critical Loads', 'Schedule Maintenance at Off-Peak'],
      color: 'red'
    },
    {
      priority: 'HIGH',
      title: 'POWER FACTOR LOW',
      message: 'PF 0.92 for 2 hours (target >0.95). Penalty accruing: ₹12,000/month. Root cause: Oven motors (inductive load).',
      actions: ['Install APFC Capacitor Bank', 'Expected ROI: 18 months'],
      color: 'yellow'
    },
    {
      priority: 'OPTIMIZATION',
      title: 'OPTIMIZATION OPPORTUNITY',
      message: 'Peak tariff (₹6.50/kWh) starts in 45 minutes. Deferrable loads identified: Compressor #3 startup (300 kW), Cold Room pre-cooling (180 kW).',
      actions: ['Reschedule to Off-Peak', 'Savings: ₹2,400/day'],
      color: 'green'
    },
    {
      priority: 'PREDICTIVE',
      title: 'Peak kVA Spike Expected',
      message: 'Historical pattern: Tomorrow 10:00-12:00 peak kVA spike expected (bakery line + chiller startup).',
      actions: ['Pre-Cool Cold Rooms Tonight', 'Stagger Equipment Starts by 15 min'],
      color: 'blue'
    },
  ];

  const integrations = [
    { system: 'ERP', purpose: 'Production schedule sync for demand forecasting' },
    { system: 'SCADA', purpose: 'Real-time equipment status (on/off, kW draw)' },
    { system: 'Utility Billing System', purpose: 'Automatic invoice reconciliation, penalty alerts' },
    { system: 'APFC Panel', purpose: 'Capacitor bank control for power factor correction' },
  ];

  const getStatusColor = (color: string) => {
    switch (color) {
      case 'red': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'yellow': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'green': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'blue': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-2xl border border-blue-500/30 w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-blue-500/20">
          <h2 className="text-2xl font-semibold text-blue-400">Electrical Network & Power Quality</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex border-b border-blue-500/20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white border-b-2 border-blue-400'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'monitoring' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">24-Hour SEC Profile</h4>
                  <div className="h-40 flex items-center justify-center text-slate-400">
                    <BarChart3 size={48} className="opacity-50" />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Overlays production schedule + tariff zones</p>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">Power Factor Trend</h4>
                  <div className="text-center py-8">
                    <div className="text-5xl font-bold text-yellow-400">0.92</div>
                    <div className="text-sm text-slate-400 mt-2">Live PF (updates every 5 sec)</div>
                  </div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">Harmonic Spectrum</h4>
                  <div className="h-40 flex items-center justify-center text-slate-400">
                    <BarChart3 size={48} className="opacity-50" />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">THD breakdown by frequency</p>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">Demand Forecast vs Actual</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Forecast:</span>
                      <span className="text-green-400">1,180 kVA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Actual:</span>
                      <span className="text-red-400">1,245 kVA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Variance:</span>
                      <span className="text-yellow-400">+5.5%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'kpi' && (
            <div className="space-y-4">
              {kpis.map((kpi, index) => (
                <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-white">{kpi.label}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(kpi.color)}`}>
                      {kpi.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div>
                      <div className="text-xs text-slate-400">Target</div>
                      <div className="text-lg font-semibold text-slate-200">{kpi.target}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Current</div>
                      <div className="text-lg font-semibold text-white">{kpi.current}</div>
                    </div>
                  </div>
                  <div className="text-sm text-slate-300">{kpi.impact}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'advisory' && (
            <div className="space-y-4">
              {advisories.map((advisory, index) => (
                <div key={index} className={`rounded-lg p-4 border-l-4 ${
                  advisory.color === 'red' ? 'bg-red-500/10 border-red-500' :
                  advisory.color === 'yellow' ? 'bg-yellow-500/10 border-yellow-500' :
                  advisory.color === 'green' ? 'bg-green-500/10 border-green-500' :
                  'bg-blue-500/10 border-blue-500'
                }`}>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={
                      advisory.color === 'red' ? 'text-red-400' :
                      advisory.color === 'yellow' ? 'text-yellow-400' :
                      advisory.color === 'green' ? 'text-green-400' :
                      'text-blue-400'
                    } size={20} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          advisory.color === 'red' ? 'bg-red-600 text-white' :
                          advisory.color === 'yellow' ? 'bg-yellow-600 text-white' :
                          advisory.color === 'green' ? 'bg-green-600 text-white' :
                          'bg-blue-600 text-white'
                        }`}>
                          {advisory.priority}
                        </span>
                        <h4 className="font-semibold text-white">{advisory.title}</h4>
                      </div>
                      <p className="text-sm text-slate-300 mb-3">{advisory.message}</p>
                      <div className="flex flex-wrap gap-2">
                        {advisory.actions.map((action, idx) => (
                          <button
                            key={idx}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'integration' && (
            <div className="space-y-4">
              {integrations.map((integration, index) => (
                <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <div className="flex items-center gap-3">
                    <Link className="text-blue-400" size={20} />
                    <div>
                      <h4 className="font-semibold text-white">{integration.system}</h4>
                      <p className="text-sm text-slate-300">{integration.purpose}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <h4 className="font-semibold text-blue-400 mb-2">Integration Status</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Active Connections</div>
                    <div className="text-2xl font-bold text-green-400">4/4</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Data Sync Status</div>
                    <div className="text-2xl font-bold text-green-400">✓ OK</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
