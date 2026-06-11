// import { useAppStore } from '../../store/appStore';
// import { Truck, Scale, Package, Factory, Gift, CheckCircle, Warehouse, TruckIcon, Globe } from 'lucide-react';

// const stages = [
//   {
//     id: 'rm-unloading',
//     label: 'Raw Material Unloading',
//     icon: Truck,
//     emoji: '🚚',
//     status: 'In Progress',
//     statusColor: 'yellow',
//     info: 'Supplier & batch details, lot temperature, visual inspection notes',
//     alerts: 'Delays, contamination, wrong material ID',
//     stats: '2 trucks unloading'
//   },
//   {
//     id: 'weighing-qc',
//     label: 'Weighing & Quality Check',
//     icon: Scale,
//     emoji: '📦',
//     status: 'Normal',
//     statusColor: 'green',
//     info: 'Weight logs, QC results, moisture/protein levels, batch approvals',
//     alerts: 'Deviations beyond tolerance',
//     stats: '91.2 tons stock'
//   },
//   {
//     id: 'storage-prep',
//     label: 'Material Storage & Preparation',
//     icon: Package,
//     emoji: '🧺',
//     status: 'Normal',
//     statusColor: 'green',
//     info: 'Storage temp/humidity, FIFO compliance',
//     alerts: 'Temp excursions, nearing expiry',
//     stats: ''
//   },
//   {
//     id: 'manufacturing',
//     label: 'Manufacturing / Processing',
//     icon: Factory,
//     emoji: '🏭',
//     status: 'Active',
//     statusColor: 'blue',
//     info: 'Running product type, machine utilization, shift status',
//     alerts: 'Equipment deviation, process halt',
//     stats: '3 batches running'
//   },
//   {
//     id: 'packaging',
//     label: 'Packaging Line',
//     icon: Gift,
//     emoji: '🎁',
//     status: 'Active',
//     statusColor: 'blue',
//     info: 'Packaging material use, line speed, label verification, defect rate',
//     alerts: 'Label mismatch, seal temp issue',
//     stats: ''
//   },
//   {
//     id: 'qa-release',
//     label: 'Quality Assurance & Batch Release',
//     icon: CheckCircle,
//     emoji: '✓',
//     status: 'Testing',
//     statusColor: 'yellow',
//     info: 'Microbial & chemical test results, batch approvals',
//     alerts: 'Hold notices, delayed approval',
//     stats: '1 batch pending'
//   },
//   {
//     id: 'fg-storage',
//     label: 'Finished Goods Storage',
//     icon: Warehouse,
//     emoji: '📦',
//     status: 'Normal',
//     statusColor: 'green',
//     info: 'Inventory, cold storage conditions, stock aging',
//     alerts: 'Overstock, suboptimal storage',
//     stats: '268 tons stock'
//   },
//   {
//     id: 'fleet-dispatch',
//     label: 'Fleet & Dispatch Management',
//     icon: TruckIcon,
//     emoji: '🚛',
//     status: 'Active',
//     statusColor: 'blue',
//     info: 'Fleet status, route tracking, delivery schedule, fuel efficiency',
//     alerts: 'Route delays, refrigeration failure',
//     stats: '3 orders ready'
//   },
//   {
//     id: 'delivery',
//     label: 'Customer / Delivery',
//     icon: Globe,
//     emoji: '🌍',
//     status: 'Pending',
//     statusColor: 'gray',
//     info: 'Delivery confirmation, invoicing, payment tracking',
//     alerts: 'Payment overdue, customer hold',
//     stats: ''
//   },
// ];

// export default function EndToEndFlow() {
//   const { openModal } = useAppStore();

//   const getStatusColor = (color: string) => {
//     switch (color) {
//       case 'yellow':
//         return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
//       case 'green':
//         return 'bg-green-500/20 text-green-400 border-green-500/30';
//       case 'blue':
//         return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
//       case 'gray':
//         return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
//       default:
//         return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
//     }
//   };

