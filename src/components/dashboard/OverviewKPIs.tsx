// import KPIStat from '../ui/KPIStat';
// import { useAppStore } from '../../store/appStore';
// import { mockKPIs } from '../../mock/kpis';

// export default function OverviewKPIs() {
//   const { openModal } = useAppStore();

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//       {mockKPIs.map((kpi) => (
//         <button
//           key={kpi.id}
//           onClick={() => openModal(`kpi-detail-${kpi.id}`)}
//           className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-105"
//         >
//           <KPIStat
//             label={kpi.label}
//             value={kpi.value}
//             unit={kpi.unit}
//             trend={kpi.trend}
//           />
//         </button>
//       ))}
//     </div>
//   );
// }








// import { useState } from 'react';
// import KPIStat from '../ui/KPIStat';
// import { useAppStore } from '../../store/appStore';
// import { mockKPIs } from '../../mock/kpis';
// import { X, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';

// interface KPIDetail {
//   id: string;
//   label: string;
//   value: string;
//   trend: string;
//   color: string;
//   description: string;
//   factoryMetrics: {
//     name: string;
//     current: string;
//     target: string;
//     status: 'good' | 'warning' | 'critical';
//   }[];
//   aiAdvisory: {
//     title: string;
//     recommendation: string;
//     impact: string;
//     confidence: string;
//   };
//   actions: {
//     label: string;
//     description: string;
//     type: 'primary' | 'secondary';
//   }[];
// }

