
// import { useState, useRef } from 'react';
// import { ArrowLeft, Truck, Camera, Activity, MapPin, Package, Users, Wifi, X, Search, Grid3x3, Grid2X2, Maximize, Download, WifiOff, Settings, Video } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// interface CameraFeed {
//   id: string;
//   name: string;
//   location: string;
//   status: 'online' | 'offline' | 'maintenance';
//   videoUrl?: string;
//   flip?: boolean; 
// }

// export default function YardOperations() {
//   const navigate = useNavigate();
//   const [activeAction, setActiveAction] = useState<string | null>(null);
//   const [showCCTV, setShowCCTV] = useState(false);
//   const [cctvGrid, setCctvGrid] = useState<'2x2' | '3x3' | '4x4'>('2x2');
//   const [searchCamera, setSearchCamera] = useState('');
//   const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
//   const [capturedPhotos, setCapturedPhotos] = useState<{ cameraId: string; timestamp: string; dataUrl: string; cameraName: string }[]>([]);
//   const iframeRefs = useRef<{ [key: string]: HTMLIFrameElement | null }>({});

//   // Enhanced camera feeds with embedded video URLs and status variations
//   const mockCameras: CameraFeed[] = [
//     {
//       id: 'CAM-GATE-01',
//       name: 'Main Gate ANPR',
//       location: 'Gate Entry',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-DOCK-03',
//       name: 'Dock 3 Loading',
//       location: 'Dock Area',
//       status: 'offline',
//       videoUrl: 'https://screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: true
//     },
//     {
//       id: 'CAM-COLD-02',
//       name: 'Cold Room 2',
//       location: 'Cold Storage',
//       status: 'offline',
//       videoUrl: undefined
//     },
//     {
//       id: 'CAM-YARD-01',
//       name: 'Yard Overview',
//       location: 'Yard',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: true
//     },
//     {
//       id: 'CAM-DOCK-01',
//       name: 'Dock 1 Bay',
//       location: 'Dock Area',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-DOCK-02',
//       name: 'Dock 2 Bay',
//       location: 'Dock Area',
//       status: 'maintenance',
//       videoUrl: 'https://screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-WAREHOUSE-01',
//       name: 'Warehouse Aisle A',
//       location: 'Warehouse',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-WAREHOUSE-02',
//       name: 'Warehouse Aisle B',
//       location: 'Warehouse',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: true
//     },
//     {
//       id: 'CAM-PACK-01',
//       name: 'Packaging Line',
//       location: 'Production',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-ENTRY-02',
//       name: 'Personnel Entry',
//       location: 'Access Control',
//       status: 'offline',
//       videoUrl: undefined
//     },
//     {
//       id: 'CAM-EXIT-01',
//       name: 'Exit Gate',
//       location: 'Gate',
//       status: 'maintenance',
//       videoUrl: 'https://screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: false
//     },
//     {
//       id: 'CAM-PARKING-01',
//       name: 'Parking Area',
//       location: 'Parking',
//       status: 'online',
//       videoUrl: 'https://screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
//       flip: true
//     }
//   ];

//   const applyAction = (id: string, message: string) => {
//     setActiveAction(id);
//     setTimeout(() => {
//       alert(message);
//       setActiveAction(null);
//     }, 1500);
//   };

//   const filteredCameras = mockCameras.filter(
//     (cam) =>
//       cam.name.toLowerCase().includes(searchCamera.toLowerCase()) ||
//       cam.location.toLowerCase().includes(searchCamera.toLowerCase()) ||
//       cam.id.toLowerCase().includes(searchCamera.toLowerCase())
//   );

//   const gridCols =
//     cctvGrid === '2x2' ? 'grid-cols-2' : cctvGrid === '3x3' ? 'grid-cols-3' : 'grid-cols-4';
//   const camerasToShow = cctvGrid === '2x2' ? 4 : cctvGrid === '3x3' ? 9 : 16;

//   // Capture photo function
//   const capturePhoto = (cameraId: string) => {
//     const camera = mockCameras.find(c => c.id === cameraId);
//     if (!camera || camera.status !== 'online') return;

//     const canvas = document.createElement('canvas');
//     const ctx = canvas.getContext('2d');

//     canvas.width = 1280;
//     canvas.height = 720;

//     if (ctx) {
//       const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
//       gradient.addColorStop(0, '#1e293b');
//       gradient.addColorStop(1, '#0f172a');
//       ctx.fillStyle = gradient;
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       ctx.fillStyle = '#ffffff';
//       ctx.font = 'bold 48px Arial';
//       ctx.textAlign = 'center';
//       ctx.fillText(camera.name, canvas.width / 2, 80);

//       ctx.font = '32px Arial';
//       ctx.fillStyle = '#94a3b8';
//       ctx.fillText(camera.location, canvas.width / 2, 130);
//       ctx.fillText(camera.id, canvas.width / 2, 170);

//       const timestamp = new Date().toLocaleString('en-IN', {
//         dateStyle: 'medium',
//         timeStyle: 'medium',
//         timeZone: 'Asia/Kolkata'
//       });
//       ctx.fillStyle = '#22d3ee';
//       ctx.font = '28px Arial';
//       ctx.fillText(timestamp, canvas.width / 2, canvas.height - 60);

//       ctx.fillStyle = '#22d3ee';
//       ctx.font = 'bold 36px Arial';
//       ctx.fillText('📸 SNAPSHOT CAPTURED', canvas.width / 2, canvas.height / 2);

//       ctx.fillStyle = '#ef4444';
//       ctx.font = 'bold 24px Arial';
//       ctx.textAlign = 'left';
//       ctx.fillText('🔴 LIVE FEED', 40, 60);

//       ctx.strokeStyle = '#22d3ee';
//       ctx.lineWidth = 10;
//       ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

//       const dataUrl = canvas.toDataURL('image/png');

//       const newPhoto = {
//         cameraId,
//         cameraName: camera.name,
//         timestamp,
//         dataUrl
//       };

//       setCapturedPhotos(prev => [newPhoto, ...prev].slice(0, 20));

//       alert(`✓ Photo captured successfully!\n\nCamera: ${camera.name}\nLocation: ${camera.location}\nTimestamp: ${timestamp}\n\nPhoto saved to gallery`);
//     }
//   };

//   const downloadPhoto = (photo: { cameraId: string; timestamp: string; dataUrl: string; cameraName: string }) => {
//     const link = document.createElement('a');
//     link.href = photo.dataUrl;
//     link.download = `${photo.cameraName}_${photo.timestamp.replace(/[/:,\s]/g, '_')}.png`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'online':
//         return 'border-green-500/50';
//       case 'offline':
//         return 'border-red-500/50';
//       case 'maintenance':
//         return 'border-yellow-500/50';
//       default:
//         return 'border-slate-500/50';
//     }
//   };

//   const getStatusBgColor = (status: string) => {
//     switch (status) {
//       case 'online':
//         return 'bg-green-500';
//       case 'offline':
//         return 'bg-red-500';
//       case 'maintenance':
//         return 'bg-yellow-500';
//       default:
//         return 'bg-slate-500';
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'online':
//         return <Wifi className="text-green-400" size={16} />;
//       case 'offline':
//         return <WifiOff className="text-red-400" size={16} />;
//       case 'maintenance':
//         return <Settings className="text-yellow-400 animate-spin" size={16} />;
//       default:
//         return <WifiOff className="text-slate-400" size={16} />;
//     }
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