//   return (
//     <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
//       <h2 className="text-2xl font-semibold text-blue-400 mb-6">
//         End-to-End Manufacturing Flow
//       </h2>
//       <div className="flex gap-2 overflow-x-auto pb-2">
//         {stages.map((stage, index) => {
//           const Icon = stage.icon;
//           return (
//             <div key={stage.id} className="flex items-center gap-2">
//               <button
//                 onClick={() => openModal(`flow-stage-${stage.id}`)}
//                 className="group flex-shrink-0 bg-slate-700/50 hover:bg-slate-700 border border-blue-500/30 hover:border-blue-500/60 rounded-lg p-4 transition-all hover:scale-105 hover:shadow-lg min-w-[180px]"
//               >
//                 <div className="flex flex-col items-center gap-3">
//                   <div className="relative">
//                     <Icon className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
//                     <span className="absolute -top-1 -right-1 text-xl">{stage.emoji}</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <span className="text-sm font-medium text-slate-200 text-center">
//                       {stage.label}
//                     </span>
//                     <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(stage.statusColor)}`}>
//                       {stage.status}
//                     </span>
//                     {stage.stats && (
//                       <span className="text-xs text-slate-400 mt-1">{stage.stats}</span>
//                     )}
//                   </div>
//                 </div>
//               </button>
//               {index < stages.length - 1 && (
//                 <div className="flex-shrink-0 text-blue-500 text-xl">→</div>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// import { useAppStore } from "../../store/appStore";
// import { Truck, Scale, Package, Factory, Gift, CheckCircle, Warehouse, TruckIcon, Globe } from "lucide-react";

// const stages = [
//   {
//     id: "rm-unloading",
//     label: "Raw Material Unloading",
//     icon: Truck,
//     emoji: "🚚",
//     status: "In Progress",
//     statusColor: "yellow",
//     info: "Supplier & batch details, lot temperature, visual inspection notes",
//     alerts: "Delays, contamination, wrong material ID",
//     stats: "2 trucks unloading",
//   },
//   {
//     id: "weighing-qc",
//     label: "Weighing & Quality Check",
//     icon: Scale,
//     emoji: "📦",
//     status: "Normal",
//     statusColor: "green",
//     info: "Weight logs, QC results, moisture/protein levels, batch approvals",
//     alerts: "Deviations beyond tolerance",
//     stats: "91.2 tons stock",
//   },
//   {
//     id: "storage-prep",
//     label: "Material Storage & Preparation",
//     icon: Package,
//     emoji: "🧺",
//     status: "Normal",
//     statusColor: "green",
//     info: "Storage temp/humidity, FIFO compliance",
//     alerts: "Temp excursions, nearing expiry",
//     stats: "",
//   },
//   {
//     id: "manufacturing",
//     label: "Manufacturing / Processing",
//     icon: Factory,
//     emoji: "🏭",
//     status: "Active",
//     statusColor: "blue",
//     info: "Running product type, machine utilization, shift status",
//     alerts: "Equipment deviation, process halt",
//     stats: "3 batches running",
//   },
//   {
//     id: "packaging",
//     label: "Packaging Line",
//     icon: Gift,
//     emoji: "🎁",
//     status: "Active",
//     statusColor: "blue",
//     info: "Packaging material use, line speed, label verification, defect rate",
//     alerts: "Label mismatch, seal temp issue",
//     stats: "",
//   },
//   {
//     id: "qa-release",
//     label: "Quality Assurance & Batch Release",
//     icon: CheckCircle,
//     emoji: "✓",
//     status: "Testing",
//     statusColor: "yellow",
//     info: "Microbial & chemical test results, batch approvals",
//     alerts: "Hold notices, delayed approval",
//     stats: "1 batch pending",
//   },
//   {
//     id: "fg-storage",
//     label: "Finished Goods Storage",
//     icon: Warehouse,
//     emoji: "📦",
//     status: "Normal",
//     statusColor: "green",
//     info: "Inventory, cold storage conditions, stock aging",
//     alerts: "Overstock, suboptimal storage",
//     stats: "268 tons stock",
//   },
//   {
//     id: "fleet-dispatch",
//     label: "Fleet & Dispatch Management",
//     icon: TruckIcon,
//     emoji: "🚛",
//     status: "Active",
//     statusColor: "blue",
//     info: "Fleet status, route tracking, delivery schedule, fuel efficiency",
//     alerts: "Route delays, refrigeration failure",
//     stats: "3 orders ready",
//   },
//   {
//     id: "delivery",
//     label: "Customer / Delivery",
//     icon: Globe,
//     emoji: "🌍",
//     status: "Pending",
//     statusColor: "gray",
//     info: "Delivery confirmation, invoicing, payment tracking",
//     alerts: "Payment overdue, customer hold",
//     stats: "",
//   },
// ];