// const kpiDetails: Record<string, KPIDetail> = {
//   oee: {
//     id: 'oee',
//     label: 'Overall Equipment Effectiveness (OEE)',
//     value: '82.5%',
//     trend: '+2.3%',
//     color: 'green',
//     description: 'OEE measures the percentage of manufacturing time that is truly productive. It combines Availability, Performance, and Quality metrics.',
//     factoryMetrics: [
//       {
//         name: 'Availability',
//         current: '89.2%',
//         target: '90.0%',
//         status: 'warning'
//       },
//       {
//         name: 'Performance',
//         current: '94.8%',
//         target: '95.0%',
//         status: 'warning'
//       },
//       {
//         name: 'Quality (FPY)',
//         current: '97.6%',
//         target: '98.0%',
//         status: 'warning'
//       },
//       {
//         name: 'Planned Downtime',
//         current: '4.2 hrs/day',
//         target: '<4.0 hrs',
//         status: 'critical'
//       },
//       {
//         name: 'Unplanned Downtime',
//         current: '2.8 hrs/day',
//         target: '<2.0 hrs',
//         status: 'critical'
//       },
//       {
//         name: 'Minor Stops',
//         current: '18 events/shift',
//         target: '<15 events',
//         status: 'warning'
//       }
//     ],
//     aiAdvisory: {
//       title: 'Critical Improvement Opportunity Detected',
//       recommendation: 'Deploy AI-driven predictive maintenance on Oven Zone-3 and Packaging Line-2. Vibration analysis indicates bearing wear that will cause unplanned downtime within 72 hours. Implement automated parameter tuning for mixer speed (±3%) to reduce minor stops by 22%.',
//       impact: 'Expected OEE improvement: 82.5% → 86.3% (+3.8 points). Estimated monthly savings: ₹4.2 lakh. Downtime reduction: 2.8 → 1.9 hrs/day.',
//       confidence: '91%'
//     },
//     actions: [
//       {
//         label: 'Apply AI Recommendations',
//         description: 'Schedule predictive maintenance and enable auto-tuning',
//         type: 'primary'
//       },
//       {
//         label: 'Generate Detailed Report',
//         description: 'Export OEE breakdown with root cause analysis',
//         type: 'secondary'
//       }
//     ]
//   },
//   yet: {
//     id: 'yet',
//     label: 'Yield-Energy-Time (YET)',
//     value: '91.2%',
//     trend: '+1.8%',
//     color: 'blue',
//     description: 'YET is a composite metric combining Yield efficiency, Energy consumption per unit, and Time efficiency across all production lines.',
//     factoryMetrics: [
//       {
//         name: 'Yield Efficiency',
//         current: '94.8%',
//         target: '96.0%',
//         status: 'warning'
//       },
//       {
//         name: 'Specific Energy Consumption',
//         current: '2.87 kWh/kg',
//         target: '<2.70 kWh/kg',
//         status: 'warning'
//       },
//       {
//         name: 'Cycle Time Efficiency',
//         current: '88.5%',
//         target: '90.0%',
//         status: 'warning'
//       },
//       {
//         name: 'Scrap Rate',
//         current: '3.2%',
//         target: '<2.5%',
//         status: 'critical'
//       },
//       {
//         name: 'Rework Rate',
//         current: '2.1%',
//         target: '<1.5%',
//         status: 'warning'
//       },
//       {
//         name: 'Energy per Good Unit',
//         current: '3.03 kWh/kg',
//         target: '<2.80 kWh/kg',
//         status: 'critical'
//       }
//     ],
//     aiAdvisory: {
//       title: 'Multi-Dimensional Optimization Recommended',
//       recommendation: '1) Reduce oven Zone-4 temperature by 2°C to save 180 kWh/day without impacting quality. 2) Deploy vision AI for inline defect detection to reduce scrap by 0.9 points. 3) Optimize dough resting time using ML model to improve yield by 1.2%.',
//       impact: 'Expected YET improvement: 91.2% → 94.7% (+3.5 points). Energy savings: ₹38k/month. Material savings: ₹1.8 lakh/month. Total monthly impact: ₹2.18 lakh.',
//       confidence: '88%'
//     },
//     actions: [
//       {
//         label: 'Enable Energy Optimizer',
//         description: 'Apply AI temperature and timing recommendations',
//         type: 'primary'
//       },
//       {
//         label: 'Schedule Vision AI Pilot',
//         description: 'Deploy inline defect detection on Line-1',
//         type: 'secondary'
//       }
//     ]
//   },
//   wcm: {
//     id: 'wcm',
//     label: 'World Class Manufacturing Score',
//     value: '76.8/100',
//     trend: '+3.2',
//     color: 'purple',
//     description: 'WCM Score is a holistic metric evaluating 10 pillars: Safety, Cost, Quality, Delivery, People, Maintenance, Environment, and digital maturity.',
//     factoryMetrics: [
//       {
//         name: 'Safety Pillar',
//         current: '82/100',
//         target: '>85',
//         status: 'warning'
//       },
//       {
//         name: 'Cost Deployment',
//         current: '75/100',
//         target: '>80',
//         status: 'warning'
//       },
//       {
//         name: 'Quality Pillar',
//         current: '68/100',
//         target: '>75',
//         status: 'critical'
//       },
//       {
//         name: 'Delivery Pillar',
//         current: '90/100',
//         target: '>85',
//         status: 'good'
//       },
//       {
//         name: 'Maintenance Pillar',
//         current: '65/100',
//         target: '>75',
//         status: 'critical'
//       },
//       {
//         name: 'Environment Pillar',
//         current: '88/100',
//         target: '>80',
//         status: 'good'
//       }
//     ],
//     aiAdvisory: {
//       title: 'Pillar-Specific Interventions Identified',
//       recommendation: 'Quality Pillar (68): Deploy AI visual inspection to reduce DPMO from 3500 to 2200 (+5 points). Maintenance Pillar (65): Implement predictive maintenance to increase MTBF from 180 to 240 hrs (+5 points). Safety Pillar (82): Enable PPE compliance AI monitoring for +4 points.',
//       impact: 'Expected WCM Score: 76.8 → 84.6 (+7.8 points). Quality improvement saves ₹3.2L/month. Maintenance optimization prevents ₹5.8L annual loss. Safety enhancement eliminates penalty risk of ₹12k/month.',
//       confidence: '93%'
//     },
//     actions: [
//       {
//         label: 'Open WCM Hub',
//         description: 'View detailed pillar breakdown and AI roadmap',
//         type: 'primary'
//       },
//       {
//         label: 'Apply Pillar Optimizations',
//         description: 'Enable AI recommendations for all pillars',
//         type: 'secondary'
//       }
//     ]
//   },
//   industry5: {
//     id: 'industry5',
//     label: 'Industry 5.0 Readiness',
//     value: '68.3%',
//     trend: '+5.1%',
//     color: 'indigo',
//     description: 'Industry 5.0 readiness assesses digital maturity, human-machine collaboration, sustainability, resilience, and ethical AI adoption across operations.',
//     factoryMetrics: [
//       {
//         name: 'Digital Twin Maturity',
//         current: '72%',
//         target: '>80%',
//         status: 'warning'
//       },
//       {
//         name: 'AI/ML Deployment',
//         current: '65%',
//         target: '>75%',
//         status: 'warning'
//       },
//       {
//         name: 'Human-AI Collaboration',
//         current: '58%',
//         target: '>70%',
//         status: 'critical'
//       },
//       {
//         name: 'Sustainability Index',
//         current: '78%',
//         target: '>75%',
//         status: 'good'
//       },
//       {
//         name: 'Cyber-Physical Security',
//         current: '62%',
//         target: '>80%',
//         status: 'critical'
//       },
//       {
//         name: 'Personalization Capability',
//         current: '54%',
//         target: '>65%',
//         status: 'critical'
//       }
//     ],
//     aiAdvisory: {
//       title: 'Accelerated Transformation Pathway Available',
//       recommendation: 'Prioritize: 1) Deploy operator AI copilots for real-time guidance (+12% human-AI collaboration). 2) Implement blockchain-based traceability for personalization (+8% capability). 3) Upgrade OT network segmentation and zero-trust architecture (+18% cyber-physical security).',
//       impact: 'Expected Industry 5.0 Readiness: 68.3% → 79.5% (+11.2 points). Operator productivity improvement: +15%. Customer satisfaction (personalization): +22%. Cybersecurity risk reduction: 35%.',
//       confidence: '85%'
//     },
//     actions: [
//       {
//         label: 'Launch AI Copilot Program',
//         description: 'Deploy operator assistance AI on 3 pilot lines',
//         type: 'primary'
//       },
//       {
//         label: 'View Transformation Roadmap',
//         description: 'Access 12-month Industry 5.0 implementation plan',
//         type: 'secondary'
//       }
//     ]
//   }
// };