//       <div className="mb-8 flex justify-between items-center">
//         <div>
//           <h1 className="text-4xl font-bold text-white mb-2">Yard Operations & Logistics Control</h1>
//           <p className="text-slate-300">
//             Unified control for gate access, dock orchestration, warehouse execution, and network health
//           </p>
//         </div>
//         <button
//           onClick={() => setShowCCTV(true)}
//           className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all shadow-lg font-semibold"
//         >
//           <Camera size={20} />
//           <span>View CCTV Feeds</span>
//         </button>
//       </div>

//       {/* CCTV Modal */}
//       {showCCTV && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex flex-col p-6">
//           <div className="flex justify-between items-center mb-6">
//             <div className="flex items-center gap-4">
//               <h2 className="text-2xl font-bold text-white flex items-center gap-3">
//                 <Video className="text-cyan-400" size={32} />
//                 CCTV Surveillance Center
//               </h2>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setCctvGrid('2x2')}
//                   className={`p-2 rounded transition-all ${cctvGrid === '2x2' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
//                   title="2x2 Grid"
//                 >
//                   <Grid2X2 size={20} />
//                 </button>
//                 <button
//                   onClick={() => setCctvGrid('3x3')}
//                   className={`p-2 rounded transition-all ${cctvGrid === '3x3' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
//                   title="3x3 Grid"
//                 >
//                   <Grid3x3 size={20} />
//                 </button>
//                 <button
//                   onClick={() => setCctvGrid('4x4')}
//                   className={`p-2 rounded transition-all ${cctvGrid === '4x4' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
//                   title="4x4 Grid"
//                 >
//                   <Maximize size={20} />
//                 </button>
//               </div>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="flex gap-4 mr-4">
//                 <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-lg border border-green-500/50">
//                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//                   <span className="text-green-400 text-sm font-semibold">{mockCameras.filter(c => c.status === 'online').length} Online</span>
//                 </div>
//                 <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 rounded-lg border border-red-500/50">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-red-400 text-sm font-semibold">{mockCameras.filter(c => c.status === 'offline').length} Offline</span>
//                 </div>
//                 <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/20 rounded-lg border border-yellow-500/50">
//                   <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
//                   <span className="text-yellow-400 text-sm font-semibold">{mockCameras.filter(c => c.status === 'maintenance').length} Maintenance</span>
//                 </div>
//               </div>

//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
//                 <input
//                   type="text"
//                   placeholder="Search cameras..."
//                   value={searchCamera}
//                   onChange={(e) => setSearchCamera(e.target.value)}
//                   className="pl-10 pr-4 py-2 bg-slate-800 text-white rounded border border-slate-600 focus:border-blue-500 outline-none"
//                 />
//               </div>

//               <button
//                 onClick={() => setShowCCTV(false)}
//                 className="p-2 bg-red-600 hover:bg-red-700 text-white rounded transition-all"
//                 title="Close"
//               >
//                 <X size={24} />
//               </button>
//             </div>
//           </div>

//           <div className={`grid ${gridCols} gap-4 flex-1 overflow-auto`}>
//             {filteredCameras.slice(0, camerasToShow).map((camera) => (
//               <div
//                 key={camera.id}
//                 className={`bg-slate-900 rounded-xl overflow-hidden border-2 ${getStatusColor(camera.status)} hover:border-cyan-500 transition-all cursor-pointer relative group`}
//               >
//                 <div className="relative aspect-video bg-slate-950">
//                   {camera.status === 'online' && camera.videoUrl ? (
//                     <div className={`w-full h-full ${camera.flip ? 'transform scale-x-[-1]' : ''}`}>
//                       <iframe
//                         ref={(el) => (iframeRefs.current[camera.id] = el)}
//                         src={camera.videoUrl}
//                         className="w-full h-full border-0"
//                         allow="autoplay"
//                         title={camera.name}
//                       />
//                     </div>
//                   ) : camera.status === 'offline' ? (
//                     <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-red-950/30 to-slate-950">
//                       <WifiOff className="text-red-400 mb-4" size={48} />
//                       <div className="text-red-400 font-bold text-lg mb-1">CAMERA OFFLINE</div>
//                       <div className="text-slate-400 text-sm">Connection lost</div>
//                       <div className="text-slate-500 text-xs mt-2">Last seen: 6+ hours ago</div>
//                     </div>
//                   ) : (
//                     <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-yellow-950/30 to-slate-950">
//                       <Settings className="text-yellow-400 mb-4 animate-spin" size={48} />
//                       <div className="text-yellow-400 font-bold text-lg mb-1">UNDER MAINTENANCE</div>
//                       <div className="text-slate-400 text-sm">System upgrade in progress</div>
//                       <div className="text-slate-500 text-xs mt-2">ETA: 2 hours</div>
//                     </div>
//                   )}

//                   {camera.status === 'online' && (
//                     <div className="absolute top-3 left-3 px-3 py-1 bg-red-600 rounded-full flex items-center gap-2 shadow-lg z-10">
//                       <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
//                       <span className="text-white text-xs font-bold">LIVE</span>
//                     </div>
//                   )}

//                   {camera.status === 'online' && (
//                     <div className="absolute bottom-3 left-3 px-3 py-1 bg-slate-900/80 backdrop-blur rounded-lg text-xs text-slate-300 font-mono z-10">
//                       {new Date().toLocaleTimeString('en-IN', { hour12: false })}
//                     </div>
//                   )}
//                 </div>

//                 <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-3">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <div className="text-white font-semibold text-sm">{camera.name}</div>
//                       <div className="text-slate-300 text-xs">{camera.id}</div>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       {getStatusIcon(camera.status)}
//                       <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusBgColor(camera.status)} text-white`}>
//                         {camera.status.toUpperCase()}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-slate-900/90 backdrop-blur p-3 border-t border-slate-700">
//                   <div className="flex items-center justify-between mb-2">
//                     <div className="text-slate-300 text-xs">{camera.location}</div>
//                     {camera.flip && (
//                       <div className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/40 rounded text-purple-400 text-xs font-semibold">
//                         FLIPPED
//                       </div>
//                     )}
//                   </div>

