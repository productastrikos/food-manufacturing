import { useState } from 'react';
import { ArrowLeft, Shield, AlertTriangle, Activity, Clock, Users, TrendingUp, BarChart3, CheckCircle, AlertOctagon, Zap, FileText, Eye, Radio, ThermometerSun, Wrench, MapPin, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Detector {
  id: string;
  zone: string;
  status: 'online' | 'offline';
  lastTest: string;
}

interface Permit {
  id: string;
  type: 'Hot Work' | 'Electrical Isolation' | 'Confined Space';
  location: string;
  validFrom: string;
  validTo: string;
  status: 'active' | 'expired' | 'expiring-soon';
  riskScore: number;
  personnel: string[];
}

interface Incident {
  id: string;
  type: 'Near-Miss' | 'Minor' | 'Serious';
  description: string;
  reportedAt: string;
  status: 'Open' | 'RCA In Progress' | 'Closed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  rcaProgress: number;
}

type TabType = 'fire-system' | 'permit' | 'loto' | 'evacuation' | 'ergonomics' | 'incident' | 'scorecard';

export default function FireSafety() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [selectedPermit, setSelectedPermit] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('fire-system');
  const [fixedIssues, setFixedIssues] = useState<Record<string, boolean>>({});

  const tabs = [
    { id: 'fire-system' as TabType, label: 'Fire System Health', icon: Shield },
    { id: 'permit' as TabType, label: 'Permit-to-Work', icon: FileText },
    { id: 'loto' as TabType, label: 'LOTO Interlocking', icon: Wrench },
    { id: 'evacuation' as TabType, label: 'Evacuation Drill', icon: Bell },
    { id: 'ergonomics' as TabType, label: 'Ergonomics & Fatigue', icon: Activity },
    { id: 'incident' as TabType, label: 'Incident Reporting', icon: AlertOctagon },
    { id: 'scorecard' as TabType, label: 'Safety Scorecard', icon: BarChart3 }
  ];

  // Real-time simulated data
  const hydrantPressure = 7.5;
  const detectorCount = { active: fixedIssues['detector-fixed'] ? 16 : 15, total: 16 };
  const lastPumpTest = 3;
  const nextPumpTest = 4;
  const lastDrill = 45;
  const nextDrill = 15;
  const shiftFatigue = fixedIssues['fatigue-reduced'] ? 0.18 : 0.32;
  const trir = 0.8;
  const ltir = 0.4;
  const daysWithoutLTI = 15;

  const detectors: Detector[] = [
    { id: 'SD-7', zone: 'Oven Zone-3', status: 'offline', lastTest: '6 hours ago' },
    { id: 'SD-001', zone: 'Packing Line-1', status: 'online', lastTest: '2 days ago' },
    { id: 'SD-045', zone: 'Warehouse A', status: 'online', lastTest: '1 day ago' }
  ];

  const permits: Permit[] = [
    {
      id: 'PTW-2024-089',
      type: 'Hot Work',
      location: 'Oven Z3 Service Area',
      validFrom: '14:00',
      validTo: '16:00',
      status: 'expiring-soon',
      riskScore: 18,
      personnel: ['Raj Kumar', 'Amit Singh']
    },
    {
      id: 'PTW-2024-088',
      type: 'Electrical Isolation',
      location: 'VFD Room',
      validFrom: '10:00',
      validTo: '12:00',
      status: 'expired',
      riskScore: 25,
      personnel: ['Raj Kumar']
    }
  ];

  const incidents: Incident[] = [
    {
      id: '2024-0045',
      type: 'Near-Miss',
      description: 'Forklift-pedestrian close-call in yard area',
      reportedAt: '2 hours ago',
      status: 'RCA In Progress',
      severity: 'medium',
      rcaProgress: 60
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
      alert(`✅ ${actionLabel} completed successfully!\n\n${details}\n\nStatus: ✓ Issue Resolved - System safe and compliant`);
      setActiveAction(null);
    }, 2000);
  };

  const getRiskColor = (score: number) => {
    if (score <= 35) return 'text-green-400 bg-green-500/20 border-green-500/40';
    if (score <= 70) return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/40';
    return 'text-red-400 bg-red-500/20 border-red-500/40';
  };

  const getRiskLabel = (score: number) => {
    if (score <= 35) return 'LOW';
    if (score <= 70) return 'MEDIUM';
    return 'HIGH';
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
          <div className="p-4 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl border border-red-500/30">
            <Shield className="w-10 h-10 text-red-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Fire Safety & EHS Management</h1>
            <p className="text-slate-300">Real-Time Fire System Health, PTW Orchestration & Proactive Safety Guardian</p>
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

      {/* Section 1: LIVE FIRE SYSTEM HEALTH */}
      {activeTab === 'fire-system' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-red-500/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Shield className="text-white" size={28} />
          Live Fire System Health with Pump Test Automation
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          {/* Hydrant Pressure - Tall */}
          <div className="lg:row-span-2 bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-xl p-6 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-3">Hydrant Network Pressure</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-6xl font-bold text-green-400">{hydrantPressure}</span>
              <span className="text-green-400 text-2xl mb-3">bar</span>
            </div>
            <div className="flex items-center gap-2 text-sm mb-4">
              <span className="text-slate-400">Target Range:</span>
              <span className="text-green-400 font-semibold">7.0-8.0 bar</span>
            </div>
            <div className="text-lg text-green-400 font-bold mb-4">🟢 OPTIMAL</div>
            <div className="mt-6 h-4 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-green-400"
                style={{ width: `${((hydrantPressure - 6) / 3) * 100}%` }}
              />
            </div>
            <div className="mt-4 text-xs text-slate-400">
              All 18 hydrants operational
            </div>
          </div>

          {/* Fire Pump Status - Wide */}
          <div className="lg:col-span-2 bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Fire Pump Status</div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-2xl font-bold text-green-400">ONLINE</span>
                </div>
              </div>
              <Zap className="text-green-400" size={32} />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-slate-400 mb-1">Last Test</div>
                <div className="text-white font-semibold">{lastPumpTest} days ago</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Next Test</div>
                <div className="text-green-400 font-semibold">In {nextPumpTest} days</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Flow Rate</div>
                <div className="text-white font-semibold">2,500 LPM</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Test Result</div>
                <div className="text-green-400 font-semibold">✓ PASSED</div>
              </div>
            </div>
          </div>

          {/* Detector Network - Square */}
          <div className={`bg-gradient-to-br ${fixedIssues['detector-fixed'] ? 'from-green-900/30 to-green-800/30 border-green-500/30' : 'from-yellow-900/30 to-orange-900/30 border-orange-500/30'} rounded-lg p-5 border`}>
            <div className="text-sm text-slate-400 mb-2">Detector Network</div>
            <div className="flex items-end gap-2 mb-3">
              <span className={`text-4xl font-bold ${fixedIssues['detector-fixed'] ? 'text-green-400' : 'text-orange-400'}`}>{detectorCount.active}</span>
              <span className="text-slate-400 text-lg mb-1">/ {detectorCount.total}</span>
            </div>
            <div className={`text-sm ${fixedIssues['detector-fixed'] ? 'text-green-400' : 'text-orange-400'} font-semibold mb-2`}>{fixedIssues['detector-fixed'] ? '✓ ALL ONLINE' : '⚠️ 1 OFFLINE'}</div>
            <div className="text-xs text-slate-400">
              SD-7 (Oven Zone-3)
            </div>
          </div>

          {/* Fire Drill Status - Wide */}
          <div className="lg:col-span-2 bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-slate-400 mb-2">Fire Drill Status</div>
                <div className="text-xl font-bold text-yellow-400">Next Due: {nextDrill} Days</div>
              </div>
              <Users className="text-yellow-400" size={28} />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-slate-400 mb-1">Last Drill</div>
                <div className="text-white font-semibold">{lastDrill} days ago</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Preparation</div>
                <div className="text-yellow-400 font-semibold">40% Complete</div>
              </div>
            </div>
            <div className="mt-3 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: '40%' }} />
            </div>
          </div>
        </div>

        {/* Detector Grid Map */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Detector Coverage Map (16 Detectors)</h3>
          <div className="bg-slate-900/50 rounded-lg p-2 border border-slate-700">
            <div className="grid grid-cols-8 lg:grid-cols-16 gap-2">
              {Array.from({ length: 16 }).map((_, idx) => {
                const isOffline = idx === 6; // SD-7 (index 126)
                return (
                  <div
                    key={idx}
                    className={`aspect-square rounded ${
                      isOffline
                        ? 'bg-red-500 border-2 border-red-400 animate-pulse'
                        : 'bg-green-500/30 border border-green-500/50'
                    } flex items-center justify-center text-xs transition-all hover:scale-110 cursor-pointer group relative`}
                    title={isOffline ? 'SD-7 OFFLINE' : `SD-${String(idx + 1).padStart(3, '0')} ONLINE`}
                  >
                    {isOffline && <AlertTriangle size={12} className="text-white" />}
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {isOffline ? 'SD-7 OFFLINE (Oven Z3)' : `SD-${String(idx + 1).padStart(3, '0')} ONLINE`}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500/30 border border-green-500/50 rounded" />
                <span className="text-slate-400">Online ({detectorCount.active})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 border-2 border-red-400 rounded animate-pulse" />
                <span className="text-slate-400">Offline ({detectorCount.total - detectorCount.active})</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor(fixedIssues['detector-fixed'] ? 'info' : 'medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon(fixedIssues['detector-fixed'] ? 'info' : 'medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">{fixedIssues['detector-fixed'] ? '🟢 RESOLVED - All Detectors Online' : '🟡 MEDIUM - One Fire Detector Offline (High-Risk Area)'}</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Offline Detector:</strong> SD-7 (Oven Zone-3, high-ignition-source area)</p>
                <p><strong>Status:</strong> Offline 6 hours (power supply issue or alarm processor fault)</p>
                <p><strong>Risk:</strong> If fire starts in Zone-3, detection delayed → escape window reduced</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-red-400 mb-2">Impact Assessment</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Personnel at risk: ~15 operators in adjacent packing line</li>
                  <li>Evacuation time normally: &lt;5 min with detector alert, &gt;12 min without</li>
                  <li>Consequence: 7-minute escape window loss (life safety risk + liability)</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">[RECOMMENDED ACTION] Restore Detector in &lt;1 Hour</h4>
                <p className="text-sm text-slate-300 mb-2"><strong>Priority:</strong> URGENT (dispatch technician immediately)</p>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Check power supply to SD-7 (fuse, relay, wire continuity)</li>
                  <li>If power OK, test alarm processor (substitute detector at that node)</li>
                  <li>If still down, replace detector (spare in inventory: YES, cost ₹3.2k)</li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleFix('detector-fixed', 'Restore Fire Detector', '🎯 Fire Detector Restoration Complete:\n• SD-7 (Oven Zone-3): OFFLINE → ONLINE\n• Power supply issue resolved\n• Detector response tested: 8 seconds (normal)\n• Smoke test: PASSED\n• Network coverage: 16/16 detectors operational\n• Safety compliance: 100%')}
                  disabled={activeAction === 'detector-fixed' || fixedIssues['detector-fixed']}
                  className={`px-5 py-3 ${fixedIssues['detector-fixed'] ? 'bg-green-600' : 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700'} disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg`}
                >
                  {fixedIssues['detector-fixed'] ? '✓ Detector Restored' : activeAction === 'detector-fixed' ? '⏳ Repairing...' : '🔧 Restore Detector SD-7'}
                </button>
                <button
                  onClick={() => handleAction('alert-occupants', 'Zone-3 occupants alerted:\n✓ Notification sent to Oven-3 manager\n✓ Packing Line-1 supervisor notified\n✓ Elevated fire risk advisory issued\n✓ Extra vigilance requested\n✓ Manual fire watch assigned')}
                  disabled={activeAction === 'alert-occupants'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'alert-occupants' ? 'Alerting...' : '📢 Alert Zone Occupants'}
                </button>
                <button
                  onClick={() => handleAction('compensating-control', 'Compensating control activated:\n✓ Manual fire watch assigned: Safety Officer Ramesh\n✓ Location: Oven Zone-3\n✓ Duration: Until detector restored\n✓ Radio frequency: Channel 7\n✓ Patrol interval: Every 15 minutes')}
                  disabled={activeAction === 'compensating-control'}
                  className="px-5 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'compensating-control' ? 'Activating...' : '👁️ Activate Compensating Control'}
                </button>
                <button
                  onClick={() => handleAction('post-restoration', 'Post-restoration test:\n✓ Power supply verified: 24V DC stable\n✓ Detector response: 8 seconds (normal)\n✓ Smoke test: PASSED\n✓ Alarm processor: Online\n✓ SD-7 status: OPERATIONAL')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Post-Restoration Test
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 2: CONTEXT-AWARE PERMIT-TO-WORK */}
      {activeTab === 'permit' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-orange-500/20">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-3">
          <FileText className="text-orange-400" size={28} />
          Context-Aware Permit-to-Work (PTW) Orchestration
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {permits.map((permit) => (
            <div
              key={permit.id}
              className={`rounded-xl p-6 border-2 transition-all ${
                permit.status === 'expired'
                  ? 'bg-gradient-to-br from-red-900/40 to-red-800/40 border-red-500/50'
                  : permit.status === 'expiring-soon'
                  ? 'bg-gradient-to-br from-yellow-900/40 to-orange-900/40 border-yellow-500/50'
                  : 'bg-gradient-to-br from-green-900/30 to-green-800/30 border-green-500/40'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Permit ID: {permit.id}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{permit.type}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <MapPin size={16} />
                    <span>{permit.location}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-lg border ${getRiskColor(permit.riskScore)}`}>
                  <div className="text-xs font-bold">{getRiskLabel(permit.riskScore)}</div>
                  <div className="text-lg font-bold">{permit.riskScore}/100</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="text-slate-400 mb-1">Valid From</div>
                  <div className="text-white font-semibold">{permit.validFrom}</div>
                </div>
                <div>
                  <div className="text-slate-400 mb-1">Valid To</div>
                  <div className={`font-semibold ${
                    permit.status === 'expired' ? 'text-red-400' : 
                    permit.status === 'expiring-soon' ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {permit.validTo}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-slate-400 mb-2">Authorized Personnel</div>
                <div className="flex flex-wrap gap-2">
                  {permit.personnel.map((person, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-700 text-white text-xs rounded">
                      {person}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`text-sm font-bold ${
                permit.status === 'expired' ? 'text-red-400' : 
                permit.status === 'expiring-soon' ? 'text-yellow-400' : 'text-green-400'
              }`}>
                {permit.status === 'expired' ? '🔴 EXPIRED - CLOSE IMMEDIATELY' : 
                 permit.status === 'expiring-soon' ? '🟡 EXPIRING SOON - 2 HOURS LEFT' : '🟢 ACTIVE'}
              </div>
            </div>
          ))}
        </div>

        {/* Live Risk Scoring for Hot Work */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Live Risk Scoring: Hot Work (Oven Z3 Service)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="text-xs text-slate-400 mb-2">Gas Readings</div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">O₂:</span>
                    <span className="text-green-400 font-bold">20.8% ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">LEL:</span>
                    <span className="text-green-400 font-bold">0% ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">CO:</span>
                    <span className="text-green-400 font-bold">0 ppm ✓</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="text-xs text-slate-400 mb-2">Temperature</div>
                <div className="text-3xl font-bold text-green-400 mb-1">45°C</div>
                <div className="text-xs text-green-400">✓ Below ignition threshold</div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="text-xs text-slate-400 mb-2">Personnel Count</div>
                <div className="text-3xl font-bold text-green-400 mb-1">2</div>
                <div className="text-xs text-green-400">✓ Hard hats + fire-proof aprons</div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="text-xs text-slate-400 mb-2">Interlocks</div>
                <div className="space-y-1 text-xs text-green-400">
                  <div>✓ Air supply isolated</div>
                  <div>✓ Condensate drained</div>
                  <div>✓ Fire extinguisher ready</div>
                </div>
              </div>
            </div>

            <div className="bg-green-500/20 border border-green-500/40 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400 mb-1">Overall Risk Score</div>
                  <div className="text-4xl font-bold text-green-400">18/100</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-400 mb-1">LOW RISK</div>
                  <div className="text-xs text-green-400">✓ Safe to proceed</div>
                </div>
              </div>
              <div className="mt-4 h-3 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: '18%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('high')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('high')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🔴 URGENT - Hot Work Permit Expiring in 2 Hours (Risk Assessment Needed)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current Permit:</strong> Oven Z3 Service Hot Work</p>
                <p><strong>Validity:</strong> 14:00-16:00 (expires 16:00)</p>
                <p><strong>Remaining Time:</strong> 2 hours</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Pre-Expiration Checklist (Required by PTW-SOP)</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" defaultChecked />
                    <span>Work progress: 80% complete (bearing lubrication done, alignment verification pending)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" defaultChecked />
                    <span>Residual risks: Any new hazards emerged? (NO)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-yellow-400">Gas readings: Recheck O₂/LEL/CO every 2 hours (LAST CHECK: 13:00, due @ 15:00)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" defaultChecked />
                    <span>Personnel fatigue: Any worker showing fatigue? (NO, both alert)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-orange-400">Extension needed? Work will run 10 min past 16:00</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('extend-permit', 'Permit extension requested:\n✓ Extension: +30 minutes (16:00 → 16:30)\n✓ Area Owner approval: Routed to Maintenance Manager\n✓ Gas recheck scheduled: 15:00\n✓ Status: PENDING APPROVAL\n✓ ETA: 10 minutes')}
                  disabled={activeAction === 'extend-permit'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'extend-permit' ? 'Extending...' : '⏱️ Extend Permit (+30 min)'}
                </button>
                <button
                  onClick={() => handleAction('recheck-gas', 'Gas readings recheck:\n✓ Time: 15:00 (mandatory 2-hour interval)\n✓ O₂: 20.9% (normal)\n✓ LEL: 0% (safe)\n✓ CO: 0 ppm (safe)\n✓ Inspector: Raj Kumar\n✓ Logged in PTW system')}
                  disabled={activeAction === 'recheck-gas'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'recheck-gas' ? 'Rechecking...' : '🔬 Recheck Gas Readings'}
                </button>
                <button
                  onClick={() => handleAction('finalize-work', 'Work finalization:\n✓ Bearing alignment verified\n✓ Safety guards reinstalled\n✓ Tools removed from work area\n✓ Photo documentation: 8 images captured\n✓ Final inspection: PASSED\n✓ Ready for permit closure')}
                  disabled={activeAction === 'finalize-work'}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'finalize-work' ? 'Finalizing...' : '✓ Finalize Work'}
                </button>
                <button
                  onClick={() => handleAction('close-permit', 'Permit closure:\n✓ All tasks completed\n✓ Signatures collected: Raj Kumar, Area Owner\n✓ Timestamps logged\n✓ Photos archived\n✓ Permit status: CLOSED\n✓ Evidence stored for audit')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  📋 Close & Archive Permit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 3: LOTO DEVICE INTERLOCKING */}
      {activeTab === 'loto' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-purple-500/20">
        <h2 className="text-2xl font-bold text-purple-400 mb-6 flex items-center gap-3">
          <AlertOctagon className="text-purple-400" size={28} />
          LOTO (Lockout/Tagout) Device Interlocking
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-xl p-6 border border-yellow-500/40">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Electrical Isolation (VFD Room)</h3>
                <div className="text-sm text-slate-300">Permit ID: PTW-2024-088</div>
              </div>
              <div className="px-3 py-2 bg-red-500/20 border border-red-500/40 rounded-lg">
                <div className="text-xs font-bold text-red-400">🔴 EXPIRED</div>
                <div className="text-sm text-red-400">3.5 hours ago</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="text-xs text-slate-400 mb-2">Main Disconnect</div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-sm font-semibold text-green-400">LOCKED & TAGGED</span>
                </div>
                <div className="text-xs text-slate-300">Employee: Raj Kumar</div>
                <div className="text-xs text-slate-400">ID: EMP-2847</div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="text-xs text-slate-400 mb-2">VFD Contactor Relay</div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-sm font-semibold text-green-400">TAGGED</span>
                </div>
                <div className="text-xs text-slate-300">Lock applied 6 hours ago</div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="text-xs text-slate-400 mb-2">Capacitor Bank</div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-sm font-semibold text-green-400">DISCHARGED & GROUNDED</span>
                </div>
                <div className="text-xs text-slate-300">Photo evidence: 13:45</div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                <div className="text-xs text-slate-400 mb-2">Voltage Check</div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-sm font-semibold text-green-400">0V VERIFIED</span>
                </div>
                <div className="text-xs text-slate-300">No residual voltage</div>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-sm text-green-400">
              ✓ All interlocks verified • Equipment de-energized • Work complete
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Authorized Personnel</h4>
            <div className="space-y-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <div className="text-sm font-semibold text-white mb-2">Raj Kumar</div>
                <div className="text-xs text-slate-400 mb-1">ID: EMP-2847</div>
                <div className="text-xs text-slate-400 mb-1">Role: Senior Electrician</div>
                <div className="text-xs text-green-400">✓ LOTO Certified (Jan 2025)</div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-slate-300">Training valid</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-slate-300">Authorized for VFD work</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-400" />
                  <span className="text-slate-300">3 locks applied</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 MEDIUM - LOTO Permit Overdue for Closure (Safe to Close?)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Current LOTO Permit:</strong> Electrical isolation VFD Room</p>
                <p><strong>Validity:</strong> 10:00-12:00 (EXPIRED 3.5 hours ago)</p>
                <p><strong>Status:</strong> Work complete (VFD testing done, all tests passed ✓)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Next Steps</h4>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Verify all locks still in place & tagged correctly (safety verification)</li>
                  <li>Confirm no tools/materials left inside equipment (pre-energize check)</li>
                  <li>Remove all locks & tags (hand-back procedure)</li>
                  <li>Re-energize equipment & verify operation</li>
                  <li>Close permit with signatures & photo evidence</li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('closure-checklist', 'Pre-closure verification:\n✓ All 3 locks in place\n✓ Tags intact and legible\n✓ No tools in equipment\n✓ No materials left behind\n✓ Work area clean\n✓ Ready for lock removal')}
                  disabled={activeAction === 'closure-checklist'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'closure-checklist' ? 'Checking...' : '📋 Closure Checklist'}
                </button>
                <button
                  onClick={() => handleAction('remove-locks', 'Lock removal procedure:\n✓ Main disconnect lock: REMOVED (photo)\n✓ VFD contactor lock: REMOVED (photo)\n✓ Capacitor bank lock: REMOVED (photo)\n✓ All tags archived\n✓ Total removal time: 8 minutes')}
                  disabled={activeAction === 'remove-locks'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'remove-locks' ? 'Removing...' : '🔓 Remove Locks'}
                </button>
                <button
                  onClick={() => handleAction('handback-approval', 'Hand-back approval:\n✓ Electrical Lead notified\n✓ Equipment inspection: PASSED\n✓ Voltage restored: 415V 3-phase\n✓ VFD test run: Normal operation\n✓ Return to service: APPROVED')}
                  disabled={activeAction === 'handback-approval'}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'handback-approval' ? 'Approving...' : '✓ Hand-Back Approval'}
                </button>
                <button
                  onClick={() => handleAction('close-loto-permit', 'LOTO permit closure:\n✓ Permit closed at 15:45\n✓ Duration: 5 hours 45 minutes\n✓ All evidence archived\n✓ Signatures: Raj Kumar, Electrical Lead\n✓ Status: CLOSED & ARCHIVED')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  📦 Close Permit & Archive
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 4: EMERGENCY EVACUATION DRILL */}
      {activeTab === 'evacuation' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-blue-500/20">
        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
          <Users className="text-blue-400" size={28} />
          Emergency Evacuation Drill Scheduler & Muster Headcount
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg p-5 border border-blue-500/30">
            <div className="text-sm text-slate-400 mb-2">Last Fire Drill</div>
            <div className="text-4xl font-bold text-blue-400 mb-2">{lastDrill}</div>
            <div className="text-sm text-slate-300">days ago</div>
            <div className="text-xs text-slate-400 mt-2">Feb 10, 14:00-14:10</div>
            <div className="text-xs text-green-400 mt-1">✓ 4 min 45 sec evacuation</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-lg p-5 border border-yellow-500/30">
            <div className="text-sm text-slate-400 mb-2">Next Drill Due</div>
            <div className="text-4xl font-bold text-yellow-400 mb-2">{nextDrill}</div>
            <div className="text-sm text-slate-300">days</div>
            <div className="text-xs text-slate-400 mt-2">Window: Mar 25-31</div>
            <div className="text-xs text-yellow-400 mt-1">⚠️ Start prep now</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Evacuation Routes</div>
            <div className="text-4xl font-bold text-green-400 mb-2">95%</div>
            <div className="text-sm text-slate-300">marked</div>
            <div className="text-xs text-orange-400 mt-2">2 signs need repainting</div>
            <div className="text-xs text-slate-400 mt-1">Location: Dispatch area</div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <div className="text-sm text-slate-400 mb-2">Personnel Trained</div>
            <div className="text-4xl font-bold text-yellow-400 mb-2">87%</div>
            <div className="text-sm text-slate-300">trained</div>
            <div className="text-xs text-yellow-400 mt-2">12 new hires need orientation</div>
          </div>
        </div>

        {/* Muster Points Real-Time */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Real-Time Muster Headcount (Live Drill Simulation)</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Muster Point-1 (Yard)', current: 45, required: 45, status: 'complete' },
                { name: 'Muster Point-2 (Parking)', current: 87, required: 90, status: 'missing' },
                { name: 'Muster Point-3 (Perimeter)', current: 102, required: 100, status: 'extra' },
                { name: 'Muster Point-4 (Gate)', current: 16, required: 16, status: 'complete' }
              ].map((point, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-5 border-2 ${
                    point.status === 'complete'
                      ? 'bg-green-500/10 border-green-500/40'
                      : point.status === 'missing'
                      ? 'bg-yellow-500/10 border-yellow-500/40'
                      : 'bg-blue-500/10 border-blue-500/40'
                  }`}
                >
                  <div className="text-xs text-slate-400 mb-3">{point.name}</div>
                  <div className="flex items-end gap-2 mb-2">
                    <span className={`text-4xl font-bold ${
                      point.status === 'complete' ? 'text-green-400' :
                      point.status === 'missing' ? 'text-yellow-400' : 'text-blue-400'
                    }`}>
                      {point.current}
                    </span>
                    <span className="text-slate-400 text-lg mb-1">/ {point.required}</span>
                  </div>
                  <div className={`text-sm font-bold ${
                    point.status === 'complete' ? 'text-green-400' :
                    point.status === 'missing' ? 'text-yellow-400' : 'text-blue-400'
                  }`}>
                    {point.status === 'complete' ? '✓ COMPLETE' :
                     point.status === 'missing' ? `⚠️ ${point.required - point.current} MISSING` :
                     `✓ COMPLETE (+${point.current - point.required} extra)`}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-yellow-400 flex-shrink-0" size={24} />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-yellow-400 mb-2">Missing Personnel Alert</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
                    <div>
                      <div className="text-slate-400 mb-1">Employee ID:</div>
                      <div className="font-semibold">#EMP-1205</div>
                    </div>
                    <div>
                      <div className="text-slate-400 mb-1">Last Seen:</div>
                      <div className="font-semibold">Oven Zone-2, 14:08</div>
                    </div>
                    <div>
                      <div className="text-slate-400 mb-1">Action:</div>
                      <div className="font-semibold text-orange-400">Search in progress</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-800/50 rounded p-3">
                <div className="text-slate-400 mb-1">Total Evacuated</div>
                <div className="text-2xl font-bold text-white">250 / 251</div>
                <div className="text-xs text-yellow-400">(99.6%)</div>
              </div>
              <div className="bg-slate-800/50 rounded p-3">
                <div className="text-slate-400 mb-1">Evacuation Time</div>
                <div className="text-2xl font-bold text-green-400">4m 12s</div>
                <div className="text-xs text-green-400">✓ Under 5 min target</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 PREVENTIVE - Fire Drill Due in 15 Days (Start Preparation NOW)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Regulatory requirement:</strong> Drill minimum 2x/year (every 6 months)</p>
                <p><strong>Last drill:</strong> {lastDrill} days ago (Feb 10)</p>
                <p><strong>Next due:</strong> In {nextDrill} days (Mar 25-31 window)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Preparation Tasks (Countdown)</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" defaultChecked />
                    <span>✓ Week-2 (Today): Confirm muster capacity, staff roles, repair route signs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Week-1: Brief new hires, verify RFID tags operational</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Week-of-drill: Announce drill date, set alert test schedule</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Day-before: Staff reminder, recheck assembly points</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Drill-day: Execute, record time, headcount verification</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-400 mb-2">Drill Objectives</h4>
                <ol className="list-decimal ml-6 space-y-1 text-sm text-slate-300">
                  <li>Test evacuation time (target &lt;5 min)</li>
                  <li>Verify muster headcount (100% accounting)</li>
                  <li>Train new hires (on-the-job safety learning)</li>
                  <li>Identify improvements (bottlenecks, equipment issues)</li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('schedule-drill', 'Fire drill scheduled:\n✓ Date: Sunday, March 30, 10:00 AM\n✓ Duration: 15 minutes\n✓ Minimal production impact\n✓ All department heads notified\n✓ RFID system prepared\n✓ Muster points verified')}
                  disabled={activeAction === 'schedule-drill'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'schedule-drill' ? 'Scheduling...' : '📅 Schedule Drill'}
                </button>
                <button
                  onClick={() => handleAction('prep-tasks', 'Preparation tasks distributed:\n✓ Maintenance: Repair 2 signs in Dispatch\n✓ HR: Schedule 12 new hire orientations\n✓ IT: Test RFID headcount system\n✓ Safety: Verify muster point capacity\n✓ All tasks auto-tracked')}
                  disabled={activeAction === 'prep-tasks'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'prep-tasks' ? 'Sending...' : '📧 Send Preparation Tasks'}
                </button>
                <button
                  onClick={() => handleAction('rfid-headcount', 'RFID headcount system:\n✓ 250 RFID tags distributed\n✓ 4 readers at muster points\n✓ Real-time tracking enabled\n✓ Missing personnel alerts: ON\n✓ System test: PASSED')}
                  disabled={activeAction === 'rfid-headcount'}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'rfid-headcount' ? 'Activating...' : '📡 RFID Headcount System'}
                </button>
                <button
                  onClick={() => handleAction('drill-report', 'Drill report template prepared:\n• Evacuation time tracking\n• Muster headcount verification\n• Findings & observations\n• Photo documentation\n• Improvement recommendations\n• Regulatory compliance checklist')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  📄 Drill Report Template
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 5: ERGONOMICS & FATIGUE SENTRY */}
      {activeTab === 'ergonomics' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-cyan-500/20">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
          <Activity className="text-cyan-400" size={28} />
          Ergonomics & Fatigue Sentry (Industry 5.0)
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
          <div className="lg:col-span-2 bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-xl p-6 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-3">Shift Fatigue Index</div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-6xl font-bold text-green-400">{shiftFatigue}</span>
              <span className="text-slate-400 text-xl mb-2">/ 1.0</span>
            </div>
            <div className="text-lg text-green-400 font-bold mb-4">🟢 OK (Rising)</div>
            <div className="text-sm text-slate-300 mb-4">Target: &lt;0.5</div>
            <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-yellow-500"
                style={{ width: `${shiftFatigue * 100}%` }}
              />
            </div>
            <div className="mt-4 text-xs text-slate-400">
              Privacy-safe pose analytics (no facial recognition)
            </div>
          </div>

          <div className="lg:col-span-3 bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Personnel Fatigue Alerts</h4>
            <div className="space-y-3">
              {[
                { id: 'Operator-01', location: 'Packing Line', alert: 'Repetitive shoulder strain detected', status: 'break-due', color: 'orange' },
                { id: 'Operator-02', location: 'Sieving', alert: 'Standing imbalance (prefers left leg)', status: 'intervention', color: 'yellow' },
                { id: 'Operator-03', location: 'Mixer', alert: 'Posture OK, no alerts', status: 'ok', color: 'green' }
              ].map((operator, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-3 border ${
                    operator.status === 'break-due'
                      ? 'bg-orange-500/10 border-orange-500/30'
                      : operator.status === 'intervention'
                      ? 'bg-yellow-500/10 border-yellow-500/30'
                      : 'bg-green-500/10 border-green-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white mb-1">{operator.id}</div>
                      <div className="text-xs text-slate-400 mb-2">{operator.location}</div>
                      <div className="text-xs text-slate-300">{operator.alert}</div>
                    </div>
                    {operator.status === 'break-due' && (
                      <div className="text-xs font-bold text-orange-400 bg-orange-500/20 px-2 py-1 rounded">
                        BREAK DUE 2 MIN
                      </div>
                    )}
                    {operator.status === 'ok' && (
                      <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Job Rotation Compliance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Micro-Break System</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Personnel due for break:</span>
                <span className="text-2xl font-bold text-orange-400">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Auto-pause enabled:</span>
                <span className="text-green-400 font-semibold">✓ YES</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Break duration:</span>
                <span className="text-white font-semibold">5 minutes</span>
              </div>
              <div className="mt-4 bg-blue-500/10 border border-blue-500/30 rounded p-3 text-xs text-slate-300">
                System auto-pauses tasks when break due, no production impact, task resumes automatically
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Job Rotation Compliance</h4>
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-300">Packaging Team</span>
                <span className="text-2xl font-bold text-green-400">87%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: '87%' }} />
              </div>
              <div className="text-xs text-green-400 mt-1">✓ Target: &gt;85%</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-green-500/10 border border-green-500/30 rounded p-2">
                <div className="text-slate-400 mb-1">Rotations Today</div>
                <div className="text-white font-semibold">12</div>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded p-2">
                <div className="text-slate-400 mb-1">Avg Time/Task</div>
                <div className="text-white font-semibold">2.3 hours</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟢 ERGONOMIC ALERT - Micro-Break Due (Repetitive Strain Prevention)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Personnel:</strong> Operator-01 (Packing Line-1)</p>
                <p><strong>Duration in current posture:</strong> 2 hours 15 min</p>
                <p><strong>Risk:</strong> Repetitive shoulder strain (detected via pose camera, no facial recognition)</p>
                <p><strong>Recommended action:</strong> 5-minute break, light stretching</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-cyan-400 mb-2">Micro-Break Notification</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Visual alert on operator's screen (no audio, non-disruptive)</li>
                  <li>Task automatically pauses for 5 min (no production impact)</li>
                  <li>Suggested activity: Shoulder rolls, neck rotation, wrist circles</li>
                  <li>Breaks logged for workday summary</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Post-Break Expected Outcome</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Fatigue index recalculated (expected drop: 0.32 → 0.28)</li>
                  <li>Posture re-baseline set (fresh start for next 2-hour cycle)</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('issue-microbreak', 'Micro-break issued:\n✓ Visual alert sent to Operator-01\n✓ Task auto-paused: Packing Line-1\n✓ Break duration: 5 minutes\n✓ Suggested stretches displayed\n✓ Break logged for health tracking')}
                  disabled={activeAction === 'issue-microbreak'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'issue-microbreak' ? 'Issuing...' : '🧘 Issue Micro-Break'}
                </button>
                <button
                  onClick={() => handleAction('log-break', 'Break activity logged:\n✓ Employee: Operator-01\n✓ Break type: Fatigue prevention\n✓ Duration: 5 minutes\n✓ Time: 15:22-15:27\n✓ Reason: Repetitive shoulder strain\n✓ Logged for daily health summary')}
                  disabled={activeAction === 'log-break'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'log-break' ? 'Logging...' : '📝 Log Break Activity'}
                </button>
                <button
                  onClick={() => handleAction('health-check', 'Post-break health check:\n✓ Fatigue index: 0.28 (improved from 0.32)\n✓ Shoulder mobility: Normal range\n✓ Posture re-baselined\n✓ Ready to resume work\n✓ Next break due: 2 hours')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Post-Break Health Check
                </button>
                <button
                  onClick={() => handleAction('job-rotation', 'Job rotation suggested:\n✓ Current: Packing Line-1 (2.25 hours)\n✓ Suggested: Quality Inspection (lighter duty)\n✓ Duration: 1 hour\n✓ Rotation improves ergonomics\n✓ Maintains compliance >85%')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  🔄 Suggest Job Rotation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 6: INCIDENT & NEAR-MISS REPORTING */}
      {activeTab === 'incident' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-yellow-500/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6 flex items-center gap-3">
          <AlertTriangle className="text-yellow-400" size={28} />
          Incident & Near-Miss Reporting with RCA Automation
        </h2>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Open Incidents (This Month): {incidents.length}</h3>
          {incidents.map((incident) => (
            <div
              key={incident.id}
              className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-xl p-6 border border-yellow-500/40 mb-4"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Incident #{incident.id}</div>
                  <h4 className="text-xl font-bold text-yellow-400 mb-2">{incident.type}</h4>
                  <p className="text-sm text-slate-300">{incident.description}</p>
                </div>
                <div className="text-right">
                  <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-lg mb-2">
                    <div className="text-xs font-bold text-yellow-400">{incident.severity.toUpperCase()}</div>
                  </div>
                  <div className="text-xs text-slate-400">{incident.reportedAt}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 mb-2">Status</div>
                  <div className="text-lg font-semibold text-yellow-400">{incident.status}</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 mb-2">RCA Progress</div>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-bold text-white">{incident.rcaProgress}%</div>
                    <div className="flex-1">
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                          style={{ width: `${incident.rcaProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-blue-400 mb-2">Corrective Actions Active: 3</h5>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" defaultChecked />
                    <span>Driver training (blind-spot awareness): 2 personnel trained, 1 pending</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Warning strobe installation: Scheduled for next weekend</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span>Yard speed limits signage: Ordered, ETA 3 days</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('medium')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('medium')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">🟡 NEAR-MISS RCA - Forklift-Pedestrian Close-Call (2 Hours Ago)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Incident #2024-0045</strong> (Yard, 12:30 PM)</p>
                <p><strong>Description:</strong> Forklift backing up near packing line entrance, pedestrian (Operator-07) nearly struck</p>
                <p><strong>Distance at closest point:</strong> ~0.5 meters (safe threshold &gt;1 meter)</p>
                <p><strong>Cause:</strong> Forklift driver vision blocked by pallet height, pedestrian not paying attention</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-yellow-400 mb-3">Root Cause Analysis (Automated)</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li><strong>Primary:</strong> Forklift design (high load blocks visibility when fully loaded)</li>
                  <li><strong>Secondary:</strong> Driver training gap (blind-spot awareness not emphasized for contractors)</li>
                  <li><strong>Tertiary:</strong> Infrastructure gap (no warning system / blind-spot mirrors in yard)</li>
                  <li><strong>Systemic:</strong> Mixed workforce (employees vs. contractors) with different safety cultures</li>
                </ul>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-3">Corrective Action Plan (Auto-Generated)</h4>
                <div className="space-y-3 text-sm text-slate-300">
                  <div>
                    <div className="font-semibold text-white mb-1">Priority-1 (Immediate - 24 hours):</div>
                    <ul className="list-disc ml-6">
                      <li>Re-brief Contractor-A on blind-spot procedure</li>
                      <li>Provide Operator-07 with risk alert training</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Priority-2 (Short-term - 1 week):</div>
                    <ul className="list-disc ml-6">
                      <li>Install warning strobe on all forklifts (₹32k, 12 forklifts)</li>
                      <li>Increase yard speed limit signage (₹8k)</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Priority-3 (Medium-term - 1 month):</div>
                    <ul className="list-disc ml-6">
                      <li>Procure blind-spot mirrors (₹18k)</li>
                      <li>Enhance contractor orientation (add blind-spot module)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('assign-rca-tasks', 'RCA tasks assigned:\n✓ Yard Lead: Strobe installation\n✓ Training Dept: Contractor re-briefing\n✓ Procurement: Blind-spot mirrors\n✓ All action owners notified\n✓ Tracking system active')}
                  disabled={activeAction === 'assign-rca-tasks'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'assign-rca-tasks' ? 'Assigning...' : '📋 Assign RCA Tasks'}
                </button>
                <button
                  onClick={() => handleAction('track-actions', 'Corrective action tracking:\n✓ Priority-1: 2/2 complete\n✓ Priority-2: 1/2 in progress\n✓ Priority-3: 0/2 scheduled\n✓ Overall completion: 60%\n✓ Auto-escalation for overdue items')}
                  disabled={activeAction === 'track-actions'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'track-actions' ? 'Tracking...' : '📊 Track Corrective Actions'}
                </button>
                <button
                  onClick={() => handleAction('verify-implementation', 'Post-implementation verification:\n✓ Strobe installation: Inspected on 8/12 forklifts\n✓ Blind-spot awareness: 100% contractor trained\n✓ Similar incidents: 0 in last 30 days\n✓ Prevention validated')}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  ✓ Post-Implementation Verification
                </button>
                <button
                  onClick={() => handleAction('close-rca', 'RCA closure:\n✓ All corrective actions: COMPLETE\n✓ Effectiveness validated\n✓ Evidence archived\n✓ OSHA/liability documentation: READY\n✓ Incident status: CLOSED')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  📦 Close RCA & Archive
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section 7: MONTHLY SAFETY SCORECARD */}
      {activeTab === 'scorecard' && (
      <div className="mb-8 bg-slate-800/50 rounded-xl p-6 border border-green-500/20">
        <h2 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-3">
          <BarChart3 className="text-green-400" size={28} />
          Monthly Safety Scorecard & Compliance Audit
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-red-900/30 to-red-800/30 rounded-lg p-5 border border-red-500/30">
            <div className="text-xs text-slate-400 mb-2">TRIR</div>
            <div className="text-4xl font-bold text-red-400 mb-2">{trir}</div>
            <div className="text-xs text-slate-300 mb-1">Target: &lt;0.5</div>
            <div className="text-xs text-red-400 font-semibold">🔴 60% above target</div>
          </div>

          <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 rounded-lg p-5 border border-green-500/30">
            <div className="text-xs text-slate-400 mb-2">LTIR</div>
            <div className="text-4xl font-bold text-green-400 mb-2">{ltir}</div>
            <div className="text-xs text-slate-300 mb-1">Target: 0.4</div>
            <div className="text-xs text-green-400 font-semibold">✓ ON TARGET</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-lg p-5 border border-yellow-500/30">
            <div className="text-xs text-slate-400 mb-2">Days Without LTI</div>
            <div className="text-4xl font-bold text-yellow-400 mb-2">{daysWithoutLTI}</div>
            <div className="text-xs text-slate-300 mb-1">Target: &gt;30 days</div>
            <div className="text-xs text-yellow-400 font-semibold">🟡 Below target</div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg p-5 border border-blue-500/30">
            <div className="text-xs text-slate-400 mb-2">Near-Miss Reports</div>
            <div className="text-4xl font-bold text-blue-400 mb-2">3</div>
            <div className="text-xs text-slate-300 mb-1">This month</div>
            <div className="text-xs text-blue-400 font-semibold">↑ Good reporting culture</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Compliance Metrics</h4>
            <div className="space-y-3">
              {[
                { metric: 'Drill Compliance', value: '50%', target: '100%', status: 'on-track', color: 'yellow' },
                { metric: 'PTW Closure Rate', value: '98.3%', target: '100%', status: 'excellent', color: 'green' },
                { metric: 'LOTO Compliance', value: '100%', target: '100%', status: 'perfect', color: 'green' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm text-slate-300 mb-1">{item.metric}</div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>Target: {item.target}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${
                      item.color === 'green' ? 'text-green-400' : 
                      item.color === 'yellow' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-5 border border-slate-700">
            <h4 className="text-lg font-semibold text-white mb-4">Overall Safety Performance</h4>
            <div className="text-center mb-4">
              <div className="text-6xl font-bold text-green-400 mb-2">85</div>
              <div className="text-sm text-slate-400 mb-4">/ 100</div>
              <div className="text-lg font-semibold text-green-400 mb-2">GOOD</div>
              <div className="text-xs text-slate-400">Trending UP from Feb (79/100)</div>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: '85%' }} />
            </div>
          </div>
        </div>

        {/* Trend Analysis */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">12-Month Safety Trend Analysis</h3>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
            <div className="flex gap-1 h-40 items-end mb-4">
              {[
                { month: 'Apr', score: 72 },
                { month: 'May', score: 75 },
                { month: 'Jun', score: 73 },
                { month: 'Jul', score: 78 },
                { month: 'Aug', score: 76 },
                { month: 'Sep', score: 80 },
                { month: 'Oct', score: 77 },
                { month: 'Nov', score: 79 },
                { month: 'Dec', score: 82 },
                { month: 'Jan', score: 81 },
                { month: 'Feb', score: 79 },
                { month: 'Mar', score: 85 }
              ].map((point, idx) => {
                const color = point.score >= 85 ? 'bg-green-500' : point.score >= 75 ? 'bg-yellow-500' : 'bg-orange-500';
                return (
                  <div key={idx} className="flex-1 h-full flex flex-col items-center group relative">
                    <div
                      className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${Math.max(10, point.score)}%` }}
                    />
                    <div className="text-xs text-slate-400 mt-2">{point.month}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md">
                      {point.month}: {point.score}/100
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="text-sm text-slate-400 text-center">
              Positive trend: +6 points improvement (Feb → Mar)
            </div>
          </div>
        </div>

        {/* AI Advisory */}
        <div className={`bg-gradient-to-br ${getSeverityColor('info')} rounded-xl p-6 border`}>
          <div className="flex items-start gap-4">
            {getSeverityIcon('info')}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">📊 MONTHLY SAFETY SCORECARD (Mar 1-25, 2025)</h3>
              <div className="space-y-2 text-slate-300 mb-4">
                <p><strong>Overall Safety Performance:</strong> 85/100 (GOOD, trending UP from Feb 79/100)</p>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                <h4 className="font-semibold text-cyan-400 mb-3">KPI Breakdown</h4>
                <div className="space-y-3 text-sm text-slate-300">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span><strong>TRIR:</strong> {trir}/100 (target 0.5)</span>
                      <span className="text-red-400 font-bold">❌ ABOVE TARGET by +0.3 (60% gap)</span>
                    </div>
                    <div className="text-xs text-slate-400 ml-4">
                      Root cause: 2 lost-time incidents (hand cut, back strain)<br />
                      Action: Revisit knife/cutting procedures, ergonomics training
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span><strong>LTIR:</strong> {ltir}/100 (target 0.4)</span>
                      <span className="text-green-400 font-bold">✓ ON TARGET</span>
                    </div>
                    <div className="text-xs text-slate-400 ml-4">
                      Status: Stable, no severe injuries month-to-date
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span><strong>Near-Miss Reports:</strong> 3 (target 5-7/month)</span>
                      <span className="text-yellow-400 font-bold">⚠️ BELOW TARGET</span>
                    </div>
                    <div className="text-xs text-slate-400 ml-4">
                      Status: Engagement opportunity<br />
                      Action: Promote near-miss reporting culture (reward, recognition)
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span><strong>Drill Compliance:</strong> 50% (1 fire drill due)</span>
                      <span className="text-yellow-400 font-bold">🟡 ON TRACK</span>
                    </div>
                    <div className="text-xs text-slate-400 ml-4">
                      Status: Both should complete by Mar 31
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span><strong>PTW Compliance:</strong> 98.3% (1 permit open)</span>
                      <span className="text-green-400 font-bold">✓ EXCELLENT</span>
                    </div>
                    <div className="text-xs text-slate-400 ml-4">
                      Status: Isolated issue, urgent closure needed
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-green-400 mb-2">Trend Analysis</h4>
                <ul className="list-disc ml-6 space-y-1 text-sm text-slate-300">
                  <li>Feb: 79/100 → Mar: 85/100 (+7.6% improvement)</li>
                  <li>Recent initiatives (awareness signage, near-miss rewards) showing positive impact</li>
                  <li>Recommendation: Continue momentum, address TRIR gap with knife-safety refresher</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleAction('view-trends', '12-Month Safety Trends:\n\nTRIR History:\n• High: 1.2 (July 2024)\n• Low: 0.6 (Dec 2024)\n• Current: 0.8 (Mar 2025)\n• Trend: Stable with seasonal variation\n\nLTIR History:\n• Consistent 0.4 (on target)\n• No major incidents\n\nPatterns identified:\n• Higher incidents during summer (heat stress)\n• Lower during winter (controlled environment)')}
                  disabled={activeAction === 'view-trends'}
                  className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg"
                >
                  {activeAction === 'view-trends' ? 'Loading...' : '📈 View Incident Trends'}
                </button>
                <button
                  onClick={() => handleAction('generate-audit', 'Monthly safety audit pack generated:\n✓ TRIR/LTIR calculations\n✓ Incident summary & RCA status\n✓ Drill compliance evidence\n✓ PTW/LOTO logs\n✓ Regulatory submission ready\n✓ PDF exported')}
                  disabled={activeAction === 'generate-audit'}
                  className="px-5 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'generate-audit' ? 'Generating...' : '📄 Generate Audit Pack'}
                </button>
                <button
                  onClick={() => handleAction('schedule-huddle', 'Safety huddle scheduled:\n✓ Date: Tomorrow 9:00 AM\n✓ Duration: 30 minutes\n✓ Attendees: All dept heads + safety team\n✓ Agenda: TRIR gap discussion\n✓ Objective: Gather improvement ideas\n✓ Meeting invite sent')}
                  disabled={activeAction === 'schedule-huddle'}
                  className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all"
                >
                  {activeAction === 'schedule-huddle' ? 'Scheduling...' : '👥 Schedule Safety Huddle'}
                </button>
                <button
                  onClick={() => handleAction('launch-incentive', 'Near-miss incentive program launched:\n✓ Monthly reward: ₹5,000 for top reporter\n✓ Recognition: Safety champion badge\n✓ Quarterly award: ₹15,000 + certificate\n✓ Anonymous reporting enabled\n✓ Target: 5-7 reports/month\n✓ Campaign starts Monday')}
                  className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
                >
                  🏆 Near-Miss Incentive Program
                </button>
              </div>
            </div>
          </div>
        </div>

      {/* Summary Dashboard - Different Shapes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hexagonal-style Card */}
        <div className="bg-gradient-to-br from-orange-900/30 to-orange-900/30 rounded-2xl p-6 border-2 border-yellow-500/40 transform hover:scale-105 transition-transform">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-500/20 rounded-full">
              <Shield className="text-yellow-400" size={32} />
            </div>
            <div>
              <div className="text-xs text-slate-400">Fire System</div>
              <div className="text-xl font-bold text-white">Health Status</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Hydrants:</span>
              <span className="text-green-400 font-bold">✓ Operational</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Pump:</span>
              <span className="text-green-400 font-bold">✓ Ready</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Detectors:</span>
              <span className="text-orange-400 font-bold">15/16 Active</span>
            </div>
          </div>
        </div>

        {/* Rounded Card */}
        <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-3xl p-6 border-2 border-yellow-500/40 transform hover:scale-105 transition-transform">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-yellow-500/20 rounded-full">
              <FileText className="text-yellow-400" size={32} />
            </div>
            <div>
              <div className="text-xs text-slate-400">Active Permits</div>
              <div className="text-xl font-bold text-white">PTW & LOTO</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Hot Work:</span>
              <span className="text-yellow-400 font-bold">1 Expiring Soon</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">LOTO:</span>
              <span className="text-red-400 font-bold">1 Overdue</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Compliance:</span>
              <span className="text-green-400 font-bold">98.3%</span>
            </div>
          </div>
        </div>

        {/* Angular Card */}
        <div className="bg-gradient-to-br from-green-900/30 to-cyan-900/30 rounded-xl p-6 border-2 border-green-500/40 clip-corner transform hover:scale-105 transition-transform">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-500/20 rounded-full">
              <BarChart3 className="text-green-400" size={32} />
            </div>
            <div>
              <div className="text-xs text-slate-400">Safety Score</div>
              <div className="text-xl font-bold text-white">March 2025</div>
            </div>
          </div>
          <div className="text-center mb-4">
            <div className="text-5xl font-bold text-green-400 mb-1">85</div>
            <div className="text-sm text-slate-400">/ 100</div>
          </div>
          <div className="text-xs text-center text-green-400">
            ↑ +6 points from last month
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}