// export default function OverviewKPIs() {
//   const { openModal } = useAppStore();
//   const [selectedKPI, setSelectedKPI] = useState<KPIDetail | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const handleKPIClick = (kpiKey: string) => {
//     const detail = kpiDetails[kpiKey];
//     if (detail) {
//       setSelectedKPI(detail);
//       setIsModalOpen(true);
//       // Keep existing modal behavior (no reduction)
//       try {
//         openModal(`kpi-detail-${kpiKey}`);
//       } catch {
//         // Fallback to local modal
//       }
//     }
//   };

//   const handleAction = (action: typeof kpiDetails.oee.actions[0]) => {
//     if (action.type === 'primary') {
//       if (selectedKPI?.id === 'wcm') {
//         // Navigate to WCM Hub
//         openModal('wcm-hub');
//         setIsModalOpen(false);
//       } else {
//         alert(`✓ ${action.label}: ${action.description}\n\nSimulation: AI recommendations applied successfully. Monitoring live impact...`);
//       }
//     } else {
//       alert(`✓ ${action.label}: ${action.description}\n\nGenerating detailed analytics report...`);
//     }
//   };

//   const getStatusColor = (status: 'good' | 'warning' | 'critical') => {
//     switch (status) {
//       case 'good':
//         return 'text-green-400 bg-green-500/10 border-green-500/30';
//       case 'warning':
//         return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
//       case 'critical':
//         return 'text-red-400 bg-red-500/10 border-red-500/30';
//     }
//   };

