import { useState } from "react";
import { X, TrendingUp, Brain, Link, BarChart3, AlertTriangle } from "lucide-react";
import { servicesData } from "../../mock/services-data";

interface ServiceModalProps {
  serviceId: string;
  onClose: () => void;
}

export default function ServiceModal({ serviceId, onClose }: ServiceModalProps) {
  const [activeTab, setActiveTab] = useState("monitoring");
  const [actionStates, setActionStates] = useState<Record<string, boolean>>({});
  const service = servicesData[serviceId];

  if (!service) return null;

  const handleAction = (actionKey: string, message: string) => {
    setActionStates({ ...actionStates, [actionKey]: true });
    setTimeout(() => {
      alert(`✓ ${message}`);
      setActionStates({ ...actionStates, [actionKey]: false });
    }, 1500);
  };

  const tabs = [
    // { id: 'monitoring', label: 'Real-Time Monitoring', icon: BarChart3 },
    { id: "kpi", label: "KPIs", icon: TrendingUp },
    { id: "advisory", label: "AI Advisory", icon: Brain },
    { id: "integration", label: "Integration Points", icon: Link },
  ];

  const getStatusColor = (color: string) => {
    switch (color) {
      case "red":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "yellow":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "green":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "blue":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-2xl border border-blue-500/30 w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-blue-500/20">
          <h2 className="text-2xl font-semibold text-blue-400">{service.title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex border-b border-blue-500/20 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 transition-all whitespace-nowrap ${
                  activeTab === tab.id ? "bg-blue-600 text-white border-b-2 border-blue-400" : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "monitoring" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.monitoringItems.map((item, index) => (
                  <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                    <h4 className="text-sm font-semibold text-blue-400 mb-2">{item.title}</h4>
                    {item.type === "chart" && (
                      <div className="h-40 bg-slate-800/50 rounded relative overflow-hidden">
                        <div className="absolute inset-0 flex items-end justify-around p-2 gap-1">
                          {Array.from({ length: 24 }).map((_, i) => {
                            const isPeak = i >= 18 && i <= 21;
                            const height = Math.random() * 60 + 30;
                            const color = isPeak ? "bg-red-500/60" : i >= 9 && i <= 17 ? "bg-yellow-500/60" : "bg-green-500/60";
                            return (
                              <div key={i} className="flex-1 flex flex-col items-center justify-end">
                                <div className={`w-full ${color} rounded-t transition-all`} style={{ height: `${height}%` }} />
                              </div>
                            );
                          })}
                        </div>
                        <div className="absolute bottom-1 left-2 text-xs text-slate-400">0h</div>
                        <div className="absolute bottom-1 right-2 text-xs text-slate-400">24h</div>
                        <div className="absolute top-2 left-2 text-xs font-semibold text-blue-400">Peak zones highlighted</div>
                      </div>
                    )}
                    {item.type === "value" && (
                      <div className="text-center py-8">
                        <div className="text-5xl font-bold text-blue-400">{item.value}</div>
                        {item.subtitle && <div className="text-sm text-slate-400 mt-2">{item.subtitle}</div>}
                      </div>
                    )}
                    {item.type === "data" && item.data && (
                      <div className="space-y-2">
                        {item.data.map((d, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="text-slate-300">{d.label}:</span>
                            <span className="text-white font-semibold">{d.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {item.subtitle && item.type !== "value" && <p className="text-xs text-slate-400 mt-2">{item.subtitle}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "kpi" && (
            <div className="space-y-4">
              {service.kpis.map((kpi, index) => (
                <div key={index} className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/20">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-white">{kpi.label}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(kpi.color)}`}>{kpi.status}</span>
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

          {activeTab === "advisory" && (
            <div className="space-y-4">
              {service.advisories.map((advisory, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-4 border-l-4 ${
                    advisory.color === "red"
                      ? "bg-red-500/10 border-red-500"
                      : advisory.color === "yellow"
                      ? "bg-yellow-500/10 border-yellow-500"
                      : advisory.color === "green"
                      ? "bg-green-500/10 border-green-500"
                      : "bg-blue-500/10 border-blue-500"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className={
                        advisory.color === "red"
                          ? "text-red-400"
                          : advisory.color === "yellow"
                          ? "text-yellow-400"
                          : advisory.color === "green"
                          ? "text-green-400"
                          : "text-blue-400"
                      }
                      size={20}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-bold ${
                            advisory.color === "red"
                              ? "bg-red-600 text-white"
                              : advisory.color === "yellow"
                              ? "bg-yellow-600 text-white"
                              : advisory.color === "green"
                              ? "bg-green-600 text-white"
                              : "bg-blue-600 text-white"
                          }`}
                        >
                          {advisory.priority}
                        </span>
                        <h4 className="font-semibold text-white">{advisory.title}</h4>
                      </div>
                      <p className="text-sm text-slate-300 mb-3">{advisory.message}</p>
                      <div className="flex flex-wrap gap-2">
                        {advisory.actions.map((action, idx) => {
                          const actionKey = `${index}-${idx}`;
                          const isProcessing = actionStates[actionKey];
                          return (
                            <button
                              key={idx}
                              onClick={() => handleAction(actionKey, `Action applied: ${action}. Changes initiated and system monitoring activated.`)}
                              disabled={isProcessing}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white text-sm rounded transition-colors"
                            >
                              {isProcessing ? "Processing..." : action}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "integration" && (
            <div className="space-y-4">
              {service.integrations.map((integration, index) => (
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
                    <div className="text-2xl font-bold text-green-400">
                      {service.integrations.length}/{service.integrations.length}
                    </div>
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
