// import { useState } from 'react';
// import { ArrowLeft, Zap, Gauge, TrendingDown, AlertTriangle, CheckCircle, Activity, Wind, Snowflake, Flame, DollarSign } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import KPIStat from '../components/ui/KPIStat';

// export default function EnergyUtilities() {
//   const navigate = useNavigate();
//   const [activeOptimization, setActiveOptimization] = useState<string | null>(null);

//   const applyOptimization = (id: string, message: string) => {
//     setActiveOptimization(id);
//     setTimeout(() => {
//       alert(`✓ ${message}`);
//       setActiveOptimization(null);
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
//       <button
//         onClick={() => navigate('/shared-services')}
//         className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
//       >
//         <ArrowLeft size={20} />
//         <span>Back to Shared Services</span>
//       </button>

//       <div className="mb-8">
//         <h1 className="text-4xl font-bold text-white mb-2">Energy & Utilities Orchestration</h1>
//         <p className="text-slate-300">Unified control for power quality, thermal systems, and demand response</p>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">SEC (kWh/kg)</div>
//           <div className="text-3xl font-bold text-blue-400">2.87</div>
//           <div className="text-xs text-green-400 flex items-center gap-1 mt-1">
//             <TrendingDown size={14} />
//             -4.2% vs baseline
//           </div>
//         </div>
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">kWh Avoided Today</div>
//           <div className="text-3xl font-bold text-green-400">438</div>
//           <div className="text-xs text-slate-400 mt-1">₹3,680 saved</div>
//         </div>
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Peak kVA vs Contract</div>
//           <div className="text-3xl font-bold text-yellow-400">1,184</div>
//           <div className="text-xs text-slate-400 mt-1">1,200 kVA limit</div>
//         </div>
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Power Factor</div>
//           <div className="text-3xl font-bold text-yellow-400">0.92</div>
//           <div className="text-xs text-yellow-400 mt-1">Below 0.95 target</div>
//         </div>
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">IAQ Compliance</div>
//           <div className="text-3xl font-bold text-green-400">99.2%</div>
//           <div className="text-xs text-green-400 mt-1">All zones in spec</div>
//         </div>
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">CHW COP / ΔT</div>
//           <div className="text-3xl font-bold text-blue-400">4.2 / 8.5°C</div>
//           <div className="text-xs text-yellow-400 mt-1">ΔT low, fouling</div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//         <div className="lg:col-span-2 bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Activity className="text-blue-400" />
//             Tariff-Aligned Demand Response (Next 24 Hours)
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
//               <div className="flex gap-1 h-32 items-end mb-2">
//                 {Array.from({ length: 24 }).map((_, i) => {
//                   const isPeak = i >= 18 && i <= 21;
//                   const baseLoad = 800 + Math.sin(i / 24 * Math.PI * 2) * 200;
//                   const peakAdd = isPeak ? 300 : i >= 9 && i <= 17 ? 150 : 0;
//                   const totalLoad = baseLoad + peakAdd;
//                   const height = (totalLoad / 1300) * 100;
//                   const color = isPeak ? 'bg-red-500/80' : i >= 9 && i <= 17 ? 'bg-yellow-500/80' : 'bg-green-500/80';
//                   return (
//                     <div key={i} className="flex-1 flex flex-col items-center group relative">
//                       <div className={`w-full ${color} rounded-t transition-all group-hover:opacity-80`} style={{ height: `${height}%` }} />
//                       <div className="text-xs text-slate-400 mt-1">{i}</div>
//                       <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
//                         {Math.round(totalLoad)} kW
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//               <div className="flex items-center justify-between text-xs">
//                 <div className="flex items-center gap-4">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-green-500/80 rounded"></div>
//                     <span className="text-slate-400">Off-Peak</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-yellow-500/80 rounded"></div>
//                     <span className="text-slate-400">Mid-Peak</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-red-500/80 rounded"></div>
//                     <span className="text-slate-400">Peak (18:00-21:00)</span>
//                   </div>
//                 </div>
//                 <div className="text-slate-400">Hover for details</div>
//               </div>
//             </div>
//             <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-4">
//               <div className="flex items-start gap-3">
//                 <Snowflake className="text-blue-400 mt-1" size={20} />
//                 <div className="flex-1">
//                   <h4 className="font-semibold text-white mb-1">Pre-Cool Pack Cold Room 2 Before Peak</h4>
//                   <p className="text-sm text-slate-300 mb-3">
//                     Lower temp by 1.5°C before 18:00 peak, allow 90-min compressor pause. Max temp drift 0.6°C.
//                   </p>
//                   <div className="flex items-center gap-4 mb-3 text-sm">
//                     <span className="text-green-400">Expected savings: 62 kWh, ₹520</span>
//                     <span className="text-slate-400">Peak window: 18:00-21:00</span>
//                   </div>
//                   <button
//                     onClick={() => applyOptimization('precool', 'Pre-cooling initiated. Cold room will reach -2.5°C by 17:45. Compressor will pause at 18:00 with auto-revert if temp exceeds -1.4°C.')}
//                     disabled={activeOptimization === 'precool'}
//                     className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded transition-colors"
//                   >
//                     {activeOptimization === 'precool' ? 'Applying...' : 'Apply Pre-Cool Strategy'}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Zap className="text-yellow-400" />
//             Power Quality Status
//           </h3>
//           <div className="space-y-4">
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Current Demand</div>
//               <div className="text-2xl font-bold text-white">1,184 kVA</div>
//               <div className="text-xs text-green-400 mt-1">16 kVA below contract limit</div>
//             </div>
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Power Factor</div>
//               <div className="text-2xl font-bold text-yellow-400">0.92</div>
//               <div className="text-xs text-yellow-400 mt-1">Penalty: ₹12k/month</div>
//             </div>
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">THD-V (Voltage)</div>
//               <div className="text-2xl font-bold text-green-400">4.2%</div>
//               <div className="text-xs text-green-400 mt-1">Within IEEE 519 limits</div>
//             </div>
//             <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3">
//               <div className="text-sm font-semibold text-yellow-400 mb-1">Advisory</div>
//               <p className="text-xs text-slate-300">Install APFC capacitor bank to lift PF above 0.95. ROI: 18 months.</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Wind className="text-cyan-400" />
//             Fleet Orchestration & Sequencing
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-slate-700/30 rounded p-4 border border-blue-500/10">
//               <div className="flex justify-between items-start mb-2">
//                 <div>
//                   <div className="font-semibold text-white">Chiller-A (Lead)</div>
//                   <div className="text-sm text-slate-400">300 TR capacity</div>
//                 </div>
//                 <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">Running</span>
//               </div>
//               <div className="grid grid-cols-3 gap-2 text-xs">
//                 <div>
//                   <div className="text-slate-400">Load</div>
//                   <div className="text-white font-semibold">78%</div>
//                 </div>
//                 <div>
//                   <div className="text-slate-400">COP</div>
//                   <div className="text-white font-semibold">4.2</div>
//                 </div>
//                 <div>
//                   <div className="text-slate-400">kW</div>
//                   <div className="text-white font-semibold">195</div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-slate-700/30 rounded p-4 border border-blue-500/10">
//               <div className="flex justify-between items-start mb-2">
//                 <div>
//                   <div className="font-semibold text-white">Chiller-B (Standby)</div>
//                   <div className="text-sm text-slate-400">300 TR capacity</div>
//                 </div>
//                 <span className="px-2 py-1 bg-slate-500/20 text-slate-400 text-xs rounded">Ready</span>
//               </div>
//               <div className="text-xs text-slate-400">Next start: 16:30 (load split)</div>
//             </div>

