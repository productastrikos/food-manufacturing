// import { useState } from 'react';
// import { useAppStore } from '../../store/appStore';
// import { ZoomIn, ZoomOut, RotateCw, Play, Pause } from 'lucide-react';

// export function DigitalTwin3D() {
//   const [zoom, setZoom] = useState(1);
//   const [rotation, setRotation] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const { openModal } = useAppStore();

//   return (
//     <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-semibold text-blue-400">Factory Digital Twin</h2>
//         <div className="flex gap-2">
//           <button
//             onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
//             className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
//             title="Zoom Out"
//           >
//             <ZoomOut className="w-5 h-5 text-blue-400" />
//           </button>
//           <button
//             onClick={() => setZoom(Math.min(2, zoom + 0.1))}
//             className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
//             title="Zoom In"
//           >
//             <ZoomIn className="w-5 h-5 text-blue-400" />
//           </button>
//           <button
//             onClick={() => setRotation((rotation + 90) % 360)}
//             className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
//             title="Rotate"
//           >
//             <RotateCw className="w-5 h-5 text-blue-400" />
//           </button>
//           <button
//             onClick={() => setIsPlaying(!isPlaying)}
//             className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
//             title={isPlaying ? 'Pause' : 'Play'}
//           >
//             {isPlaying ? (
//               <Pause className="w-5 h-5 text-white" />
//             ) : (
//               <Play className="w-5 h-5 text-white" />
//             )}
//           </button>
//         </div>
//       </div>

//       <div className="relative w-full h-[600px] bg-slate-950 rounded-lg overflow-hidden">
//         <svg
//           viewBox="0 0 1200 600"
//           className="w-full h-full"
//           style={{
//             transform: `scale(${zoom}) rotate(${rotation}deg)`,
//             transition: 'transform 0.3s ease'
//           }}
//         >
//           <defs>
//             <linearGradient id="buildingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: '#60a5fa', stopOpacity: 0.8 }} />
//               <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.6 }} />
//             </linearGradient>
//             <linearGradient id="roofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: '#1e40af', stopOpacity: 0.9 }} />
//               <stop offset="100%" style={{ stopColor: '#1e3a8a', stopOpacity: 0.7 }} />
//             </linearGradient>
//             <linearGradient id="activeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
//               <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.8 }} />
//               <stop offset="100%" style={{ stopColor: '#059669', stopOpacity: 0.8 }} />
//             </linearGradient>
//           </defs>

//           <g id="factory-complex">
//             <polygon
//               points="100,400 400,250 700,400 400,550"
//               fill="url(#buildingGrad)"
//               stroke="#3b82f6"
//               strokeWidth="2"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-rm-unloading')}
//             >
//               <title>Raw Material Receiving</title>
//             </polygon>
//             <polygon
//               points="400,250 700,400 700,200 400,50"
//               fill="url(#roofGrad)"
//               stroke="#1e40af"
//               strokeWidth="2"
//             />
//             <text x="400" y="350" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">
//               RM Receiving
//             </text>
//             <circle cx="250" cy="380" r="8" fill="#10b981">
//               {isPlaying && <animate attributeName="r" values="8;12;8" dur="1.5s" repeatCount="indefinite" />}
//             </circle>

//             <polygon
//               points="450,300 700,180 900,300 650,420"
//               fill="url(#buildingGrad)"
//               stroke="#3b82f6"
//               strokeWidth="2"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-weighing-qc')}
//             >
//               <title>Weighing & QC</title>
//             </polygon>
//             <polygon
//               points="700,180 900,300 900,120 700,0"
//               fill="url(#roofGrad)"
//               stroke="#1e40af"
//               strokeWidth="2"
//             />
//             <text x="675" y="270" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">
//               QC Lab
//             </text>

//             <polygon
//               points="250,450 500,330 650,410 400,530"
//               fill="url(#activeGrad)"
//               stroke="#10b981"
//               strokeWidth="3"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-manufacturing')}
//             >
//               <title>Manufacturing Floor - Active</title>
//             </polygon>
//             <polygon
//               points="500,330 650,410 650,250 500,170"
//               fill="#047857"
//               stroke="#065f46"
//               strokeWidth="2"
//             />
//             <text x="450" y="410" fill="white" fontSize="18" fontWeight="bold" textAnchor="middle">
//               Production
//             </text>
//             {isPlaying && (
//               <>
//                 <circle cx="350" cy="450" r="6" fill="#fbbf24">
//                   <animate attributeName="cy" values="450;420;450" dur="2s" repeatCount="indefinite" />
//                 </circle>
//                 <circle cx="420" cy="430" r="6" fill="#fbbf24">
//                   <animate attributeName="cy" values="430;400;430" dur="2.2s" repeatCount="indefinite" />
//                 </circle>
//                 <circle cx="490" cy="410" r="6" fill="#fbbf24">
//                   <animate attributeName="cy" values="410;380;410" dur="1.8s" repeatCount="indefinite" />
//                 </circle>
//               </>
//             )}

