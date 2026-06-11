// import ServiceGrid from '../components/shared-services/ServiceGrid';

// export default function SharedServices() {
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-gray-900">Shared Services</h1>
//       <ServiceGrid />
//     </div>
//   );
// }
import { useState } from 'react';
import { ArrowLeft, Droplets, Wind, Flame, Zap, Factory, Leaf, Shield, AlertTriangle, TrendingUp, Activity, BarChart3, ThermometerSun, Gauge } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  gradient: string;
  borderColor: string;
  metrics: {
    label: string;
    value: string;
    status: 'good' | 'warning' | 'critical';
    unit?: string;
  }[];
  status: string;
  statusColor: string;
  path: string;
}

export default function SharedServices() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const services: ServiceCard[] = [
    {
      id: 'chilled-water',
      title: 'Chilled Water System',
      subtitle: 'Process Cooling & Temperature Control',
      icon: Droplets,
      gradient: 'from-cyan-900/40 to-blue-900/40',
      borderColor: 'border-cyan-500/40',
      metrics: [
        { label: 'Supply Temp', value: '7.2', status: 'good', unit: '°C' },
        { label: 'Return Temp', value: '12.8', status: 'good', unit: '°C' },
        { label: 'ΔT Efficiency', value: '5.6', status: 'good', unit: '°C' },
        { label: 'Chiller Load', value: '78', status: 'warning', unit: '%' }
      ],
      status: '🟢 Optimal Performance',
      statusColor: 'text-green-400',
      path: '/chilled-water'
    },
    {
      id: 'compressed-air',
      title: 'Compressed Air System',
      subtitle: 'Pneumatic Power & Process Air',
      icon: Wind,
      gradient: 'from-blue-900/40 to-indigo-900/40',
      borderColor: 'border-blue-500/40',
      metrics: [
        { label: 'Line Pressure', value: '6.8', status: 'good', unit: 'bar' },
        { label: 'Compressor Efficiency', value: '92', status: 'good', unit: '%' },
        { label: 'Leak Rate', value: '8', status: 'warning', unit: '%' },
        { label: 'Dew Point', value: '-40', status: 'good', unit: '°C' }
      ],
      status: '🟡 Leak Detection Active',
      statusColor: 'text-yellow-400',
      path: '/compressed-air'
    },
    {
      id: 'thermic-fluid',
      title: 'Thermic Fluid System',
      subtitle: 'High-Temperature Heat Transfer',
      icon: ThermometerSun,
      gradient: 'from-orange-900/40 to-red-900/40',
      borderColor: 'border-orange-500/40',
      metrics: [
        { label: 'Fluid Temp', value: '285', status: 'good', unit: '°C' },
        { label: 'Flow Rate', value: '45', status: 'good', unit: 'm³/h' },
        { label: 'Heater Efficiency', value: '89', status: 'good', unit: '%' },
        { label: 'Expansion Tank', value: '65', status: 'good', unit: '%' }
      ],
      status: '🟢 Operating Normally',
      statusColor: 'text-green-400',
      path: '/thermic-page'
    },
    {
      id: 'steam',
      title: 'Steam Generation',
      subtitle: 'Process Steam & Power Generation',
      icon: Flame,
      gradient: 'from-red-900/40 to-orange-900/40',
      borderColor: 'border-red-500/40',
      metrics: [
        { label: 'Boiler Pressure', value: '10.5', status: 'good', unit: 'bar' },
        { label: 'Steam Flow', value: '12.5', status: 'good', unit: 'T/h' },
        { label: 'Boiler Efficiency', value: '87', status: 'good', unit: '%' },
        { label: 'Feedwater Quality', value: 'Good', status: 'good', unit: '' }
      ],
      status: '🟢 All Boilers Online',
      statusColor: 'text-green-400',
      path: '/thermic-page'
    },
    {
      id: 'etp',
      title: 'Effluent Treatment Plant',
      subtitle: 'Wastewater Treatment & Compliance',
      icon: Leaf,
      gradient: 'from-green-900/40 to-emerald-900/40',
      borderColor: 'border-green-500/40',
      metrics: [
        { label: 'COD Level', value: '245', status: 'warning', unit: 'mg/L' },
        { label: 'BOD Level', value: '112', status: 'good', unit: 'mg/L' },
        { label: 'pH Level', value: '7.2', status: 'good', unit: '' },
        { label: 'Compliance', value: '98.5', status: 'good', unit: '%' }
      ],
      status: '🟡 COD Rising - Action Needed',
      statusColor: 'text-yellow-400',
      path: '/etp'
    },
    {
      id: 'fire-safety',
      title: 'Fire Safety & EHS',
      subtitle: 'Emergency Response & Safety Systems',
      icon: Shield,
      gradient: 'from-red-900/40 to-pink-900/40',
      borderColor: 'border-red-500/40',
      metrics: [
        { label: 'Hydrant Pressure', value: '7.5', status: 'good', unit: 'bar' },
        { label: 'Fire Detectors', value: '127/128', status: 'warning', unit: '' },
        { label: 'Active Permits', value: '2', status: 'warning', unit: '' },
        { label: 'Safety Score', value: '85', status: 'good', unit: '/100' }
      ],
      status: '🟡 1 Detector Offline',
      statusColor: 'text-yellow-400',
      path: '/fire-safety'
    },
    {
      id: 'energy',
      title: 'Energy Management',
      subtitle: 'Power Monitoring & Optimization',
      icon: Zap,
      gradient: 'from-yellow-900/40 to-amber-900/40',
      borderColor: 'border-yellow-500/40',
      metrics: [
        { label: 'Total Load', value: '2,845', status: 'good', unit: 'kW' },
        { label: 'Power Factor', value: '0.94', status: 'good', unit: '' },
        { label: 'Energy Cost', value: '₹1.2L', status: 'good', unit: '/day' },
        { label: 'Grid Availability', value: '99.8', status: 'good', unit: '%' }
      ],
      status: '🟢 Peak Shaving Active',
      statusColor: 'text-green-400',
      path: '/energy-utilities'
    },
    {
      id: 'yard-ops',
      title: 'Yard Operations & CCTV',
      subtitle: 'Logistics & Material Handling',
      icon: Factory,
      gradient: 'from-purple-900/40 to-indigo-900/40',
      borderColor: 'border-purple-500/40',
      metrics: [
        { label: 'Active Trucks', value: '8', status: 'good', unit: '' },
        { label: 'Avg Turnaround', value: '45', status: 'good', unit: 'min' },
        { label: 'Dock Utilization', value: '67', status: 'good', unit: '%' },
        { label: 'Pending Loads', value: '3', status: 'good', unit: '' }
      ],
      status: '🟢 Smooth Operations',
      statusColor: 'text-green-400',
      path: '/yard-operations'
    }
  ];

  const getStatusIcon = (status: string) => {
    if (status === 'good') return <Activity className="text-green-400" size={16} />;
    if (status === 'warning') return <AlertTriangle className="text-yellow-400" size={16} />;
    return <AlertTriangle className="text-red-400" size={16} />;
  };

  const getMetricColor = (status: string) => {
    if (status === 'good') return 'text-green-400';
    if (status === 'warning') return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
            <Factory className="w-10 h-10 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Shared Services Command Center</h1>
            <p className="text-slate-300">Centralized Utilities Management & Real-Time Monitoring</p>
          </div>
        </div>

        {/* Overall Status Bar */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-slate-300 text-sm">6 Systems Operational</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-slate-300 text-sm">2 Systems Need Attention</span>
            </div>
          </div>
          <div className="text-sm text-slate-400">
            Last Updated: <span className="text-cyan-400">Just now</span>
          </div>
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => navigate(service.path)}
              className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-6 border-2 ${service.borderColor} shadow-2xl cursor-pointer transform transition-all duration-300 ${
                hoveredCard === service.id ? 'scale-105 shadow-cyan-500/20' : ''
              } hover:shadow-2xl hover:border-cyan-500/60 relative overflow-hidden group`}
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="text-sm text-slate-400 mb-1">{service.subtitle}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  </div>
                  <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700 group-hover:scale-110 transition-transform">
                    <Icon className="text-cyan-400" size={28} />
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {service.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 hover:bg-slate-900/70 transition-all"
                    >
                      <div className="flex items-center gap-1 mb-1">
                        {getStatusIcon(metric.status)}
                        <div className="text-xs text-slate-400">{metric.label}</div>
                      </div>
                      <div className="flex items-end gap-1">
                        <span className={`text-lg font-bold ${getMetricColor(metric.status)}`}>
                          {metric.value}
                        </span>
                        {metric.unit && (
                          <span className="text-xs text-slate-400 mb-0.5">{metric.unit}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Status */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                  <div className={`text-sm font-semibold ${service.statusColor}`}>
                    {service.status}
                  </div>
                  <div className="text-cyan-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details →
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          );
        })}
      </div>

      {/* Quick Stats Summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 border-2 border-green-500/40 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-slate-400 mb-1">Overall Efficiency</div>
              <div className="text-4xl font-bold text-green-400">89.5%</div>
            </div>
            <TrendingUp className="text-green-400" size={48} />
          </div>
          <div className="text-xs text-green-300">↑ +2.3% from last week</div>
        </div>

        <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border-2 border-blue-500/40 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-slate-400 mb-1">Daily Energy Cost</div>
              <div className="text-4xl font-bold text-blue-400">₹3.8L</div>
            </div>
            <Zap className="text-blue-400" size={48} />
          </div>
          <div className="text-xs text-blue-300">Savings: ₹45k/day</div>
        </div>

        <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-slate-400 mb-1">Active Alerts</div>
              <div className="text-4xl font-bold text-purple-400">4</div>
            </div>
            <BarChart3 className="text-purple-400" size={48} />
          </div>
          <div className="text-xs text-yellow-400">2 require immediate action</div>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-white mb-4">System Health Overview</h2>
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 shadow-xl">
          <div className="space-y-4">
            {services.map((service) => {
              const healthPercentage = 
                service.metrics.filter(m => m.status === 'good').length / service.metrics.length * 100;
              const healthColor = 
                healthPercentage >= 90 ? 'from-green-500 to-emerald-500' :
                healthPercentage >= 70 ? 'from-yellow-500 to-orange-500' : 'from-red-500 to-pink-500';
              
              return (
                <div key={service.id} className="flex items-center gap-4">
                  <div className="w-32 text-sm text-slate-300 font-semibold">{service.title}</div>
                  <div className="flex-1">
                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${healthColor} transition-all duration-500`}
                        style={{ width: `${healthPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-16 text-right">
                    <span className={`text-sm font-bold ${
                      healthPercentage >= 90 ? 'text-green-400' :
                      healthPercentage >= 70 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {healthPercentage.toFixed(0)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Priority Actions */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-white mb-4">Priority Actions Required</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 rounded-xl p-5 border-2 border-yellow-500/40 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-yellow-400 flex-shrink-0" size={24} />
              <div className="flex-1">
                <div className="text-lg font-bold text-white mb-1">ETP COD Level Rising</div>
                <div className="text-sm text-slate-300 mb-3">
                  Current: 245 mg/L (95% of limit). Predicted breach in 36 hours if trend continues.
                </div>
                <button
                  onClick={() => navigate('/etp')}
                  className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-semibold transition-all"
                >
                  Take Action
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-xl p-5 border-2 border-orange-500/40 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-orange-400 flex-shrink-0" size={24} />
              <div className="flex-1">
                <div className="text-lg font-bold text-white mb-1">Fire Detector Offline</div>
                <div className="text-sm text-slate-300 mb-3">
                  SD-127 (Oven Zone-3) offline for 6 hours. High-risk area requires immediate service.
                </div>
                <button
                  onClick={() => navigate('/fire-safety')}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-semibold transition-all"
                >
                  Dispatch Technician
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