//             <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4">
//               <h4 className="font-semibold text-white mb-2 text-sm">Optimization Available</h4>
//               <p className="text-xs text-slate-300 mb-2">
//                 Stagger chiller starts by 8 minutes to avoid peak shave of 45 kW. Predicted savings: ₹2,400/month.
//               </p>
//               <button
//                 onClick={() => applyOptimization('sequence', 'Fleet sequencing updated. Chiller-B start delayed to 16:38. Peak demand reduced by 45 kW.')}
//                 disabled={activeOptimization === 'sequence'}
//                 className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white text-sm rounded transition-colors"
//               >
//                 {activeOptimization === 'sequence' ? 'Applying...' : 'Apply Sequencing'}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Snowflake className="text-blue-400" />
//             CHW ΔT Optimizer & Coil Health
//           </h3>
//           <div className="space-y-3">
//             <div className="grid grid-cols-2 gap-3">
//               <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//                 <div className="text-sm text-slate-400 mb-1">Current ΔT</div>
//                 <div className="text-2xl font-bold text-yellow-400">8.5°C</div>
//                 <div className="text-xs text-slate-400 mt-1">Target: 10.0°C</div>
//               </div>
//               <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//                 <div className="text-sm text-slate-400 mb-1">Current COP</div>
//                 <div className="text-2xl font-bold text-yellow-400">4.2</div>
//                 <div className="text-xs text-slate-400 mt-1">Target: 4.5</div>
//               </div>
//             </div>

