import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

interface SimulationStep {
  phase: string;
  step: number;
  name: string;
  weight: number;
  loss: number;
  time: number;
  desc: string;
}

const SIMULATION_STEPS: SimulationStep[] = [
  // PHASE 1: IMPORT (8 steps)
  { phase: 'IMPORT', step: 1, name: 'Purchase Order', weight: 60000, loss: 0, time: 0, desc: 'PO generated, truck ready' },
  { phase: 'IMPORT', step: 2, name: 'Gate Entry - ANPR', weight: 60000, loss: 0, time: 5, desc: 'ANPR captures license plate' },
  { phase: 'IMPORT', step: 3, name: 'Security Check', weight: 60000, loss: 0, time: 10, desc: 'Security scan complete' },
  { phase: 'IMPORT', step: 4, name: 'Dock Assignment', weight: 60000, loss: 0, time: 15, desc: 'Truck positioned at Dock-1' },
  { phase: 'IMPORT', step: 5, name: 'Unloading Start', weight: 59200, loss: 800, time: 20, desc: 'First pallet unloaded (0.8 tons)' },
  { phase: 'IMPORT', step: 6, name: 'Unloading Continues', weight: 54400, loss: 4800, time: 60, desc: '6 pallets unloaded (67% complete)' },
  { phase: 'IMPORT', step: 7, name: 'QC Sampling', weight: 54400, loss: 0, time: 75, desc: 'Sample collection for testing' },
  { phase: 'IMPORT', step: 8, name: 'Final Unloading', weight: 52800, loss: 1600, time: 90, desc: 'All 9 pallets unloaded' },
  // PHASE 2: STORAGE (4 steps)
  { phase: 'STORAGE', step: 9, name: 'Put-Away to Silo-A', weight: 51000, loss: 1800, time: 110, desc: '6 pallets into Silo-A' },
  { phase: 'STORAGE', step: 10, name: 'QC Release', weight: 51000, loss: 0, time: 135, desc: 'QC results: PASS' },
  { phase: 'STORAGE', step: 11, name: 'Inventory Recording', weight: 51000, loss: 0, time: 140, desc: 'ERP updated, 8.2 days stock' },
  { phase: 'STORAGE', step: 12, name: 'Cycle Count', weight: 51000, loss: 0, time: 145, desc: 'Physical count verified' },
  // PHASE 3: MANUFACTURING (12 steps)
  { phase: 'MANUFACTURING', step: 13, name: 'PWO Creation', weight: 60, loss: 0, time: 180, desc: 'Batch BSC-47, 1800 units' },
  { phase: 'MANUFACTURING', step: 14, name: 'Ingredient Weighing', weight: 126, loss: 0, time: 190, desc: 'Flour 60kg staged' },
  { phase: 'MANUFACTURING', step: 15, name: 'Sieving', weight: 59.5, loss: 0.5, time: 200, desc: '0.5kg dust removed' },
  { phase: 'MANUFACTURING', step: 16, name: 'Dough Mixing', weight: 126, loss: 0, time: 212, desc: 'All ingredients combined' },
  { phase: 'MANUFACTURING', step: 17, name: 'Dough Resting', weight: 125.9, loss: 0.1, time: 232, desc: 'Moisture equilibration' },
  { phase: 'MANUFACTURING', step: 18, name: 'Forming', weight: 122.4, loss: 3.5, time: 250, desc: '1800 biscuits formed, 3.5kg scrap' },
  { phase: 'MANUFACTURING', step: 19, name: 'Baking', weight: 117.9, loss: 4.5, time: 285, desc: 'Moisture reduction 4.5kg' },
  { phase: 'MANUFACTURING', step: 20, name: 'Cooling', weight: 117.6, loss: 0.3, time: 300, desc: 'Cooled to 32°C' },
  { phase: 'MANUFACTURING', step: 21, name: 'In-line QC', weight: 117.6, loss: 0, time: 310, desc: 'Quality checks: PASS' },
  { phase: 'MANUFACTURING', step: 22, name: 'Primary Packaging', weight: 120, loss: -2.4, time: 346, desc: '2.1kg packaging added' },
  // PHASE 4: QC RELEASE (3 steps)
  { phase: 'QC', step: 23, name: 'Final QC Sampling', weight: 120, loss: 0, time: 360, desc: '5 pack samples tested' },
  { phase: 'QC', step: 24, name: 'Batch Release', weight: 120, loss: 0, time: 420, desc: 'Provisional approval issued' },
  { phase: 'QC', step: 25, name: 'CoA Generation', weight: 120, loss: 0, time: 425, desc: 'Certificate digitally signed' },
  // PHASE 5: FG STORAGE (2 steps)
  { phase: 'FG_STORAGE', step: 26, name: 'Pallet Build', weight: 140, loss: -20, time: 450, desc: '2 pallets formed' },
  { phase: 'FG_STORAGE', step: 27, name: 'Warehouse Put-Away', weight: 140, loss: 0, time: 465, desc: 'Bay-05, Rack-3, Level-2' },
  // PHASE 6: DISPATCH (2 steps)
  { phase: 'DISPATCH', step: 28, name: 'Order Picking', weight: 60, loss: 0, time: 480, desc: '40 cartons picked' },
  { phase: 'DISPATCH', step: 29, name: 'Truck Loading', weight: 60, loss: 0, time: 495, desc: 'Dispatched to customer' },
  { phase: 'COMPLETE', step: 30, name: 'Process Complete', weight: 60, loss: 0, time: 495, desc: 'End-to-end cycle finished' }
];