//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       capturePhoto(camera.id);
//                     }}
//                     disabled={camera.status !== 'online'}
//                     className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-semibold transition-all ${
//                       camera.status === 'online'
//                         ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white'
//                         : 'bg-slate-700 text-slate-500 cursor-not-allowed'
//                     }`}
//                   >
//                     <Camera size={16} />
//                     {camera.status === 'online' ? 'Capture Photo' : 'Camera Unavailable'}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {capturedPhotos.length > 0 && (
//         <div className="mb-8">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-2xl font-bold text-white flex items-center gap-3">
//               <Camera className="text-cyan-400" size={28} />
//               Captured Photos Gallery
//             </h2>
//             <div className="px-4 py-2 bg-cyan-600 rounded-lg text-white font-semibold">
//               📸 {capturedPhotos.length} Photo{capturedPhotos.length > 1 ? 's' : ''}
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
//             {capturedPhotos.map((photo, idx) => (
//               <div
//                 key={idx}
//                 className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden hover:border-cyan-500/50 transition-all group"
//               >
//                 <div className="relative">
//                   <img
//                     src={photo.dataUrl}
//                     alt={`Snapshot ${idx + 1}`}
//                     className="w-full aspect-video object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
//                     <div className="absolute bottom-0 left-0 right-0 p-3 flex justify-center">
//                       <button
//                         onClick={() => downloadPhoto(photo)}
//                         className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg flex items-center gap-2 font-semibold transition-all shadow-lg"
//                       >
//                         <Download size={16} />
//                         Download
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="p-3">
//                   <div className="text-sm font-semibold text-white mb-1">{photo.cameraName}</div>
//                   <div className="text-xs text-slate-400">{photo.timestamp}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Truck TAT</div>
//           <div className="text-3xl font-bold text-blue-400">42 min</div>
//           <div className="text-xs text-green-400 mt-1">-8 min vs target</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Dock Utilization</div>
//           <div className="text-3xl font-bold text-green-400">78%</div>
//           <div className="text-xs text-slate-400 mt-1">Optimal range</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">On-Time Dispatch</div>
//           <div className="text-3xl font-bold text-green-400">96.2%</div>
//           <div className="text-xs text-green-400 mt-1">Above target</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Pick Accuracy</div>
//           <div className="text-3xl font-bold text-green-400">99.1%</div>
//           <div className="text-xs text-green-400 mt-1">+2.3% with AR</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Access Compliance</div>
//           <div className="text-3xl font-bold text-green-400">99.1%</div>
//           <div className="text-xs text-slate-400 mt-1">MFA active</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">Network Uptime</div>
//           <div className="text-3xl font-bold text-green-400">99.8%</div>
//           <div className="text-xs text-green-400 mt-1">Stable</div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
//           <div className="text-sm text-slate-400 mb-1">CCTV Uptime</div>
//           <div className="text-3xl font-bold text-yellow-400">98.7%</div>
//           <div className="text-xs text-yellow-400 mt-1">3 offline</div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <MapPin className="text-green-400" />
//             Gate ANPR Queue
//           </h3>
//           <div className="space-y-3">
//             <div className="flex items-center gap-3 mb-4">
//               <Camera className="text-blue-400" size={24} />
//               <div className="bg-slate-700/50 rounded px-3 py-1 text-green-400 text-sm font-semibold">
//                 Live ANPR Feed Active
//               </div>
//             </div>

//             <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
//               <div className="flex justify-between items-start mb-2">
//                 <div>
//                   <div className="font-semibold text-white">KA-01-BC-5678</div>
//                   <div className="text-sm text-slate-400">Appointment: 14:30 | Perishable Load</div>
//                 </div>
//                 <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">Fast-Track</span>
//               </div>
//               <div className="text-xs text-slate-300 mb-2">ANPR Confidence: 98% | Gate Entry: 14:28</div>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() =>
//                     applyAction(
//                       'assign-dock',
//                       'Truck KA-01-BC-5678 assigned to Dock-3. Bay doors opening. Expected load time: 35 minutes.'
//                     )
//                   }
//                   disabled={activeAction === 'assign-dock'}
//                   className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//                 >
//                   {activeAction === 'assign-dock' ? 'Assigning...' : 'Assign to Dock-3'}
//                 </button>
//                 <button
//                   onClick={() => setShowCCTV(true)}
//                   className="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-xs rounded transition-colors"
//                 >
//                   View Camera
//                 </button>
//               </div>
//             </div>

//             <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
//               <div className="flex justify-between items-start mb-2">
//                 <div>
//                   <div className="font-semibold text-white">KA-02-MN-9012</div>
//                   <div className="text-sm text-slate-400">Appointment: 15:00 | Dry Goods</div>
//                 </div>
//                 <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">Queued</span>
//               </div>
//               <div className="text-xs text-slate-300 mb-2">ANPR Confidence: 95% | ETA to Gate: 12 min</div>
//               <div className="text-xs text-slate-400">Web Check-In Complete</div>
//             </div>

//             <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
//               <h4 className="font-semibold text-white mb-2 text-sm">Queue Optimization</h4>
//               <p className="text-xs text-slate-300 mb-2">
//                 3 perishable loads arriving in next hour. Pre-assign Dock-3 and Dock-5 to avoid detention.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'queue',
//                     'Fast-track queue activated. Dock-3 and Dock-5 reserved for perishable loads. Estimated detention savings: ₹4,800.'
//                   )
//                 }
//                 disabled={activeAction === 'queue'}
//                 className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'queue' ? 'Applying...' : 'Apply Fast-Track'}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Truck className="text-blue-400" />
//             Dynamic Dock Assignment Board
//           </h3>
//           <div className="space-y-3">
//             <div className="grid grid-cols-2 gap-3">
//               <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-semibold text-white">Dock-1</span>
//                   <span className="text-xs text-green-400">In Use</span>
//                 </div>
//                 <div className="text-xs text-slate-300 mb-1">Current: KA-05-PQ-3456</div>
//                 <div className="text-xs text-slate-400">Remaining: 18 min</div>
//                 <div className="text-xs text-blue-400 mt-1">Next: KA-07-ST-8901</div>
//               </div>

//               <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-semibold text-white">Dock-2</span>
//                   <span className="text-xs text-green-400">In Use</span>
//                 </div>
//                 <div className="text-xs text-slate-300 mb-1">Current: KA-03-LM-7890</div>
//                 <div className="text-xs text-slate-400">Remaining: 32 min</div>
//                 <div className="text-xs text-slate-400 mt-1">Next: Open</div>
//               </div>

//               <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/30">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-semibold text-white">Dock-3</span>
//                   <span className="text-xs text-blue-400">Ready</span>
//                 </div>
//                 <div className="text-xs text-slate-300 mb-1">Reserved: Perishable</div>
//                 <div className="text-xs text-green-400">Fast-Track Active</div>
//                 <button
//                   onClick={() => setShowCCTV(true)}
//                   className="mt-2 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors w-full"
//                 >
//                   View Camera
//                 </button>
//               </div>

//               <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-500/30">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-semibold text-white">Dock-4</span>
//                   <span className="text-xs text-slate-400">Idle</span>
//                 </div>
//                 <div className="text-xs text-slate-400 mb-3">No assignment</div>
//                 <button
//                   onClick={() =>
//                     applyAction(
//                       'assign-load',
//                       'Load assigned to Dock-4. Truck KA-02-MN-9012 re-routed. ETA: 8 minutes. Bay doors prepared.'
//                     )
//                   }
//                   disabled={activeAction === 'assign-load'}
//                   className="px-2 py-1 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-800 text-white text-xs rounded transition-colors w-full"
//                 >
//                   {activeAction === 'assign-load' ? 'Assigning...' : 'Assign Load'}
//                 </button>
//               </div>
//             </div>

//             <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mt-4">
//               <h4 className="font-semibold text-white mb-2 text-sm">Rebalancing Opportunity</h4>
//               <p className="text-xs text-slate-300 mb-2">
//                 Dock-4 idle for 90 min. Pull forward appointment KA-02-MN-9012 (ETA 12 min) to improve utilization.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'rebalance',
//                     'Dock-4 assigned to KA-02-MN-9012. Estimated TAT reduction: 18 minutes. Utilization improved to 82%.'
//                   )
//                 }
//                 disabled={activeAction === 'rebalance'}
//                 className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'rebalance' ? 'Applying...' : 'Apply Rebalancing'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Package className="text-orange-400" />
//             Smart Pick Assurance
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Pick Accuracy (24h)</div>
//               <div className="text-2xl font-bold text-green-400">99.1%</div>
//               <div className="text-xs text-green-400 mt-1">+2.3% vs baseline</div>
//             </div>