//             <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-4">
//               <div className="flex items-start gap-3">
//                 <AlertTriangle className="text-red-400 mt-1" size={20} />
//                 <div>
//                   <div className="font-semibold text-red-400 mb-1">Low ΔT Syndrome Detected</div>
//                   <p className="text-sm text-slate-300 mb-2">
//                     ΔT degraded from 10.0°C to 8.5°C over 14 days. Coil fouling suspected in AHU-3 and AHU-7.
//                   </p>
//                   <div className="text-xs text-slate-400">Impact: COP reduced by 7%, wasting ~15 kW continuously</div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-green-500/10 border border-green-500/30 rounded p-4">
//               <h4 className="font-semibold text-white mb-2 text-sm">Optimization Strategy</h4>
//               <p className="text-xs text-slate-300 mb-3">
//                 Reduce secondary pump speed by 6% to lift ΔT to 10.0°C. Expected COP improvement: 4.2 → 4.4. Savings: 12 kW (₹8k/month).
//               </p>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => applyOptimization('dt', 'Pump speed reduced to 94%. ΔT rising toward 10.0°C. COP now 4.3 and improving. Tunnel exit temp stable within band.')}
//                   disabled={activeOptimization === 'dt'}
//                   className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-sm rounded transition-colors"
//                 >
//                   {activeOptimization === 'dt' ? 'Applying...' : 'Apply Optimization'}
//                 </button>
//                 <button
//                   onClick={() => applyOptimization('cleaning', 'Coil cleaning scheduled for AHU-3 and AHU-7. Maintenance window: This Saturday 22:00-06:00. Chemical cleaning approved. Expected ΔT recovery: 8.5°C → 9.8°C. COP improvement: +5%. Work order #WO-3952 created.')}
//                   disabled={activeOptimization === 'cleaning'}
//                   className="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-800 text-white text-sm rounded transition-colors"
//                 >
//                   {activeOptimization === 'cleaning' ? 'Scheduling...' : 'Schedule Coil Cleaning'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Flame className="text-orange-400" />
//             Heat Recovery & Leaks
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Flue Gas Temp</div>
//               <div className="text-2xl font-bold text-red-400">195°C</div>
//               <div className="text-xs text-red-400 mt-1">Target: &lt;180°C</div>
//             </div>
//             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
//               <div className="font-semibold text-yellow-400 mb-1 text-sm">Heat Recovery Opportunity</div>
//               <p className="text-xs text-slate-300">High flue gas temp indicates poor heat recovery. Install economizer to capture waste heat. Savings: ₹45k/month.</p>
//             </div>