// export default function EndToEndFlow() {
//   const { openModal } = useAppStore();

//   const getStatusColor = (color: string) => {
//     switch (color) {
//       case "yellow":
//         return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
//       case "green":
//         return "bg-green-500/20 text-green-400 border-green-500/30";
//       case "blue":
//         return "bg-blue-500/20 text-blue-400 border-blue-500/30";
//       case "gray":
//         return "bg-slate-500/20 text-slate-400 border-slate-500/30";
//       default:
//         return "bg-slate-500/20 text-slate-400 border-slate-500/30";
//     }
//   };

//   return (
//     <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
//       <h2 className="text-2xl font-semibold text-blue-400 mb-6">End-to-End Manufacturing Flow</h2>

//       {/* Two-row, no-scroll, responsive layout.
//          - Uses CSS grid with auto-fit columns and two explicit rows.
//          - Each stage is assigned to row 1 (top) or row 2 (bottom) by index parity.
//          - No overflow-x; cards wrap to fit the container width.
//       */}
//       <div
//         className="grid gap-4 md:gap-6 overflow-visible"
//         style={{
//           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//           gridAutoRows: "1fr",
//         }}
//       >
//         {stages.map((stage, index) => {
//           const Icon = stage.icon;
//           const gridRow = (index % 2) + 1; // 1 for top row, 2 for bottom row
//           const isLast = index === stages.length - 1;

//           return (
//             <div key={stage.id} style={{ gridRow }} className="relative">
//               <button
//                 onClick={() => openModal(`flow-stage-${stage.id}`)}
//                 className="group w-full h-full bg-slate-700/50 hover:bg-slate-700 border border-blue-500/30 hover:border-blue-500/60 rounded-lg p-4 transition-all hover:scale-[1.02] hover:shadow-lg text-left"
//               >
//                 <div className="flex flex-col items-center gap-3">
//                   <div className="relative">
//                     <Icon className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
//                     <span className="absolute -top-1 -right-1 text-xl">{stage.emoji}</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <span className="text-sm font-medium text-slate-200 text-center">{stage.label}</span>
//                     <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(stage.statusColor)}`}>{stage.status}</span>
//                     {stage.stats && <span className="text-xs text-slate-400 mt-1">{stage.stats}</span>}
//                   </div>
//                 </div>
//               </button>

//               {/* Keep arrow indicator (non-intrusive), shown inside the cell to avoid scroll needs. */}
//               {!isLast && (
//                 <div
//                   className={`absolute ${gridRow === 1 ? "bottom-2 right-2" : "top-2 right-2"} text-blue-500/80 text-lg select-none`}
//                   aria-hidden="true"
//                   title="Next"
//                 ></div>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Truck, Scale, Package, Factory, Gift, CheckCircle, Warehouse, TruckIcon, Globe, X, Info } from "lucide-react";

type Stage = {
  id: string;
  label: string;
  icon: any;
  emoji: string;
  status: "In Progress" | "Normal" | "Active" | "Testing" | "Pending";
  statusColor: "yellow" | "green" | "blue" | "gray";
  info: string;
  alerts: string;
  stats: string;
};