//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Errors Prevented</div>
//               <div className="text-2xl font-bold text-blue-400">23</div>
//               <div className="text-xs text-slate-400 mt-1">AR/Vision caught today</div>
//             </div>

//             <div className="bg-green-500/10 border-l-4 border-green-500 rounded p-3">
//               <div className="font-semibold text-green-400 mb-1 text-sm">Vision Pick Assist Active</div>
//               <p className="text-xs text-slate-300 mb-2">
//                 AR guides to shelf, validates item and quantity, confirms tote position. All picks verified with clips.
//               </p>
//             </div>

//             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
//               <div className="font-semibold text-yellow-400 mb-1 text-sm">Error Rate Spike Detected</div>
//               <p className="text-xs text-slate-300 mb-2">
//                 SKU 7845 mispicked 3 times in 2 hours (similar packaging). Enable extra confirmation step.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'pick-assist',
//                     'Pick Assist Mode enabled for SKU 7845. Extra barcode confirmation required. Operators notified. Error rate expected to drop by 85%.'
//                   )
//                 }
//                 disabled={activeAction === 'pick-assist'}
//                 className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'pick-assist' ? 'Enabling...' : 'Enable Pick Assist Mode'}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Users className="text-green-400" />
//             Access Control & Muster
//           </h3>
//           <div className="space-y-3">
//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-1">Zone Compliance</div>
//               <div className="text-2xl font-bold text-green-400">99.1%</div>
//               <div className="text-xs text-slate-400 mt-1">MFA + Biometric active</div>
//             </div>

//             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
//               <div className="font-semibold text-yellow-400 mb-1 text-sm">Unauthorized Attempt</div>
//               <p className="text-xs text-slate-300 mb-2">
//                 Employee ID-4567 tried entering Dairy Clean Room without hygiene training at 13:42.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'training',
//                     'Hygiene training module assigned to Employee ID-4567. Course includes GMP, sanitation protocols, and PPE requirements. Access will auto-restore upon completion. HR and supervisor notified.'
//                   )
//                 }
//                 disabled={activeAction === 'training'}
//                 className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'training' ? 'Assigning...' : 'Assign Training'}
//               </button>
//             </div>

//             <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
//               <div className="font-semibold text-white mb-2">Live Muster Status</div>
//               <div className="space-y-2">
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-slate-300">Assembly Point A</span>
//                   <span className="text-green-400 font-semibold">42/42</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-slate-300">Assembly Point B</span>
//                   <span className="text-green-400 font-semibold">38/38</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-slate-300">Assembly Point C</span>
//                   <span className="text-yellow-400 font-semibold">35/37</span>
//                 </div>
//               </div>
//               <div className="mt-3 pt-3 border-t border-slate-600">
//                 <div className="text-sm text-slate-400">Muster Time to 98%</div>
//                 <div className="text-2xl font-bold text-green-400">4:12</div>
//                 <div className="text-xs text-slate-400 mt-1">Target: &lt;5 min</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//           <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//             <Wifi className="text-cyan-400" />
//             RFID/CCTV Health
//           </h3>
//           <div className="space-y-3">
//             <div className="grid grid-cols-2 gap-3">
//               <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//                 <div className="text-xs text-slate-400 mb-1">Network Uptime</div>
//                 <div className="text-2xl font-bold text-green-400">99.8%</div>
//               </div>

//               <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//                 <div className="text-xs text-slate-400 mb-1">CCTV Uptime</div>
//                 <div className="text-2xl font-bold text-yellow-400">98.7%</div>
//               </div>
//             </div>

//             <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-3">
//               <div className="font-semibold text-red-400 mb-1 text-sm flex items-center gap-2">
//                 <Camera size={16} />
//                 Cameras Offline
//               </div>
//               <p className="text-xs text-slate-300 mb-2">
//                 3 cameras offline &gt;6 hours: Dock-3, Cold Room-2, Yard. Security gap detected.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'dispatch',
//                     'Technician dispatched to restore CAM-DOCK-03, CAM-COLD-02, CAM-YARD-01. Work order WO-2847 created. ETA: 25 minutes. Network diagnostics running. Power and cabling will be checked first.'
//                   )
//                 }
//                 disabled={activeAction === 'dispatch'}
//                 className="px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'dispatch' ? 'Dispatching...' : 'Dispatch Technician'}
//               </button>
//             </div>

//             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
//               <div className="font-semibold text-yellow-400 mb-1 text-sm">RF Dead Zone Detected</div>
//               <p className="text-xs text-slate-300 mb-2">
//                 16 tablets offline near metal racking in Dispatch area. Jitter &gt;30ms.
//               </p>
//               <button
//                 onClick={() =>
//                   applyAction(
//                     'repeater',
//                     'RF repeater installation approved for Dispatch zone. Equipment ordered. Installation scheduled for tomorrow @ 06:00. Expected coverage improvement: 95% → 99.5%. Cost: ₹12,000. Tablets will auto-reconnect post-install.'
//                   )
//                 }
//                 disabled={activeAction === 'repeater'}
//                 className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
//               >
//                 {activeAction === 'repeater' ? 'Processing...' : 'Install RF Repeater'}
//               </button>
//             </div>

//             <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
//               <div className="text-sm text-slate-400 mb-2">Device Status</div>
//               <div className="flex justify-between items-center mb-1">
//                 <span className="text-xs text-slate-300">Online</span>
//                 <span className="text-green-400 font-semibold">234</span>
//               </div>
//               <div className="flex justify-between items-center">
//                 <span className="text-xs text-slate-300">Offline</span>
//                 <span className="text-red-400 font-semibold">16</span>
//               </div>
//               <div className="mt-2 pt-2 border-t border-slate-600">
//                 <div className="text-xs text-slate-400">MTTR (Last 7 Days)</div>
//                 <div className="text-lg font-bold text-green-400">14 min</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
//         <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
//           <Activity className="text-green-400" />
//           Savings & TAT Ledger
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
//             <div className="text-sm text-slate-400 mb-1">TAT Reduction Today</div>
//             <div className="text-3xl font-bold text-green-400">18 min</div>
//             <div className="text-xs text-slate-300 mt-1">Dynamic dock assignment</div>
//           </div>

//           <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
//             <div className="text-sm text-slate-400 mb-1">Errors Prevented</div>
//             <div className="text-3xl font-bold text-green-400">23</div>
//             <div className="text-xs text-slate-300 mt-1">Vision pick assist</div>
//           </div>

//           <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
//             <div className="text-sm text-slate-400 mb-1">Detention Avoided</div>
//             <div className="text-3xl font-bold text-green-400">₹4,800</div>
//             <div className="text-xs text-slate-300 mt-1">Fast-track perishables</div>
//           </div>

//           <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
//             <div className="text-sm text-slate-400 mb-1">Downtime Reduced</div>
//             <div className="text-3xl font-bold text-green-400">14 min</div>
//             <div className="text-xs text-slate-300 mt-1">MTTR improvement</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }








import { useState, useRef } from 'react';
import { ArrowLeft, Truck,RotateCcw, Play, Camera, Activity, MapPin, Package, Users, Wifi, X, Search, Grid3x3, Grid2X2, Maximize, Download, WifiOff, Settings, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CameraFeed {
  id: string;
  name: string;
  location: string; 
  status: 'online' | 'offline' | 'maintenance';
  videoUrl?: string;
  flip?: boolean;
}

export default function YardOperations() {
  const navigate = useNavigate();
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [showCCTV, setShowCCTV] = useState(false);
  const [cctvGrid, setCctvGrid] = useState<'2x2' | '3x3' | '4x4'>('2x2');
  const [searchCamera, setSearchCamera] = useState('');
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
  const [capturedPhotos, setCapturedPhotos] = useState<{ cameraId: string; timestamp: string; dataUrl: string; cameraName: string }[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'location' | 'status'>('name');
  const [filterStatus, setFilterStatus] = useState<'all' | 'online' | 'offline' | 'maintenance'>('all');
  const [playbackMode, setPlaybackMode] = useState<{ [key: string]: boolean }>({});
  const iframeRefs = useRef<{ [key: string]: HTMLIFrameElement | null }>({});

  // Enhanced camera feeds with embedded video URLs and status variations
  const mockCameras: CameraFeed[] = [
    {
      id: 'CAM-GATE-01',
      name: 'Main Gate ANPR',
      location: 'Gate Entry',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-DOCK-03',
      name: 'Dock 3 Loading',
      location: 'Dock Area',
      status: 'offline',
      videoUrl: 'https://go.screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: true
    },
    {
      id: 'CAM-COLD-02',
      name: 'Cold Room 2',
      location: 'Cold Storage',
      status: 'offline',
      videoUrl: undefined
    },
    {
      id: 'CAM-YARD-01',
      name: 'Yard Overview',
      location: 'Yard',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: true
    },
    {
      id: 'CAM-DOCK-01',
      name: 'Dock 1 Bay',
      location: 'Dock Area',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-DOCK-02',
      name: 'Dock 2 Bay',
      location: 'Dock Area',
      status: 'maintenance',
      videoUrl: 'https://go.screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-WAREHOUSE-01',
      name: 'Warehouse Aisle A',
      location: 'Warehouse',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-WAREHOUSE-02',
      name: 'Warehouse Aisle B',
      location: 'Warehouse',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: true
    },
    {
      id: 'CAM-PACK-01',
      name: 'Packaging Line',
      location: 'Production',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhh8nqWfk?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-ENTRY-02',
      name: 'Personnel Entry',
      location: 'Access Control',
      status: 'offline',
      videoUrl: undefined
    },
    {
      id: 'CAM-EXIT-01',
      name: 'Exit Gate',
      location: 'Gate',
      status: 'maintenance',
      videoUrl: 'https://go.screenpal.com/player/cTlhhsnqWfh?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: false
    },
    {
      id: 'CAM-PARKING-01',
      name: 'Parking Area',
      location: 'Parking',
      status: 'online',
      videoUrl: 'https://go.screenpal.com/player/cTlhhLnqWft?ff=1&title=0&ahc=1&a=1&bg=transparent&width=100%&height=100%',
      flip: true
    }
  ];

  const applyAction = (id: string, message: string) => {
    setActiveAction(id);
    setTimeout(() => {
      alert(message);
      setActiveAction(null);
    }, 1500);
  };

  // Apply search filter
  let filteredCameras = mockCameras.filter(
    (cam) =>
      cam.name.toLowerCase().includes(searchCamera.toLowerCase()) ||
      cam.location.toLowerCase().includes(searchCamera.toLowerCase()) ||
      cam.id.toLowerCase().includes(searchCamera.toLowerCase())
  );

  // Apply status filter
  if (filterStatus !== 'all') {
    filteredCameras = filteredCameras.filter(cam => cam.status === filterStatus);
  }

  // Apply sorting
  filteredCameras = filteredCameras.sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'location') {
      return a.location.localeCompare(b.location);
    } else if (sortBy === 'status') {
      const statusOrder = { online: 0, maintenance: 1, offline: 2 };
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return 0;
  });

  const gridCols =
    cctvGrid === '2x2' ? 'grid-cols-2' : cctvGrid === '3x3' ? 'grid-cols-3' : 'grid-cols-4';
  const camerasToShow = cctvGrid === '2x2' ? 4 : cctvGrid === '3x3' ? 9 : 16;

  // Capture photo function
  const capturePhoto = (cameraId: string) => {
    const camera = mockCameras.find(c => c.id === cameraId);
    if (!camera || camera.status !== 'online') return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = 1280;
    canvas.height = 720;

    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1e293b');
      gradient.addColorStop(1, '#0f172a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(camera.name, canvas.width / 2, 80);

      ctx.font = '32px Arial';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(camera.location, canvas.width / 2, 130);
      ctx.fillText(camera.id, canvas.width / 2, 170);

      const timestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'medium',
        timeZone: 'Asia/Kolkata'
      });
      ctx.fillStyle = '#22d3ee';
      ctx.font = '28px Arial';
      ctx.fillText(timestamp, canvas.width / 2, canvas.height - 60);

      ctx.fillStyle = '#22d3ee';
      ctx.font = 'bold 36px Arial';
      ctx.fillText('📸 SNAPSHOT CAPTURED', canvas.width / 2, canvas.height / 2);

      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('🔴 LIVE FEED', 40, 60);

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

      const dataUrl = canvas.toDataURL('image/png');

      const newPhoto = {
        cameraId,
        cameraName: camera.name,
        timestamp,
        dataUrl
      };

      setCapturedPhotos(prev => [newPhoto, ...prev].slice(0, 20));

      alert(`✓ Photo captured successfully!\n\nCamera: ${camera.name}\nLocation: ${camera.location}\nTimestamp: ${timestamp}\n\nPhoto saved to gallery`);
    }
  };

  const downloadPhoto = (photo: { cameraId: string; timestamp: string; dataUrl: string; cameraName: string }) => {
    const link = document.createElement('a');
    link.href = photo.dataUrl;
    link.download = `${photo.cameraName}_${photo.timestamp.replace(/[/:,\s]/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Toggle playback mode
  const togglePlayback = (cameraId: string) => {
    setPlaybackMode(prev => ({
      ...prev,
      [cameraId]: !prev[cameraId]
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'border-green-500/50';
      case 'offline':
        return 'border-red-500/50';
      case 'maintenance':
        return 'border-yellow-500/50';
      default:
        return 'border-slate-500/50';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'offline':
        return 'bg-red-500';
      case 'maintenance':
        return 'bg-yellow-500';
      default:
        return 'bg-slate-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <Wifi className="text-green-400" size={16} />;
      case 'offline':
        return <WifiOff className="text-red-400" size={16} />;
      case 'maintenance':
        return <Settings className="text-yellow-400 animate-spin" size={16} />;
      default:
        return <WifiOff className="text-slate-400" size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <button
        onClick={() => navigate('/shared-services')}
        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back to Shared Services</span>
      </button>

      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Yard Operations & Logistics Control</h1>
          <p className="text-slate-300">
            Unified control for gate access, dock orchestration, warehouse execution, and network health
          </p>
        </div>
        <button
          onClick={() => setShowCCTV(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all shadow-lg font-semibold"
        >
          <Camera size={20} />
          <span>View CCTV Feeds</span>
        </button>
      </div>

      {/* CCTV Modal - ENHANCED VERSION */}
      {showCCTV && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          {/* Fixed Header */}
          <div className="flex-shrink-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-cyan-500/30 shadow-2xl">
            <div className="p-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-600/20 rounded-lg">
                    <Video className="text-cyan-400" size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    CCTV Surveillance Center
                  </h2>

                  {/* Grid Controls */}
                  <div className="flex gap-1.5 ml-2">
                    <button
                      onClick={() => setCctvGrid('2x2')}
                      className={`p-1.5 rounded-lg transition-all text-xs font-semibold ${
                        cctvGrid === '2x2' 
                          ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50' 
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600'
                      }`}
                      title="2x2 Grid"
                    >
                      <Grid2X2 size={16} />
                    </button>
                    <button
                      onClick={() => setCctvGrid('3x3')}
                      className={`p-1.5 rounded-lg transition-all text-xs font-semibold ${
                        cctvGrid === '3x3' 
                          ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50' 
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600'
                      }`}
                      title="3x3 Grid"
                    >
                      <Grid3x3 size={16} />
                    </button>
                    <button
                      onClick={() => setCctvGrid('4x4')}
                      className={`p-1.5 rounded-lg transition-all text-xs font-semibold ${
                        cctvGrid === '4x4' 
                          ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50' 
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600'
                      }`}
                      title="4x4 Grid"
                    >
                      <Maximize size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Status Badges */}
                  <div className="flex gap-1.5">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-green-500/20 rounded-lg border border-green-500/50">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-300 text-xs font-bold">{mockCameras.filter(c => c.status === 'online').length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-yellow-500/20 rounded-lg border border-yellow-500/50">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
                      <span className="text-yellow-300 text-xs font-bold">{mockCameras.filter(c => c.status === 'maintenance').length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-red-500/20 rounded-lg border border-red-500/50">
                      <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                      <span className="text-red-300 text-xs font-bold">{mockCameras.filter(c => c.status === 'offline').length}</span>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex gap-1.5">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-slate-400" size={14} />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchCamera}
                        onChange={(e) => setSearchCamera(e.target.value)}
                        className="pl-7 pr-2 py-1.5 bg-slate-800/80 text-white text-xs rounded-lg border border-slate-600 focus:border-cyan-500 outline-none w-32"
                      />
                    </div>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'name' | 'location' | 'status')}
                      className="px-2 py-1.5 bg-slate-800/80 text-white text-xs rounded-lg border border-slate-600 focus:border-cyan-500 outline-none cursor-pointer"
                    >
                      <option value="status">Status</option>
                      <option value="name">Name</option>
                      <option value="location">Location</option>
                    </select>

                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as 'all' | 'online' | 'offline' | 'maintenance')}
                      className="px-2 py-1.5 bg-slate-800/80 text-white text-xs rounded-lg border border-slate-600 focus:border-cyan-500 outline-none cursor-pointer"
                    >
                      <option value="all">All</option>
                      <option value="online">Online</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="offline">Offline</option>
                    </select>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={() => setShowCCTV(false)}
                    className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
                    title="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area with Split View */}
          <div className="flex-1 flex gap-2 p-2 overflow-hidden">
            {/* Camera Grid - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <div className={`grid ${gridCols} gap-2 h-fit`}>
                {filteredCameras.slice(0, camerasToShow).map((camera) => (
                  <div
                    key={camera.id}
                    className={`bg-slate-900 rounded-lg overflow-hidden border-2 ${getStatusColor(camera.status)} hover:border-cyan-400 transition-all relative flex flex-col shadow-xl`}
                    style={{ minHeight: cctvGrid === '4x4' ? '200px' : '280px' }}
                  >
                    {/* Video Container */}
                    <div className="relative flex-1 bg-slate-950">
                      {camera.status === 'online' && camera.videoUrl ? (
                        <div className={`w-full h-full ${camera.flip ? 'transform scale-x-[-1]' : ''}`}>
                          <iframe
                            ref={(el) => (iframeRefs.current[camera.id] = el)}
                            src={`${camera.videoUrl}&autoplay=1&muted=1&loop=1`}
                            className="w-full h-full border-0"
                            allow="autoplay; fullscreen"
                            title={camera.name}
                            style={{ display: 'block' }}
                          />
                        </div>
                      ) : camera.status === 'offline' ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-red-950/30 to-slate-950">
                          <WifiOff className="text-red-400 mb-2" size={cctvGrid === '4x4' ? 28 : 36} />
                          <div className="text-red-400 font-bold text-sm mb-0.5">OFFLINE</div>
                          <div className="text-slate-400 text-xs">Connection lost</div>
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-yellow-950/30 to-slate-950">
                          <Settings className="text-yellow-400 mb-2 animate-spin" size={cctvGrid === '4x4' ? 28 : 36} />
                          <div className="text-yellow-400 font-bold text-sm mb-0.5">MAINTENANCE</div>
                          <div className="text-slate-400 text-xs">In progress</div>
                        </div>
                      )}

                      {/* LIVE Indicator */}
                      {camera.status === 'online' && (
                        <>
                          <div className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-red-600 rounded-full flex items-center gap-1 shadow-lg z-10">
                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                            <span className="text-white text-xs font-bold">LIVE</span>
                          </div>
                          <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 bg-slate-900/90 backdrop-blur rounded text-xs text-slate-300 font-mono z-10">
                            {new Date().toLocaleTimeString('en-IN', { hour12: false })}
                          </div>
                        </>
                      )}

                      {/* Camera Info Overlay */}
                      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/90 to-transparent p-1.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-white font-semibold text-xs">{camera.name}</div>
                            <div className="text-slate-400 text-xs">{camera.location}</div>
                          </div>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(camera.status)}
                            <span className={`px-1.5 py-0.5 rounded text-xs font-bold ${getStatusBgColor(camera.status)} text-white`}>
                              {camera.status === 'online' ? 'ON' : camera.status === 'offline' ? 'OFF' : 'MAINT'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Controls Section - ALWAYS VISIBLE */}
                    <div className="bg-slate-900/95 p-1.5 border-t border-slate-700">
                      <div className="grid grid-cols-3 gap-1">
                        {/* Play/Pause Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const iframe = iframeRefs.current[camera.id];
                            if (iframe) {
                              const src = iframe.src;
                              iframe.src = '';
                              setTimeout(() => { iframe.src = src; }, 50);
                            }
                          }}
                          disabled={camera.status !== 'online'}
                          className={`flex items-center justify-center gap-0.5 px-1 py-1 rounded text-xs font-bold transition-all ${
                            camera.status === 'online'
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                          }`}
                          title="Reload Feed"
                        >
                          <Play size={10} />
                          {cctvGrid !== '4x4' && <span className="text-xs">Play</span>}
                        </button>

                        {/* Rewind Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const iframe = iframeRefs.current[camera.id];
                            if (iframe) {
                              const src = iframe.src;
                              iframe.src = '';
                              setTimeout(() => { 
                                iframe.src = src;
                                alert('🔄 Video rewinded!');
                              }, 100);
                            }
                          }}
                          disabled={camera.status !== 'online'}
                          className={`flex items-center justify-center gap-0.5 px-1 py-1 rounded text-xs font-bold transition-all ${
                            camera.status === 'online'
                              ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white'
                              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                          }`}
                          title="Rewind to start"
                        >
                          <RotateCcw size={10} />
                          {cctvGrid !== '4x4' && <span className="text-xs">Rev</span>}
                        </button>

                        {/* Capture Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            capturePhoto(camera.id);
                          }}
                          disabled={camera.status !== 'online'}
                          className={`flex items-center justify-center gap-0.5 px-1 py-1 rounded text-xs font-bold transition-all ${
                            camera.status === 'online'
                              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white'
                              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                          }`}
                          title="Capture current frame"
                        >
                          <Camera size={10} />
                          {cctvGrid !== '4x4' && <span className="text-xs">Cap</span>}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Captured Photos Sidebar - INSIDE CCTV MODAL */}
            {capturedPhotos.length > 0 && (
              <div className="w-80 flex-shrink-0 bg-slate-900/50 rounded-lg border border-cyan-500/30 overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-2 border-b border-cyan-500/30">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-sm flex items-center gap-2">
                      <Camera className="text-cyan-400" size={16} />
                      Captured Photos
                    </h3>
                    <div className="px-2 py-0.5 bg-cyan-600/80 rounded text-white text-xs font-bold">
                      {capturedPhotos.length}
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {capturedPhotos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800/80 rounded-lg border border-slate-700 overflow-hidden hover:border-cyan-500/50 transition-all group"
                    >
                      <div className="relative">
                        <img
                          src={photo.dataUrl}
                          alt={`Capture ${idx + 1}`}
                          className="w-full aspect-video object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute bottom-0 left-0 right-0 p-2 flex justify-center">
                            <button
                              onClick={() => downloadPhoto(photo)}
                              className="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white rounded flex items-center gap-1.5 font-semibold text-xs transition-all"
                            >
                              <Download size={12} />
                              Download
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="p-1.5">
                        <div className="text-white text-xs font-semibold mb-0.5">{photo.cameraName}</div>
                        <div className="text-slate-400 text-xs font-mono">{photo.timestamp}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Truck TAT</div>
          <div className="text-3xl font-bold text-blue-400">42 min</div>
          <div className="text-xs text-green-400 mt-1">-8 min vs target</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Dock Utilization</div>
          <div className="text-3xl font-bold text-green-400">78%</div>
          <div className="text-xs text-slate-400 mt-1">Optimal range</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">On-Time Dispatch</div>
          <div className="text-3xl font-bold text-green-400">96.2%</div>
          <div className="text-xs text-green-400 mt-1">Above target</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Pick Accuracy</div>
          <div className="text-3xl font-bold text-green-400">99.1%</div>
          <div className="text-xs text-green-400 mt-1">+2.3% with AR</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Access Compliance</div>
          <div className="text-3xl font-bold text-green-400">99.1%</div>
          <div className="text-xs text-slate-400 mt-1">MFA active</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">Network Uptime</div>
          <div className="text-3xl font-bold text-green-400">99.8%</div>
          <div className="text-xs text-green-400 mt-1">Stable</div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-500/20">
          <div className="text-sm text-slate-400 mb-1">CCTV Uptime</div>
          <div className="text-3xl font-bold text-yellow-400">98.7%</div>
          <div className="text-xs text-yellow-400 mt-1">3 offline</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <MapPin className="text-green-400" />
            Gate ANPR Queue
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-4">
              <Camera className="text-blue-400" size={24} />
              <div className="bg-slate-700/50 rounded px-3 py-1 text-green-400 text-sm font-semibold">
                Live ANPR Feed Active
              </div>
            </div>

            <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-white">KA-01-BC-5678</div>
                  <div className="text-sm text-slate-400">Appointment: 14:30 | Perishable Load</div>
                </div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">Fast-Track</span>
              </div>
              <div className="text-xs text-slate-300 mb-2">ANPR Confidence: 98% | Gate Entry: 14:28</div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    applyAction(
                      'assign-dock',
                      'Truck KA-01-BC-5678 assigned to Dock-3. Bay doors opening. Expected load time: 35 minutes.'
                    )
                  }
                  disabled={activeAction === 'assign-dock'}
                  className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
                >
                  {activeAction === 'assign-dock' ? 'Assigning...' : 'Assign to Dock-3'}
                </button>
                <button
                  onClick={() => setShowCCTV(true)}
                  className="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-xs rounded transition-colors"
                >
                  View Camera
                </button>
              </div>
            </div>

            <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-white">KA-02-MN-9012</div>
                  <div className="text-sm text-slate-400">Appointment: 15:00 | Dry Goods</div>
                </div>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">Queued</span>
              </div>
              <div className="text-xs text-slate-300 mb-2">ANPR Confidence: 95% | ETA to Gate: 12 min</div>
              <div className="text-xs text-slate-400">Web Check-In Complete</div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 text-sm">Queue Optimization</h4>
              <p className="text-xs text-slate-300 mb-2">
                3 perishable loads arriving in next hour. Pre-assign Dock-3 and Dock-5 to avoid detention.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'queue',
                    'Fast-track queue activated. Dock-3 and Dock-5 reserved for perishable loads. Estimated detention savings: ₹4,800.'
                  )
                }
                disabled={activeAction === 'queue'}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'queue' ? 'Applying...' : 'Apply Fast-Track'}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Truck className="text-blue-400" />
            Dynamic Dock Assignment Board
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white">Dock-1</span>
                  <span className="text-xs text-green-400">In Use</span>
                </div>
                <div className="text-xs text-slate-300 mb-1">Current: KA-05-PQ-3456</div>
                <div className="text-xs text-slate-400">Remaining: 18 min</div>
                <div className="text-xs text-blue-400 mt-1">Next: KA-07-ST-8901</div>
              </div>

              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white">Dock-2</span>
                  <span className="text-xs text-green-400">In Use</span>
                </div>
                <div className="text-xs text-slate-300 mb-1">Current: KA-03-LM-7890</div>
                <div className="text-xs text-slate-400">Remaining: 32 min</div>
                <div className="text-xs text-slate-400 mt-1">Next: Open</div>
              </div>

              <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white">Dock-3</span>
                  <span className="text-xs text-blue-400">Ready</span>
                </div>
                <div className="text-xs text-slate-300 mb-1">Reserved: Perishable</div>
                <div className="text-xs text-green-400">Fast-Track Active</div>
                <button
                  onClick={() => setShowCCTV(true)}
                  className="mt-2 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors w-full"
                >
                  View Camera
                </button>
              </div>

              <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-500/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white">Dock-4</span>
                  <span className="text-xs text-slate-400">Idle</span>
                </div>
                <div className="text-xs text-slate-400 mb-3">No assignment</div>
                <button
                  onClick={() =>
                    applyAction(
                      'assign-load',
                      'Load assigned to Dock-4. Truck KA-02-MN-9012 re-routed. ETA: 8 minutes. Bay doors prepared.'
                    )
                  }
                  disabled={activeAction === 'assign-load'}
                  className="px-2 py-1 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-800 text-white text-xs rounded transition-colors w-full"
                >
                  {activeAction === 'assign-load' ? 'Assigning...' : 'Assign Load'}
                </button>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mt-4">
              <h4 className="font-semibold text-white mb-2 text-sm">Rebalancing Opportunity</h4>
              <p className="text-xs text-slate-300 mb-2">
                Dock-4 idle for 90 min. Pull forward appointment KA-02-MN-9012 (ETA 12 min) to improve utilization.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'rebalance',
                    'Dock-4 assigned to KA-02-MN-9012. Estimated TAT reduction: 18 minutes. Utilization improved to 82%.'
                  )
                }
                disabled={activeAction === 'rebalance'}
                className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'rebalance' ? 'Applying...' : 'Apply Rebalancing'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Package className="text-orange-400" />
            Smart Pick Assurance
          </h3>
          <div className="space-y-3">
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Pick Accuracy (24h)</div>
              <div className="text-2xl font-bold text-green-400">99.1%</div>
              <div className="text-xs text-green-400 mt-1">+2.3% vs baseline</div>
            </div>

            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Errors Prevented</div>
              <div className="text-2xl font-bold text-blue-400">23</div>
              <div className="text-xs text-slate-400 mt-1">AR/Vision caught today</div>
            </div>

            <div className="bg-green-500/10 border-l-4 border-green-500 rounded p-3">
              <div className="font-semibold text-green-400 mb-1 text-sm">Vision Pick Assist Active</div>
              <p className="text-xs text-slate-300 mb-2">
                AR guides to shelf, validates item and quantity, confirms tote position. All picks verified with clips.
              </p>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
              <div className="font-semibold text-yellow-400 mb-1 text-sm">Error Rate Spike Detected</div>
              <p className="text-xs text-slate-300 mb-2">
                SKU 7845 mispicked 3 times in 2 hours (similar packaging). Enable extra confirmation step.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'pick-assist',
                    'Pick Assist Mode enabled for SKU 7845. Extra barcode confirmation required. Operators notified. Error rate expected to drop by 85%.'
                  )
                }
                disabled={activeAction === 'pick-assist'}
                className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'pick-assist' ? 'Enabling...' : 'Enable Pick Assist Mode'}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Users className="text-green-400" />
            Access Control & Muster
          </h3>
          <div className="space-y-3">
            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-1">Zone Compliance</div>
              <div className="text-2xl font-bold text-green-400">99.1%</div>
              <div className="text-xs text-slate-400 mt-1">MFA + Biometric active</div>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
              <div className="font-semibold text-yellow-400 mb-1 text-sm">Unauthorized Attempt</div>
              <p className="text-xs text-slate-300 mb-2">
                Employee ID-4567 tried entering Dairy Clean Room without hygiene training at 13:42.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'training',
                    'Hygiene training module assigned to Employee ID-4567. Course includes GMP, sanitation protocols, and PPE requirements. Access will auto-restore upon completion. HR and supervisor notified.'
                  )
                }
                disabled={activeAction === 'training'}
                className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'training' ? 'Assigning...' : 'Assign Training'}
              </button>
            </div>

            <div className="bg-slate-700/30 rounded-lg p-4 border border-blue-500/10">
              <div className="font-semibold text-white mb-2">Live Muster Status</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">Assembly Point A</span>
                  <span className="text-green-400 font-semibold">42/42</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">Assembly Point B</span>
                  <span className="text-green-400 font-semibold">38/38</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-300">Assembly Point C</span>
                  <span className="text-yellow-400 font-semibold">35/37</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-600">
                <div className="text-sm text-slate-400">Muster Time to 98%</div>
                <div className="text-2xl font-bold text-green-400">4:12</div>
                <div className="text-xs text-slate-400 mt-1">Target: &lt;5 min</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <Wifi className="text-cyan-400" />
            RFID/CCTV Health
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
                <div className="text-xs text-slate-400 mb-1">Network Uptime</div>
                <div className="text-2xl font-bold text-green-400">99.8%</div>
              </div>

              <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
                <div className="text-xs text-slate-400 mb-1">CCTV Uptime</div>
                <div className="text-2xl font-bold text-yellow-400">98.7%</div>
              </div>
            </div>

            <div className="bg-red-500/10 border-l-4 border-red-500 rounded p-3">
              <div className="font-semibold text-red-400 mb-1 text-sm flex items-center gap-2">
                <Camera size={16} />
                Cameras Offline
              </div>
              <p className="text-xs text-slate-300 mb-2">
                3 cameras offline &gt;6 hours: Dock-3, Cold Room-2, Yard. Security gap detected.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'dispatch',
                    'Technician dispatched to restore CAM-DOCK-03, CAM-COLD-02, CAM-YARD-01. Work order WO-2847 created. ETA: 25 minutes. Network diagnostics running. Power and cabling will be checked first.'
                  )
                }
                disabled={activeAction === 'dispatch'}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'dispatch' ? 'Dispatching...' : 'Dispatch Technician'}
              </button>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 rounded p-3">
              <div className="font-semibold text-yellow-400 mb-1 text-sm">RF Dead Zone Detected</div>
              <p className="text-xs text-slate-300 mb-2">
                16 tablets offline near metal racking in Dispatch area. Jitter &gt;30ms.
              </p>
              <button
                onClick={() =>
                  applyAction(
                    'repeater',
                    'RF repeater installation approved for Dispatch zone. Equipment ordered. Installation scheduled for tomorrow @ 06:00. Expected coverage improvement: 95% → 99.5%. Cost: ₹12,000. Tablets will auto-reconnect post-install.'
                  )
                }
                disabled={activeAction === 'repeater'}
                className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 disabled:bg-slate-600 text-white text-xs rounded transition-colors"
              >
                {activeAction === 'repeater' ? 'Processing...' : 'Install RF Repeater'}
              </button>
            </div>

            <div className="bg-slate-700/30 rounded p-3 border border-blue-500/10">
              <div className="text-sm text-slate-400 mb-2">Device Status</div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-slate-300">Online</span>
                <span className="text-green-400 font-semibold">234</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-300">Offline</span>
                <span className="text-red-400 font-semibold">16</span>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-600">
                <div className="text-xs text-slate-400">MTTR (Last 7 Days)</div>
                <div className="text-lg font-bold text-green-400">14 min</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-lg p-6 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
          <Activity className="text-green-400" />
          Savings & TAT Ledger
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-1">TAT Reduction Today</div>
            <div className="text-3xl font-bold text-green-400">18 min</div>
            <div className="text-xs text-slate-300 mt-1">Dynamic dock assignment</div>
          </div>

          <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-1">Errors Prevented</div>
            <div className="text-3xl font-bold text-green-400">23</div>
            <div className="text-xs text-slate-300 mt-1">Vision pick assist</div>
          </div>

          <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-1">Detention Avoided</div>
            <div className="text-3xl font-bold text-green-400">₹4,800</div>
            <div className="text-xs text-slate-300 mt-1">Fast-track perishables</div>
          </div>

          <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
            <div className="text-sm text-slate-400 mb-1">Downtime Reduced</div>
            <div className="text-3xl font-bold text-green-400">14 min</div>
            <div className="text-xs text-slate-300 mt-1">MTTR improvement</div>
          </div>
        </div>
      </div>
    </div>
  );
}