//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10 mt-4">
//               <div className="text-sm text-slate-400 mb-1">Compressed Air Leak Index</div>
//               <div className="text-2xl font-bold text-red-400">12.3%</div>
//               <div className="text-xs text-red-400 mt-1">Target: &lt;10%</div>
//             </div>
//             <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-3">
//               <div className="font-semibold text-red-400 mb-1 text-sm">High Leak Rate</div>
//               <p className="text-xs text-slate-300 mb-2">12.3% air leakage. Est. cost: ₹2.8L/year wasted.</p>
//               <button
//                 onClick={() => applyOptimization('survey', 'Ultrasonic leak survey scheduled for tomorrow 06:00-10:00 during production downtime. Survey team assigned. Expected to identify 15-20 leak locations. Repair work order auto-generated upon completion. Estimated annual savings: ₹2.8L after repairs.')}
//                 disabled={activeOptimization === 'survey'}
//                 className="px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeOptimization === 'survey' ? 'Scheduling...' : 'Schedule Ultrasonic Survey'}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Gauge className="text-green-400" />
//             IAQ & Setpoint Optimizer
//           </h3>
//           <div className="space-y-3">
//             <div className="grid grid-cols-3 gap-2">
//               <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
//                 <div className="text-xs text-slate-400">Temp</div>
//                 <div className="text-lg font-bold text-green-400">22°C</div>
//               </div>
//               <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
//                 <div className="text-xs text-slate-400">RH</div>
//                 <div className="text-lg font-bold text-yellow-400">55%</div>
//               </div>
//               <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
//                 <div className="text-xs text-slate-400">CO₂</div>
//                 <div className="text-lg font-bold text-green-400">350 ppm</div>
//               </div>
//             </div>

//             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
//               <div className="font-semibold text-yellow-400 mb-1 text-sm">RH Below Spec</div>
//               <p className="text-xs text-slate-300 mb-2">Lamination room RH 55% (target 60-70%). Dough quality at risk.</p>
//               <button
//                 onClick={() => applyOptimization('humidifier', 'Humidifier setpoint adjusted to 65% RH. Steam flow increasing. Lamination room RH will reach target in 15 minutes. BMS monitoring active. Auto-alert if RH exceeds 72% or drops below 58%. Dough quality parameters back to optimal range.')}
//                 disabled={activeOptimization === 'humidifier'}
//                 className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeOptimization === 'humidifier' ? 'Adjusting...' : 'Adjust Humidifier to 65%'}
//               </button>
//             </div>

//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Filter ΔP</div>
//               <div className="text-2xl font-bold text-yellow-400">125 Pa</div>
//               <div className="text-xs text-yellow-400 mt-1">EOL in 3 days (150 Pa limit)</div>
//             </div>

//             <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
//               <div className="font-semibold text-green-400 mb-1 text-sm">Free-Cooling Available</div>
//               <p className="text-xs text-slate-300">Outdoor temp 18°C. Enable CHW bypass to save 8 kW for next 4 hours.</p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <DollarSign className="text-green-400" />
//             Savings Ledger
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-green-500/10 rounded p-4 border border-green-500/30">
//               <div className="text-sm text-slate-400 mb-1">Today's Savings</div>
//               <div className="text-3xl font-bold text-green-400">438 kWh</div>
//               <div className="text-lg text-green-400 mt-1">₹3,680</div>
//             </div>

//             <div className="space-y-2 text-sm">
//               <div className="flex justify-between items-center py-2 border-b border-slate-700">
//                 <span className="text-slate-300">Pre-cooling DR</span>
//                 <span className="text-green-400 font-semibold">62 kWh</span>
//               </div>
//               <div className="flex justify-between items-center py-2 border-b border-slate-700">
//                 <span className="text-slate-300">ΔT Optimization</span>
//                 <span className="text-green-400 font-semibold">96 kWh</span>
//               </div>
//               <div className="flex justify-between items-center py-2 border-b border-slate-700">
//                 <span className="text-slate-300">Fleet Sequencing</span>
//                 <span className="text-green-400 font-semibold">45 kWh</span>
//               </div>
//               <div className="flex justify-between items-center py-2 border-b border-slate-700">
//                 <span className="text-slate-300">Free-Cooling</span>
//                 <span className="text-green-400 font-semibold">235 kWh</span>
//               </div>
//             </div>