//   const getStatusIcon = (status: 'good' | 'warning' | 'critical') => {
//     switch (status) {
//       case 'good':
//         return <CheckCircle className="w-4 h-4 text-green-400" />;
//       case 'warning':
//         return <AlertCircle className="w-4 h-4 text-yellow-400" />;
//       case 'critical':
//         return <AlertCircle className="w-4 h-4 text-red-400" />;
//     }
//   };

//   return (
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* Make top 4 KPIs clickable */}
//         <div
//           onClick={() => handleKPIClick('oee')}
//           className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
//         >
//           <KPIStat
//             label="OEE"
//             value="82.5%"
//             trend="+2.3%"
//             color="green"
//           />
//         </div>
        
//         <div
//           onClick={() => handleKPIClick('yet')}
//           className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
//         >
//           <KPIStat
//             label="YET"
//             value="91.2%"
//             trend="+1.8%"
//             color="blue"
//           />
//         </div>

//         <div
//           onClick={() => handleKPIClick('wcm')}
//           className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
//         >
//           <KPIStat
//             label="WCM"
//             value="76.8"
//             trend="+3.2"
//             color="purple"
//           />
//         </div>

//         <div
//           onClick={() => handleKPIClick('industry5')}
//           className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
//         >
//           <KPIStat
//             label="Industry 5.0"
//             value="68.3%"
//             trend="+5.1%"
//             color="indigo"
//           />
//         </div>
//       </div>

//       {/* Detail Modal */}
//       {isModalOpen && selectedKPI && (
//         <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
//           <div className="w-full max-w-5xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 shadow-2xl max-h-[90vh] overflow-auto">
//             {/* Header */}
//             <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-md flex items-center justify-between p-6 border-b border-slate-700">
//               <div className="flex items-center gap-4">
//                 <div className={`p-3 rounded-xl bg-${selectedKPI.color}-500/20 border border-${selectedKPI.color}-500/30`}>
//                   <TrendingUp className={`w-6 h-6 text-${selectedKPI.color}-400`} />
//                 </div>
//                 <div>
//                   <h2 className="text-2xl font-bold text-white">{selectedKPI.label}</h2>
//                   <div className="flex items-center gap-3 mt-1">
//                     <span className="text-3xl font-bold text-green-400">{selectedKPI.value}</span>
//                     <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium border border-green-500/30">
//                       {selectedKPI.trend}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="p-2 rounded-lg hover:bg-white/5 transition-colors"
//                 aria-label="Close"
//               >
//                 <X className="w-6 h-6 text-slate-300" />
//               </button>
//             </div>

//             <div className="p-6 space-y-6">
//               {/* Description */}
//               <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
//                 <p className="text-slate-300 leading-relaxed">{selectedKPI.description}</p>
//               </div>