const stages: Stage[] = [
  {
    id: "rm-unloading",
    label: "Raw Material Unloading",
    icon: Truck,
    emoji: "🚚",
    status: "In Progress",
    statusColor: "yellow",
    info: "Supplier & batch details, lot temperature, visual inspection notes",
    alerts: "Delays, contamination, wrong material ID",
    stats: "2 trucks unloading",
  },
  {
    id: "weighing-qc",
    label: "Weighing & Quality Check",
    icon: Scale,
    emoji: "📦",
    status: "Normal",
    statusColor: "green",
    info: "Weight logs, QC results, moisture/protein levels, batch approvals",
    alerts: "Deviations beyond tolerance",
    stats: "91.2 tons stock",
  },
  {
    id: "storage-prep",
    label: "Material Storage & Preparation",
    icon: Package,
    emoji: "🧺",
    status: "Normal",
    statusColor: "green",
    info: "Storage temp/humidity, FIFO compliance",
    alerts: "Temp excursions, nearing expiry",
    stats: "",
  },
  {
    id: "manufacturing",
    label: "Manufacturing / Processing",
    icon: Factory,
    emoji: "🏭",
    status: "Active",
    statusColor: "blue",
    info: "Running product type, machine utilization, shift status",
    alerts: "Equipment deviation, process halt",
    stats: "3 batches running",
  },
  {
    id: "packaging",
    label: "Packaging Line",
    icon: Gift,
    emoji: "🎁",
    status: "Active",
    statusColor: "blue",
    info: "Packaging material use, line speed, label verification, defect rate",
    alerts: "Label mismatch, seal temp issue",
    stats: "",
  },
  {
    id: "qa-release",
    label: "Quality Assurance & Batch Release",
    icon: CheckCircle,
    emoji: "✓",
    status: "Testing",
    statusColor: "yellow",
    info: "Microbial & chemical test results, batch approvals",
    alerts: "Hold notices, delayed approval",
    stats: "1 batch pending",
  },
  {
    id: "fg-storage",
    label: "Finished Goods Storage",
    icon: Warehouse,
    emoji: "📦",
    status: "Normal",
    statusColor: "green",
    info: "Inventory, cold storage conditions, stock aging",
    alerts: "Overstock, suboptimal storage",
    stats: "268 tons stock",
  },
  {
    id: "fleet-dispatch",
    label: "Fleet & Dispatch Management",
    icon: TruckIcon,
    emoji: "🚛",
    status: "Active",
    statusColor: "blue",
    info: "Fleet status, route tracking, delivery schedule, fuel efficiency",
    alerts: "Route delays, refrigeration failure",
    stats: "3 orders ready",
  },
  {
    id: "delivery",
    label: "Customer / Delivery",
    icon: Globe,
    emoji: "🌍",
    status: "Pending",
    statusColor: "gray",
    info: "Delivery confirmation, invoicing, payment tracking",
    alerts: "Payment overdue, customer hold",
    stats: "",
  },
];

function statusBadgeClasses(color: Stage["statusColor"]) {
  switch (color) {
    case "yellow":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case "green":
      return "bg-green-500/20 text-green-400 border-green-500/30";
    case "blue":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "gray":
    default:
      return "bg-slate-500/20 text-slate-400 border-slate-500/30";
  }
}

type StageDetailsPayload = {
  id: string;
  label: string;
  status: Stage["status"];
  statusColor: Stage["statusColor"];
  info: string;
  alerts: string;
  stats: string;
  index: number;
  emoji: string;
  iconName: string;
};