//             <polygon
//               points="680,380 880,280 1000,360 800,460"
//               fill="url(#buildingGrad)"
//               stroke="#3b82f6"
//               strokeWidth="2"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-packaging')}
//             >
//               <title>Packaging Line</title>
//             </polygon>
//             <polygon
//               points="880,280 1000,360 1000,200 880,120"
//               fill="url(#roofGrad)"
//               stroke="#1e40af"
//               strokeWidth="2"
//             />
//             <text x="840" y="360" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">
//               Packaging
//             </text>

//             <polygon
//               points="150,520 350,420 500,500 300,600"
//               fill="url(#buildingGrad)"
//               stroke="#3b82f6"
//               strokeWidth="2"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-fg-storage')}
//             >
//               <title>Finished Goods Warehouse</title>
//             </polygon>
//             <text x="325" y="510" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">
//               FG Storage
//             </text>

//             <polygon
//               points="950,420 1100,360 1180,420 1030,480"
//               fill="url(#buildingGrad)"
//               stroke="#3b82f6"
//               strokeWidth="2"
//               className="cursor-pointer hover:opacity-80 transition-opacity"
//               onClick={() => openModal('flow-stage-fleet-dispatch')}
//             >
//               <title>Dispatch</title>
//             </polygon>
//             <text x="1065" y="430" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">
//               Dispatch
//             </text>

//             <g id="conveyor-lines">
//               <line x1="400" y1="420" x2="520" y2="350" stroke="#60a5fa" strokeWidth="4" strokeDasharray="10,5">
//                 {isPlaying && <animate attributeName="stroke-dashoffset" from="0" to="30" dur="1s" repeatCount="indefinite" />}
//               </line>
//               <line x1="580" y1="400" x2="720" y2="340" stroke="#60a5fa" strokeWidth="4" strokeDasharray="10,5">
//                 {isPlaying && <animate attributeName="stroke-dashoffset" from="0" to="30" dur="1s" repeatCount="indefinite" />}
//               </line>
//               <line x1="680" y1="450" x2="800" y2="410" stroke="#60a5fa" strokeWidth="4" strokeDasharray="10,5">
//                 {isPlaying && <animate attributeName="stroke-dashoffset" from="0" to="30" dur="1s" repeatCount="indefinite" />}
//               </line>
//             </g>

//             {isPlaying && (
//               <g id="moving-materials">
//                 <rect x="400" y="410" width="20" height="15" fill="#fbbf24" rx="2">
//                   <animateTransform
//                     attributeName="transform"
//                     type="translate"
//                     from="0 0"
//                     to="200 -100"
//                     dur="4s"
//                     repeatCount="indefinite"
//                   />
//                 </rect>
//                 <rect x="600" y="380" width="20" height="15" fill="#fbbf24" rx="2">
//                   <animateTransform
//                     attributeName="transform"
//                     type="translate"
//                     from="0 0"
//                     to="150 -60"
//                     dur="3.5s"
//                     repeatCount="indefinite"
//                   />
//                 </rect>
//               </g>
//             )}

//             <g id="trucks">
//               <rect x="50" y="380" width="60" height="30" fill="#1e40af" rx="3" />
//               <rect x="50" y="395" width="40" height="15" fill="#60a5fa" />
//               <circle cx="65" cy="410" r="8" fill="#1f2937" />
//               <circle cx="95" cy="410" r="8" fill="#1f2937" />

//               <rect x="1050" y="470" width="60" height="30" fill="#10b981" rx="3" />
//               <rect x="1070" y="485" width="40" height="15" fill="#34d399" />
//               <circle cx="1065" cy="500" r="8" fill="#1f2937" />
//               <circle cx="1095" cy="500" r="8" fill="#1f2937" />
//             </g>
//           </g>
//         </svg>

//         <div className="absolute bottom-4 left-4 bg-slate-800/90 rounded-lg p-4 border border-blue-500/30">
//           <div className="text-sm text-slate-300 space-y-1">
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//               <span>Buildings</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
//               <span>Active Production</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
//               <span>Material Flow</span>
//             </div>
//           </div>
//         </div>

//         <div className="absolute top-4 right-4 bg-slate-800/90 rounded-lg p-4 border border-blue-500/30">
//           <div className="text-xs text-slate-300 space-y-1">
//             <div><span className="text-blue-400 font-semibold">OEE:</span> 78.5%</div>
//             <div><span className="text-blue-400 font-semibold">Active Lines:</span> 3/6</div>
//             <div><span className="text-blue-400 font-semibold">Throughput:</span> 2.8 T/h</div>
//             <div><span className="text-blue-400 font-semibold">Energy:</span> 1,240 kW</div>
//           </div>
//         </div>
//       </div>

//       <div className="mt-4 text-sm text-slate-400 text-center">
//         Click on any building to view detailed stage information • Use controls to navigate
//       </div>
//     </div>
//   );
// }

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF } from "@react-three/drei";

function Model() {
  const { scene } = useGLTF("/suntech_factory.glb"); // put your .glb in public/models
  return <primitive object={scene} scale={10} />;
}

export function DigitalTwin3D() {
  return (
    <div className="w-full h-[600px] bg-black rounded-lg">
      <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight intensity={1} position={[5, 5, 5]} />

        <Model />

        <OrbitControls enableZoom={true} />
        <Environment preset="warehouse" />
      </Canvas>
    </div>
  );
}