//               {/* Factory Metrics Grid */}
//               <div>
//                 <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
//                   <Zap className="w-5 h-5 text-blue-400" />
//                   Live Factory Metrics
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {selectedKPI.factoryMetrics.map((metric, idx) => (
//                     <div
//                       key={idx}
//                       className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition-all"
//                     >
//                       <div className="flex items-start justify-between mb-3">
//                         <span className="text-sm text-slate-400 font-medium">{metric.name}</span>
//                         {getStatusIcon(metric.status)}
//                       </div>
//                       <div className="space-y-2">
//                         <div className="flex items-baseline gap-2">
//                           <span className="text-2xl font-bold text-white">{metric.current}</span>
//                           <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getStatusColor(metric.status)}`}>
//                             {metric.status.toUpperCase()}
//                           </span>
//                         </div>
//                         <div className="text-sm text-slate-400">
//                           Target: <span className="text-slate-300 font-medium">{metric.target}</span>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* AI Advisory */}
//               <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl p-6 border border-purple-500/30">
//                 <div className="flex items-start gap-4">
//                   <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
//                     <Zap className="w-6 h-6 text-purple-400" />
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="text-xl font-semibold text-white mb-3">{selectedKPI.aiAdvisory.title}</h3>
//                     <p className="text-slate-300 leading-relaxed mb-4">{selectedKPI.aiAdvisory.recommendation}</p>
                    
//                     <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
//                       <h4 className="text-sm font-semibold text-green-400 mb-2">Expected Impact</h4>
//                       <p className="text-slate-300 text-sm leading-relaxed">{selectedKPI.aiAdvisory.impact}</p>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <span className="text-sm text-slate-400">AI Confidence:</span>
//                       <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden max-w-xs">
//                         <div
//                           className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
//                           style={{ width: selectedKPI.aiAdvisory.confidence }}
//                         />
//                       </div>
//                       <span className="text-sm font-semibold text-green-400">{selectedKPI.aiAdvisory.confidence}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex flex-wrap gap-4">
//                 {selectedKPI.actions.map((action, idx) => (
//                   <button
//                     key={idx}
//                     onClick={() => handleAction(action)}
//                     className={`flex-1 min-w-[200px] px-6 py-4 rounded-xl font-semibold transition-all shadow-lg ${
//                       action.type === 'primary'
//                         ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
//                         : 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600'
//                     }`}
//                   >
//                     <div className="text-left">
//                       <div className="font-bold">{action.label}</div>
//                       <div className="text-sm opacity-90 mt-1">{action.description}</div>
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="sticky bottom-0 bg-slate-900/95 backdrop-blur-md p-4 border-t border-slate-700 flex items-center justify-end">
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }














import { useState } from 'react';
import KPIStat from '../ui/KPIStat';
import { useAppStore } from '../../store/appStore';
import { mockKPIs } from '../../mock/kpis';
import { X, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';

interface KPIDetail {
  id: string;
  label: string;
  value: string;
  trend: string;
  color: string;
  description: string;
  factoryMetrics: {
    name: string;
    current: string;
    target: string;
    status: 'good' | 'warning' | 'critical';
  }[];
  aiAdvisory: {
    title: string;
    recommendation: string;
    impact: string;
    confidence: string;
  };
  actions: {
    label: string;
    description: string;
    type: 'primary' | 'secondary';
  }[];
}

const kpiDetails: Record<string, KPIDetail> = {
  oee: {
    id: 'oee',
    label: 'Overall Equipment Effectiveness (OEE)',
    value: '82.5%',
    trend: '+2.3%',
    color: 'green',
    description: 'OEE measures the percentage of manufacturing time that is truly productive. It combines Availability, Performance, and Quality metrics to provide a comprehensive view of equipment effectiveness.',
    factoryMetrics: [
      {
        name: 'Availability',
        current: '89.2%',
        target: '90.0%',
        status: 'warning'
      },
      {
        name: 'Performance',
        current: '94.8%',
        target: '95.0%',
        status: 'warning'
      },
      {
        name: 'Quality (FPY)',
        current: '97.6%',
        target: '98.0%',
        status: 'warning'
      },
      {
        name: 'Planned Downtime',
        current: '4.2 hrs/day',
        target: '<4.0 hrs',
        status: 'critical'
      },
      {
        name: 'Unplanned Downtime',
        current: '2.8 hrs/day',
        target: '<2.0 hrs',
        status: 'critical'
      },
      {
        name: 'Minor Stops',
        current: '18 events/shift',
        target: '<15 events',
        status: 'warning'
      }
    ],
    aiAdvisory: {
      title: 'Critical Improvement Opportunity Detected',
      recommendation: 'Deploy AI-driven predictive maintenance on Oven Zone-3 and Packaging Line-2. Vibration analysis indicates bearing wear that will cause unplanned downtime within 72 hours. Implement automated parameter tuning for mixer speed (±3%) to reduce minor stops by 22%.',
      impact: 'Expected OEE improvement: 82.5% → 86.3% (+3.8 points). Estimated monthly savings: ₹4.2 lakh. Downtime reduction: 2.8 → 1.9 hrs/day.',
      confidence: '91%'
    },
    actions: [
      // {
      //   label: 'Apply AI Recommendations',
      //   description: 'Schedule predictive maintenance and enable auto-tuning',
      //   type: 'primary'
      // },
       {
        label: 'Prepare Detailed Report',
        description: 'Export OEE breakdown with root cause analysis',
        type: 'secondary'
      }
    ]
  },
  yet: {
    id: 'yet',
    label: 'Yield-Energy-Time (YET)',
    value: '91.2%',
    trend: '+1.8%',
    color: 'blue',
    description: 'YET is a composite metric combining Yield efficiency (good units vs total input), Energy consumption per unit, and Time efficiency across all production lines to measure overall manufacturing effectiveness.',
    factoryMetrics: [
      {
        name: 'Yield Efficiency',
        current: '94.8%',
        target: '96.0%',
        status: 'warning'
      },
      {
        name: 'Specific Energy Consumption',
        current: '2.87 kWh/kg',
        target: '<2.70 kWh/kg',
        status: 'warning'
      },
      {
        name: 'Cycle Time Efficiency',
        current: '88.5%',
        target: '90.0%',
        status: 'warning'
      },
      {
        name: 'Scrap Rate',
        current: '3.2%',
        target: '<2.5%',
        status: 'critical'
      },
      {
        name: 'Rework Rate',
        current: '2.1%',
        target: '<1.5%',
        status: 'warning'
      },
      {
        name: 'Energy per Good Unit',
        current: '3.03 kWh/kg',
        target: '<2.80 kWh/kg',
        status: 'critical'
      }
    ],
    aiAdvisory: {
      title: 'Multi-Dimensional Optimization Recommended',
      recommendation: '1) Reduce oven Zone-4 temperature by 2°C to save 180 kWh/day without impacting quality. 2) Deploy vision AI for inline defect detection to reduce scrap by 0.9 points. 3) Optimize dough resting time using ML model to improve yield by 1.2%.',
      impact: 'Expected YET improvement: 91.2% → 94.7% (+3.5 points). Energy savings: ₹38k/month. Material savings: ₹1.8 lakh/month. Total monthly impact: ₹2.18 lakh.',
      confidence: '88%'
    },
    actions: [
      // {
      //   label: 'Enable Energy Optimizer',
      //   description: 'Apply AI temperature and timing recommendations',
      //   type: 'primary'
      // },
      {
        label: 'Schedule Vision AI Pilot',
        description: 'Deploy inline defect detection on Line-1',
        type: 'secondary'
      }
    ]
  },
  wcm: {
    id: 'wcm',
    label: 'World Class Manufacturing Score',
    value: '76.8/100',
    trend: '+3.2',
    color: 'purple',
    description: 'WCM Score is a holistic metric evaluating 10 pillars: Safety, Cost Deployment, Quality, Delivery, People Development, Maintenance, Environment, and Industry 4.0/5.0 digital maturity across the entire manufacturing operation.',
    factoryMetrics: [
      {
        name: 'Safety Pillar',
        current: '82/100',
        target: '>85',
        status: 'warning'
      },
      {
        name: 'Cost Deployment',
        current: '75/100',
        target: '>80',
        status: 'warning'
      },
      {
        name: 'Quality Pillar',
        current: '68/100',
        target: '>75',
        status: 'critical'
      },
      {
        name: 'Delivery Pillar',
        current: '90/100',
        target: '>85',
        status: 'good'
      },
      {
        name: 'Maintenance Pillar',
        current: '65/100',
        target: '>75',
        status: 'critical'
      },
      {
        name: 'Environment Pillar',
        current: '88/100',
        target: '>80',
        status: 'good'
      }
    ],
    aiAdvisory: {
      title: 'Pillar-Specific Interventions Identified',
      recommendation: 'Quality Pillar (68): Deploy AI visual inspection to reduce DPMO from 3500 to 2200 (+5 points). Maintenance Pillar (65): Implement predictive maintenance to increase MTBF from 180 to 240 hrs (+5 points). Safety Pillar (82): Enable PPE compliance AI monitoring for +4 points.',
      impact: 'Expected WCM Score: 76.8 → 84.6 (+7.8 points). Quality improvement saves ₹3.2L/month. Maintenance optimization prevents ₹5.8L annual loss. Safety enhancement eliminates penalty risk of ₹12k/month.',
      confidence: '93%'
    },
    actions: [
      // {
      //   label: 'Open WCM Hub',
      //   description: 'View detailed pillar breakdown and AI roadmap',
      //   type: 'primary'
      // },
      {
        label: 'Apply Pillar Optimizations',
        description: 'Enable AI recommendations for all pillars',
        type: 'secondary'
      }
    ]
  },
  industry5: {
    id: 'industry5',
    label: 'Industry 5.0 Readiness',
    value: '68.3%',
    trend: '+5.1%',
    color: 'indigo',
    description: 'Industry 5.0 readiness assesses digital maturity, human-machine collaboration, sustainability practices, operational resilience, and ethical AI adoption across manufacturing operations to measure readiness for next-generation smart manufacturing.',
    factoryMetrics: [
      {
        name: 'Digital Twin Maturity',
        current: '72%',
        target: '>80%',
        status: 'warning'
      },
      {
        name: 'AI/ML Deployment',
        current: '65%',
        target: '>75%',
        status: 'warning'
      },
      {
        name: 'Human-AI Collaboration',
        current: '58%',
        target: '>70%',
        status: 'critical'
      },
      {
        name: 'Sustainability Index',
        current: '78%',
        target: '>75%',
        status: 'good'
      },
      {
        name: 'Cyber-Physical Security',
        current: '62%',
        target: '>80%',
        status: 'critical'
      },
      {
        name: 'Personalization Capability',
        current: '54%',
        target: '>65%',
        status: 'critical'
      }
    ],
    aiAdvisory: {
      title: 'Accelerated Transformation Pathway Available',
      recommendation: 'Prioritize: 1) Deploy operator AI copilots for real-time guidance (+12% human-AI collaboration). 2) Implement blockchain-based traceability for personalization (+8% capability). 3) Upgrade OT network segmentation and zero-trust architecture (+18% cyber-physical security).',
      impact: 'Expected Industry 5.0 Readiness: 68.3% → 79.5% (+11.2 points). Operator productivity improvement: +15%. Customer satisfaction (personalization): +22%. Cybersecurity risk reduction: 35%.',
      confidence: '85%'
    },
    actions: [
      // {
      //   label: 'Launch AI Copilot Program',
      //   description: 'Deploy operator assistance AI on 3 pilot lines',
      //   type: 'primary'
      // },
      // {
      //   label: 'View Transformation Roadmap',
      //   description: 'Access 12-month Industry 5.0 implementation plan',
      //   type: 'secondary'
      // }
    ]
  }
};

export default function OverviewKPIs() {
  const { openModal } = useAppStore();
  const [selectedKPI, setSelectedKPI] = useState<KPIDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleKPIClick = (kpiKey: string) => {
    const detail = kpiDetails[kpiKey];
    if (detail) {
      setSelectedKPI(detail);
      setIsModalOpen(true);
      // Keep existing modal behavior (no reduction)
      try {
        openModal(`kpi-detail-${kpiKey}`);
      } catch {
        // Fallback to local modal
      }
    }
  };

  const handleAction = (action: typeof kpiDetails.oee.actions[0]) => {
    if (action.type === 'primary') {
      if (selectedKPI?.id === 'wcm') {
        // Navigate to WCM Hub
        openModal('wcm-hub');
        setIsModalOpen(false);
      } else {
        alert(`✓ ${action.label}: ${action.description}\n\nSimulation: AI recommendations applied successfully. Monitoring live impact...`);
      }
    } else {
      alert(`✓ ${action.label}: ${action.description}\n\nGenerating detailed analytics report...`);
    }
  };

  const getStatusColor = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good':
        return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'warning':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'critical':
        return 'text-red-400 bg-red-500/10 border-red-500/30';
    }
  };

  const getStatusIcon = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case 'critical':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Make top 4 KPIs clickable with visible borders */}
        <div
          onClick={() => handleKPIClick('oee')}
          className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl p-4 border-2 border-blue-500/30 rounded-lg"
        >
          <KPIStat
            label="OEE"
            value="82.5%"
            trend="+2.3%"
            color="green"
          />
        </div>
        
        <div
          onClick={() => handleKPIClick('yet')}
          className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl p-4 border-2 border-blue-500/30 rounded-lg"
        >
          <KPIStat
            label="YET"
            value="91.2%"
            trend="+1.8%"
            color="blue"
          />
        </div>

        <div
          onClick={() => handleKPIClick('wcm')}
          className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl p-4 border-2 border-blue-500/30 rounded-lg"
        >
          <KPIStat
            label="WCM"
            value="76.8"
            trend="+3.2"
            color="purple"
          />
        </div>

        <div
          onClick={() => handleKPIClick('industry5')}
          className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl p-4 border-2 border-blue-500/30 rounded-lg"
        >
          <KPIStat
            label="Industry 5.0"
            value="68.3%"
            trend="+5.1%"
            color="indigo"
          />
        </div>
      </div>

      {/* Detail Modal */}
      {isModalOpen && selectedKPI && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 shadow-2xl max-h-[90vh] overflow-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-md flex items-center justify-between p-6 border-b border-slate-700">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-${selectedKPI.color}-500/20 border border-${selectedKPI.color}-500/30`}>
                  <TrendingUp className={`w-6 h-6 text-${selectedKPI.color}-400`} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedKPI.label}</h2>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-3xl font-bold text-green-400">{selectedKPI.value}</span>
                    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium border border-green-500/30">
                      {selectedKPI.trend}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6 text-slate-300" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Description */}
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                <p className="text-slate-300 leading-relaxed">{selectedKPI.description}</p>
              </div>

              {/* Factory Metrics Grid */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  Live Factory Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedKPI.factoryMetrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-sm text-slate-400 font-medium">{metric.name}</span>
                        {getStatusIcon(metric.status)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-white">{metric.current}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getStatusColor(metric.status)}`}>
                            {metric.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-slate-400">
                          Target: <span className="text-slate-300 font-medium">{metric.target}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Advisory */}
              <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl p-6 border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
                    <Zap className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">{selectedKPI.aiAdvisory.title}</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">{selectedKPI.aiAdvisory.recommendation}</p>
                    
                    <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 mb-4">
                      <h4 className="text-sm font-semibold text-green-400 mb-2">Expected Impact</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{selectedKPI.aiAdvisory.impact}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-400">AI Confidence:</span>
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden max-w-xs">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                          style={{ width: selectedKPI.aiAdvisory.confidence }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-green-400">{selectedKPI.aiAdvisory.confidence}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {selectedKPI.actions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAction(action)}
                    className={`flex-1 min-w-[200px] px-6 py-4 rounded-xl font-semibold transition-all shadow-lg ${
                      action.type === 'primary'
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                        : 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600'
                    }`}
                  >
                    <div className="text-left">
                      <div className="font-bold">{action.label}</div>
                      <div className="text-sm opacity-90 mt-1">{action.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-slate-900/95 backdrop-blur-md p-4 border-t border-slate-700 flex items-center justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