export function DigitalTwinSimulation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying && currentStep < SIMULATION_STEPS.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, 2000 / speed);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (currentStep >= SIMULATION_STEPS.length - 1) setIsPlaying(false);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, currentStep, speed]);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const currentStepData = SIMULATION_STEPS[currentStep];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            <Play className="w-5 h-5" />
          </button>
          <button
            onClick={handlePause}
            disabled={!isPlaying}
            className="p-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            <Pause className="w-5 h-5" />
          </button>
          <button
            onClick={handleReset}
            className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm"
          >
            <option value="0.5">0.5x Speed</option>
            <option value="1">1x Speed</option>
            <option value="2">2x Speed</option>
            <option value="5">5x Speed</option>
          </select>
        </div>
      </div>

      {/* Current Step Info */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-slate-400 mb-1">Current Step</div>
            <div className="font-semibold">{currentStepData.step}. {currentStepData.name}</div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">Weight</div>
            <div className="font-semibold text-blue-400">{(currentStepData.weight / 1000).toFixed(1)} tons</div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">Status</div>
            <div className="text-sm">{currentStepData.desc}</div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-2 min-w-max">
          {SIMULATION_STEPS.map((step, idx) => (
            <button
              key={step.step}
              onClick={() => setCurrentStep(idx)}
              className={`min-w-[120px] p-3 rounded-lg border-2 transition-all ${
                idx === currentStep
                  ? 'bg-blue-600/20 border-blue-500'
                  : idx < currentStep
                  ? 'bg-green-600/20 border-green-500/50'
                  : 'bg-slate-800/50 border-slate-700'
              }`}
            >
              <div className="font-semibold text-sm mb-1">Step {step.step}</div>
              <div className="text-xs text-slate-400">{step.name}</div>
              <div className="text-xs text-blue-400 mt-1">{(step.weight / 1000).toFixed(1)}t</div>
            </button>
          ))}
        </div>
      </div>

      {/* 3D Visual */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-8 min-h-[400px] flex items-center justify-center relative overflow-hidden">
        <svg viewBox="0 0 1200 500" className="w-full h-full max-h-[500px]">
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(74, 124, 126, 0.1)" strokeWidth="1"/>
            </pattern>
            <linearGradient id="truckGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#4a7c7e', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#2d5456', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <rect width="1200" height="500" fill="url(#grid)"/>

          {/* Truck */}
          <g opacity={currentStepData.phase === 'IMPORT' ? 1 : 0.3}>
            <rect x="50" y="250" width="180" height="120" fill="url(#truckGradient)" stroke="#4a7c7e" strokeWidth="3" rx="5"/>
            <rect x="80" y="280" width="120" height="50" fill="rgba(26, 31, 53, 0.9)" stroke="#06B6D4" strokeWidth="2" rx="5"/>
            <text x="140" y="312" fill="#06B6D4" fontSize="28" fontWeight="bold" textAnchor="middle">
              {currentStepData.step <= 8 ? (currentStepData.weight / 1000).toFixed(1) : '60.0'}t
            </text>
            <circle cx="100" cy="380" r="18" fill="#2d3748" stroke="#4a7c7e" strokeWidth="2"/>
            <circle cx="180" cy="380" r="18" fill="#2d3748" stroke="#4a7c7e" strokeWidth="2"/>
          </g>

          {/* Dock */}
          <g opacity={currentStepData.step >= 4 && currentStepData.step <= 8 ? 1 : 0.3}>
            <rect x="350" y="280" width="100" height="100" fill="#1a1f35" stroke="#4a7c7e" strokeWidth="2"/>
            <text x="400" y="325" fill="#E0E7FF" fontSize="12" textAnchor="middle">DOCK-1</text>
            <text x="400" y="345" fill="#06B6D4" fontSize="10" textAnchor="middle">Unloading</text>
          </g>

          {/* Silo */}
          <g opacity={currentStepData.phase === 'STORAGE' ? 1 : 0.3}>
            <ellipse cx="520" cy="360" rx="35" ry="60" fill="#2d3748" stroke="#4a7c7e" strokeWidth="2"/>
            <rect x="485" y="300" width="70" height="60" fill="#2d3748" stroke="#4a7c7e" strokeWidth="2"/>
            <text x="520" y="340" fill="#E0E7FF" fontSize="11" textAnchor="middle">Silo-A</text>
            <text x="520" y="355" fill="#06B6D4" fontSize="9" textAnchor="middle">
              {currentStepData.step >= 9 ? (currentStepData.weight / 1000).toFixed(1) : '45'}t
            </text>
          </g>

          {/* Manufacturing */}
          <g opacity={currentStepData.phase === 'MANUFACTURING' ? 1 : 0.3}>
            <rect x="700" y="250" width="180" height="150" fill="#1a1f35" stroke="#4a7c7e" strokeWidth="3"/>
            <text x="790" y="280" fill="#E0E7FF" fontSize="14" fontWeight="bold" textAnchor="middle">MANUFACTURING</text>
            <rect x="720" y="320" width="140" height="60" fill="rgba(154, 107, 92, 0.3)" stroke="#9a6b5c" strokeWidth="2" rx="5">
              {currentStepData.phase === 'MANUFACTURING' && (
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite"/>
              )}
            </rect>
            <text x="790" y="355" fill="#E0E7FF" fontSize="11" textAnchor="middle">5-Zone Oven</text>
          </g>

          {/* QC Lab */}
          <g opacity={currentStepData.phase === 'QC' ? 1 : 0.3}>
            <rect x="920" y="280" width="80" height="100" fill="#1a1f35" stroke="#6b9380" strokeWidth="2"/>
            <text x="960" y="320" fill="#6b9380" fontSize="11" textAnchor="middle">QC LAB</text>
          </g>

          {/* FG Warehouse */}
          <g opacity={currentStepData.phase === 'FG_STORAGE' || currentStepData.phase === 'DISPATCH' ? 1 : 0.3}>
            <rect x="1040" y="250" width="120" height="150" fill="#1a1f35" stroke="#4a7c7e" strokeWidth="3"/>
            <text x="1100" y="315" fill="#E0E7FF" fontSize="12" fontWeight="bold" textAnchor="middle">FG WAREHOUSE</text>
            <text x="1100" y="335" fill="#06B6D4" fontSize="10" textAnchor="middle">Bay-05</text>
          </g>

          {/* Flow Path */}
          <path d="M 230 330 L 350 330 L 520 330 L 790 330 L 960 330 L 1100 330"
                stroke="#06B6D4" strokeWidth="3" strokeDasharray="10,5" fill="none" opacity="0.5">
            {isPlaying && <animate attributeName="stroke-dashoffset" from="0" to="-15" dur="1s" repeatCount="indefinite"/>}
          </path>

          {/* Material Dot */}
          {isPlaying && (
            <circle r="8" fill="#a0826d" opacity="0.8">
              <animateMotion dur="20s" repeatCount="indefinite">
                <mpath xlinkHref="#flowPath"/>
              </animateMotion>
            </circle>
          )}
        </svg>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-800/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="text-slate-400">Overall Progress</span>
          <span className="font-semibold">{Math.round((currentStep / (SIMULATION_STEPS.length - 1)) * 100)}%</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300"
            style={{ width: `${(currentStep / (SIMULATION_STEPS.length - 1)) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