export default function EndToEndFlow() {
  const { openModal } = useAppStore();
  const [selected, setSelected] = useState<StageDetailsPayload | null>(null);

  const handleOpen = (stage: Stage, index: number) => {
    const payload: StageDetailsPayload = {
      id: stage.id,
      label: stage.label,
      status: stage.status,
      statusColor: stage.statusColor,
      info: stage.info,
      alerts: stage.alerts,
      stats: stage.stats || "—",
      index: index + 1,
      emoji: stage.emoji,
      iconName: stage.icon?.name ?? "Icon",
    };

    // Keep existing behavior (no reduction)
    try {
      // If your openModal supports payload, this will enhance existing modals.
      // If not, extra args are ignored safely in JS.
      // @ts-ignore
      openModal(`flow-stage-${stage.id}`, payload);
    } catch {
      // no-op
    }

    // Ensure modal opens with proper details (addition)
    setSelected(payload);
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
      <h2 className="text-2xl font-semibold text-blue-400 mb-6">End-to-End Manufacturing Flow</h2>

      {/* Subtle flow guide line with arrowheads (visual flow aid, no scrolls) */}
      <div className="relative mb-4">
        <div className="h-1 w-full bg-gradient-to-r from-blue-900/30 via-blue-500/40 to-blue-900/30 rounded" />
        <div className="absolute -top-2 right-0 text-blue-400/70 select-none">➤</div>
      </div>

      {/* Two-row, no-scroll, responsive layout */}
      <div
        className="grid gap-4 md:gap-6 overflow-visible"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gridAutoRows: "1fr",
        }}
      >
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const gridRow = (index % 2) + 1; // 1 for top row, 2 for bottom row
          const isLast = index === stages.length - 1;

          return (
            <div key={stage.id} style={{ gridRow }} className="relative">
              <button
                onClick={() => handleOpen(stage, index)}
                className="group w-full h-full bg-slate-700/50 hover:bg-slate-700 border border-blue-500/30 hover:border-blue-500/60 rounded-lg p-4 transition-all hover:scale-[1.02] hover:shadow-lg text-left"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <Icon className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    <span className="absolute -top-1 -right-1 text-xl">{stage.emoji}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-sm font-medium text-slate-200 text-center">{stage.label}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusBadgeClasses(stage.statusColor)}`}>
                      {stage.status}
                    </span>
                    {stage.stats && <span className="text-xs text-slate-400 mt-1">{stage.stats}</span>}
                  </div>
                </div>
              </button>

              {/* Flow arrow indicator inside the cell */}
              {!isLast && (
                <div
                  className={`absolute ${gridRow === 1 ? "bottom-2 right-2" : "top-2 right-2"} text-blue-400/80 text-lg select-none drop-shadow-sm`}
                  aria-hidden="true"
                  title="Next"
                >
                  ➔
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Local Modal to guarantee proper details on click */}
      {selected && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 rounded-xl border border-blue-500/30 shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{selected.emoji}</div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {selected.index}. {selected.label}
                  </h3>
                  <div
                    className={`inline-flex items-center gap-2 mt-1 px-2 py-0.5 rounded-full text-xs font-medium border ${statusBadgeClasses(
                      selected.statusColor
                    )}`}
                  >
                    <span className="uppercase tracking-wide">{selected.status}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 rounded hover:bg-white/5 transition-colors" aria-label="Close">
                <X className="w-5 h-5 text-slate-300" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                {/* <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 mb-1">Stage ID</div>
                  <div className="text-slate-200 font-medium">{selected.id}</div>
                </div> */}
                {/* <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 mb-1">Icon</div>
                  <div className="text-slate-200 font-medium">{selected.iconName}</div>
                </div> */}
              </div>

              <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                <div className="flex items-start gap-3">
                  <Info className="text-blue-400 mt-0.5" size={18} />
                  <div>
                    <div className="text-sm text-slate-300">{selected.info || "—"}</div>
                    {selected.stats && (
                      <div className="mt-2 text-xs text-slate-400">
                        Stats: <span className="text-slate-300">{selected.stats}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                <div className="text-xs font-semibold text-yellow-400 mb-1">Alerts & Risks</div>
                <div className="text-sm text-slate-300">{selected.alerts || "—"}</div>
              </div>

              {/* Suggested Actions (contextual, illustrative) */}
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="text-sm font-semibold text-white mb-2">Suggested Actions</div>
                <ul className="list-disc ml-5 text-sm text-slate-300 space-y-1">
                  {selected.id === "rm-unloading" && (
                    <>
                      <li>Prioritize perishable lots to QC sampling first.</li>
                      <li>Auto-assign dock for next inbound to reduce TAT.</li>
                    </>
                  )}
                  {selected.id === "weighing-qc" && (
                    <>
                      <li>Increase sampling frequency for high-moisture lots.</li>
                      <li>Enable auto-hold if protein variance 0.5%.</li>
                    </>
                  )}
                  {selected.id === "manufacturing" && (
                    <>
                      <li>Golden-run overlay enabled for current batch.</li>
                      <li>Watch oven Z3 drift; suggest -2°C over next 3 batches.</li>
                    </>
                  )}
                  {selected.id === "packaging" && (
                    <>
                      <li>Verify seal bar temperature against spec.</li>
                      <li>Run label verification on 1-in-200 packs.</li>
                    </>
                  )}
                  {selected.id === "qa-release" && (
                    <>
                      <li>Fast-track micro results for pending batch.</li>
                      <li>Auto-generate CoA upon approval.</li>
                    </>
                  )}
                  {selected.id === "fg-storage" && (
                    <>
                      <li>FEFO enforcement for near-expiry lots.</li>
                      <li>Trigger pallet relocation for aisle congestion.</li>
                    </>
                  )}
                  {selected.id === "fleet-dispatch" && (
                    <>
                      <li>Optimize route to minimize reefer door-open time.</li>
                      <li>Share live ETA with customers.</li>
                    </>
                  )}
                  {selected.id === "delivery" && (
                    <>
                      <li>Request digital POD upload if pending.</li>
                      <li>Match invoice to E-way bill before closure.</li>
                    </>
                  )}
                  {!["rm-unloading", "weighing-qc", "manufacturing", "packaging", "qa-release", "fg-storage", "fleet-dispatch", "delivery"].includes(
                    selected.id
                  ) && <li>Review stage SOP and confirm parameters.</li>}
                </ul>
              </div>
            </div>

            <div className="p-4 border-t border-slate-700 flex items-center justify-end">
              <button onClick={() => setSelected(null)} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