//             <div className="bg-blue-500/10 rounded p-3 border border-blue-500/30 mt-4">
//               <div className="text-sm font-semibold text-blue-400 mb-1">This Month</div>
//               <div className="text-2xl font-bold text-white">12,450 kWh</div>
//               <div className="text-sm text-slate-300 mt-1">₹1.05 lakh saved</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useMemo } from "react";
import { ArrowLeft, Zap, Gauge, TrendingDown, AlertTriangle, CheckCircle, Activity, Wind, Snowflake, Flame, DollarSign } from "lucide-react";
import { useNavigate } from "react-router-dom";
import KPIStat from "../components/ui/KPIStat";

export default function EnergyUtilities() {
  const navigate = useNavigate();
  const [activeOptimization, setActiveOptimization] = useState<string | null>(null);

  const applyOptimization = (id: string, message: string) => {
    setActiveOptimization(id);
    setTimeout(() => {
      alert(`✓ ${message}`);
      setActiveOptimization(null);
    }, 1500);
  };

  // Precompute 24h chart data once per render for stability and visibility
  const demandHours = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const isPeak = i >= 18 && i <= 21;
      const baseLoad = 800 + Math.sin((i / 24) * Math.PI * 2) * 200;
      const peakAdd = isPeak ? 300 : i >= 9 && i <= 17 ? 150 : 0;
      const totalLoad = baseLoad + peakAdd;
      const heightPct = Math.max(2, Math.min(100, (totalLoad / 1300) * 100)); // clamp so bars are always visible
      const color = isPeak ? "bg-red-500/80" : i >= 9 && i <= 17 ? "bg-yellow-500/80" : "bg-green-500/80";
      return {
        hour: i,
        totalLoad: Math.round(totalLoad),
        heightPct,
        color,
        isPeak,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <button
        onClick={() => navigate("/shared-services")}
        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back to Shared Services</span>
      </button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Energy & Utilities Orchestration</h1>
        <p className="text-slate-300">Unified control for power quality, thermal systems, and demand response</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">SEC (kWh/kg)</div>
          <div className="text-3xl font-bold text-blue-400">2.87</div>
          <div className="text-xs text-green-400 flex items-center gap-1 mt-1">
            <TrendingDown size={14} />
            -4.2% vs baseline
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">kWh Avoided Today</div>
          <div className="text-3xl font-bold text-green-400">438</div>
          <div className="text-xs text-slate-400 mt-1">₹3,680 saved</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Peak kVA vs Contract</div>
          <div className="text-3xl font-bold text-yellow-400">1,184</div>
          <div className="text-xs text-slate-400 mt-1">1,200 kVA limit</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Power Factor</div>
          <div className="text-3xl font-bold text-yellow-400">0.92</div>
          <div className="text-xs text-yellow-400 mt-1">Below 0.95 target</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">IAQ Compliance</div>
          <div className="text-3xl font-bold text-green-400">99.2%</div>
          <div className="text-xs text-green-400 mt-1">All zones in spec</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">CHW COP / ΔT</div>
          <div className="text-3xl font-bold text-blue-400">4.2 / 8.5°C</div>
          <div className="text-xs text-yellow-400 mt-1">ΔT low, fouling</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Activity className="text-blue-400" />
            Tariff-Aligned Demand Response (Next 24 Hours)
          </h3>
          <div className="space-y-3">
            <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
              <div className="flex gap-1 h-40 md:h-48 items-end mb-2 relative overflow-visible">
                {demandHours.map((h) => (
                  <div
                    key={`hour-${h.hour}`}
                    className="flex-1 h-full flex flex-col items-center group relative"
                    aria-label={`Hour ${h.hour}, ${h.totalLoad} kilowatts`}
                  >
                    <div
                      className={`w-full ${h.color} rounded-t transition-all group-hover:opacity-80`}
                      style={{ height: `${h.heightPct}%` }}
                      title={`${h.totalLoad} kW at ${h.hour}:00`}
                      aria-label={`${h.totalLoad} kW at ${h.hour}:00`}
                    />
                    <div className="text-xs text-slate-400 mt-1">{h.hour}</div>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 shadow-md pointer-events-none">
                      {h.totalLoad} kW @ {h.hour}:00
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500/80 rounded"></div>
                    <span className="text-slate-400">Off-Peak</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500/80 rounded"></div>
                    <span className="text-slate-400">Mid-Peak</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500/80 rounded"></div>
                    <span className="text-slate-400">Peak (18:00-21:00)</span>
                  </div>
                </div>
                <div className="text-slate-400">Hover for details</div>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-4">
              <div className="flex items-start gap-3">
                <Snowflake className="text-blue-400 mt-1" size={20} />
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1">Pre-Cool Pack Cold Room 2 Before Peak</h4>
                  <p className="text-sm text-slate-300 mb-3">
                    Lower temp by 1.5°C before 18:00 peak, allow 90-min compressor pause. Max temp drift 0.6°C.
                  </p>
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <span className="text-green-400">Expected savings: 62 kWh, ₹520</span>
                    <span className="text-slate-400">Peak window: 18:00-21:00</span>
                  </div>
                  <button
                    onClick={() =>
                      applyOptimization(
                        "precool",
                        "Pre-cooling initiated. Cold room will reach -2.5°C by 17:45. Compressor will pause at 18:00 with auto-revert if temp exceeds -1.4°C."
                      )
                    }
                    disabled={activeOptimization === "precool"}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded transition-colors"
                  >
                    {activeOptimization === "precool" ? "Applying..." : "Apply Pre-Cool Strategy"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Zap className="text-yellow-400" />
            Power Quality Status
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Current Demand</div>
              <div className="text-2xl font-bold text-white">1,184 kVA</div>
              <div className="text-xs text-green-400 mt-1">16 kVA below contract limit</div>
            </div>
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Power Factor</div>
              <div className="text-2xl font-bold text-yellow-400">0.92</div>
              <div className="text-xs text-yellow-400 mt-1">Penalty: ₹12k/month</div>
            </div>
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">THD-V (Voltage)</div>
              <div className="text-2xl font-bold text-green-400">4.2%</div>
              <div className="text-xs text-green-400 mt-1">Within IEEE 519 limits</div>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3">
              <div className="text-sm font-semibold text-yellow-400 mb-1">Advisory</div>
              <p className="text-xs text-slate-300">Install APFC capacitor bank to lift PF above 0.95. ROI: 18 months.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Wind className="text-cyan-400" />
            Fleet Orchestration & Sequencing
          </h3>
          <div className="space-y-3">
            <div className="bg-slate-700/30 rounded p-4 border border-blue-500/10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-white">Chiller-A (Lead)</div>
                  <div className="text-sm text-slate-400">300 TR capacity</div>
                </div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">Running</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="text-slate-400">Load</div>
                  <div className="text-white font-semibold">78%</div>
                </div>
                <div>
                  <div className="text-slate-400">COP</div>
                  <div className="text-white font-semibold">4.2</div>
                </div>
                <div>
                  <div className="text-slate-400">kW</div>
                  <div className="text-white font-semibold">195</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/30 rounded p-4 border border-blue-500/10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-white">Chiller-B (Standby)</div>
                  <div className="text-sm text-slate-400">300 TR capacity</div>
                </div>
                <span className="px-2 py-1 bg-slate-500/20 text-slate-400 text-xs rounded">Ready</span>
              </div>
              <div className="text-xs text-slate-400">Next start: 16:30 (load split)</div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4">
              <h4 className="font-semibold text-white mb-2 text-sm">Optimization Available</h4>
              <p className="text-xs text-slate-300 mb-2">
                Stagger chiller starts by 8 minutes to avoid peak shave of 45 kW. Predicted savings: ₹2,400/month.
              </p>
              <button
                onClick={() =>
                  applyOptimization("sequence", "Fleet sequencing updated. Chiller-B start delayed to 16:38. Peak demand reduced by 45 kW.")
                }
                disabled={activeOptimization === "sequence"}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white text-sm rounded transition-colors"
              >
                {activeOptimization === "sequence" ? "Applying..." : "Apply Sequencing"}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Snowflake className="text-blue-400" />
            CHW ΔT Optimizer & Coil Health
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
                <div className="text-sm text-slate-400 mb-1">Current ΔT</div>
                <div className="text-2xl font-bold text-yellow-400">8.5°C</div>
                <div className="text-xs text-slate-400 mt-1">Target: 10.0°C</div>
              </div>
              <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
                <div className="text-sm text-slate-400 mb-1">Current COP</div>
                <div className="text-2xl font-bold text-yellow-400">4.2</div>
                <div className="text-xs text-slate-400 mt-1">Target: 4.5</div>
              </div>
            </div>

            <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-red-400 mt-1" size={20} />
                <div>
                  <div className="font-semibold text-red-400 mb-1">Low ΔT Syndrome Detected</div>
                  <p className="text-sm text-slate-300 mb-2">
                    ΔT degraded from 10.0°C to 8.5°C over 14 days. Coil fouling suspected in AHU-3 and AHU-7.
                  </p>
                  <div className="text-xs text-slate-400">Impact: COP reduced by 7%, wasting ~15 kW continuously</div>
                </div>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/30 rounded p-4">
              <h4 className="font-semibold text-white mb-2 text-sm">Optimization Strategy</h4>
              <p className="text-xs text-slate-300 mb-3">
                Reduce secondary pump speed by 6% to lift ΔT to 10.0°C. Expected COP improvement: 4.2 → 4.4. Savings: 12 kW (₹8k/month).
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    applyOptimization(
                      "dt",
                      "Pump speed reduced to 94%. ΔT rising toward 10.0°C. COP now 4.3 and improving. Tunnel exit temp stable within band."
                    )
                  }
                  disabled={activeOptimization === "dt"}
                  className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-sm rounded transition-colors"
                >
                  {activeOptimization === "dt" ? "Applying..." : "Apply Optimization"}
                </button>
                <button
                  onClick={() =>
                    applyOptimization(
                      "cleaning",
                      "Coil cleaning scheduled for AHU-3 and AHU-7. Maintenance window: This Saturday 22:00-06:00. Chemical cleaning approved. Expected ΔT recovery: 8.5°C → 9.8°C. COP improvement: +5%. Work order #WO-3952 created."
                    )
                  }
                  disabled={activeOptimization === "cleaning"}
                  className="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-800 text-white text-sm rounded transition-colors"
                >
                  {activeOptimization === "cleaning" ? "Scheduling..." : "Schedule Coil Cleaning"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Flame className="text-orange-400" />
            Heat Recovery & Leaks
          </h3>
          <div className="space-y-3">
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Flue Gas Temp</div>
              <div className="text-2xl font-bold text-red-400">195°C</div>
              <div className="text-xs text-red-400 mt-1">Target: &lt;180°C</div>
            </div>
            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
              <div className="font-semibold text-yellow-400 mb-1 text-sm">Heat Recovery Opportunity</div>
              <p className="text-xs text-slate-300">
                High flue gas temp indicates poor heat recovery. Install economizer to capture waste heat. Savings: ₹45k/month.
              </p>
            </div>

            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10 mt-4">
              <div className="text-sm text-slate-400 mb-1">Compressed Air Leak Index</div>
              <div className="text-2xl font-bold text-red-400">12.3%</div>
              <div className="text-xs text-red-400 mt-1">Target: &lt;10%</div>
            </div>
            <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-3">
              <div className="font-semibold text-red-400 mb-1 text-sm">High Leak Rate</div>
              <p className="text-xs text-slate-300 mb-2">12.3% air leakage. Est. cost: ₹2.8L/year wasted.</p>
              <button
                onClick={() =>
                  applyOptimization(
                    "survey",
                    "Ultrasonic leak survey scheduled for tomorrow 06:00-10:00 during production downtime. Survey team assigned. Expected to identify 15-20 leak locations. Repair work order auto-generated upon completion. Estimated annual savings: ₹2.8L after repairs."
                  )
                }
                disabled={activeOptimization === "survey"}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeOptimization === "survey" ? "Scheduling..." : "Schedule Ultrasonic Survey"}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Gauge className="text-green-400" />
            IAQ & Setpoint Optimizer
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
                <div className="text-xs text-slate-400">Temp</div>
                <div className="text-lg font-bold text-green-400">22°C</div>
              </div>
              <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
                <div className="text-xs text-slate-400">RH</div>
                <div className="text-lg font-bold text-yellow-400">55%</div>
              </div>
              <div className="bg-slate-700/30 rounded p-2 border border-blue-500/10">
                <div className="text-xs text-slate-400">CO₂</div>
                <div className="text-lg font-bold text-green-400">350 ppm</div>
              </div>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
              <div className="font-semibold text-yellow-400 mb-1 text-sm">RH Below Spec</div>
              <p className="text-xs text-slate-300 mb-2">Lamination room RH 55% (target 60-70%). Dough quality at risk.</p>
              <button
                onClick={() =>
                  applyOptimization(
                    "humidifier",
                    "Humidifier setpoint adjusted to 65% RH. Steam flow increasing. Lamination room RH will reach target in 15 minutes. BMS monitoring active. Auto-alert if RH exceeds 72% or drops below 58%. Dough quality parameters back to optimal range."
                  )
                }
                disabled={activeOptimization === "humidifier"}
                className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeOptimization === "humidifier" ? "Adjusting..." : "Adjust Humidifier to 65%"}
              </button>
            </div>

            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Filter ΔP</div>
              <div className="text-2xl font-bold text-yellow-400">125 Pa</div>
              <div className="text-xs text-yellow-400 mt-1">EOL in 3 days (150 Pa limit)</div>
            </div>

            <div className="bg-green-500/10 border border-green-500/30 rounded p-3">
              <div className="font-semibold text-green-400 mb-1 text-sm">Free-Cooling Available</div>
              <p className="text-xs text-slate-300">Outdoor temp 18°C. Enable CHW bypass to save 8 kW for next 4 hours.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <DollarSign className="text-green-400" />
            Savings Ledger
          </h3>
          <div className="space-y-3">
            <div className="bg-green-500/10 rounded p-4 border border-green-500/30">
              <div className="text-sm text-slate-400 mb-1">Today's Savings</div>
              <div className="text-3xl font-bold text-green-400">438 kWh</div>
              <div className="text-lg text-green-400 mt-1">₹3,680</div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-slate-300">Pre-cooling DR</span>
                <span className="text-green-400 font-semibold">62 kWh</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-slate-300">ΔT Optimization</span>
                <span className="text-green-400 font-semibold">96 kWh</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-slate-300">Fleet Sequencing</span>
                <span className="text-green-400 font-semibold">45 kWh</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-slate-300">Free-Cooling</span>
                <span className="text-green-400 font-semibold">235 kWh</span>
              </div>
            </div>

            <div className="bg-blue-500/10 rounded p-3 border border-blue-500/30 mt-4">
              <div className="text-sm font-semibold text-blue-400 mb-1">This Month</div>
              <div className="text-2xl font-bold text-white">12,450 kWh</div>
              <div className="text-sm text-slate-300 mt-1">₹1.05 lakh saved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
