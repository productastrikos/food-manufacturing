import { create } from 'zustand';
import { ModalPayload, Advisory, Telemetry, SimulationStep } from './types';

interface AppState {
  selectedLine: string | null;
  selectedService: string | null;
  currentPage: string;
  activeModal: {
    id: string;
    payload: ModalPayload;
  } | null;
  digitalTwin: {
    isPlaying: boolean;
    isPaused: boolean;
    currentStep: number;
    speed: number;
    maxSteps: number;
    steps: SimulationStep[];
  };
  advisories: Advisory[];
  telemetry: Telemetry;
  openModal: (id: string, payload?: ModalPayload) => void;
  closeModal: () => void;
  setSelectedLine: (line: string) => void;
  setSelectedService: (service: string) => void;
  setCurrentPage: (page: string) => void;
  updateTelemetry: (data: Partial<Telemetry>) => void;
  addAdvisory: (advisory: Advisory) => void;
  setDigitalTwinState: (state: Partial<AppState['digitalTwin']>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedLine: 'biscuit',
  selectedService: 'electrical',
  currentPage: 'overview',
  activeModal: null,
  digitalTwin: {
    isPlaying: false,
    isPaused: false,
    currentStep: 0,
    speed: 1,
    maxSteps: 30,
    steps: [],
  },
  advisories: [
    {
      id: 'ADV-001',
      type: 'warning',
      message: 'Oven Zone-3 Fan Degradation',
      timestamp: new Date(),
      priority: 'high',
      source: 'Golden-Run Drift Guard',
      confidence: 89,
      kpiDelta: { fpy: -2.3, sec: 0.4 },
      contributors: [
        { tag: 'Oven Z3 Airflow', contribution: 67 },
        { tag: 'Oven Z2 Temp', contribution: 22 },
        { tag: 'Line Speed', contribution: 11 },
      ],
    },
  ],
  telemetry: {
    oee: 78.5,
    fpy: 94.2,
    sec: 2.9,
    goldenWindow: 87.3,
    zones: [
      { id: 'Z1', temp: 165, airflow: 98 },
      { id: 'Z2', temp: 178, airflow: 95 },
      { id: 'Z3', temp: 182, airflow: 78 },
      { id: 'Z4', temp: 155, airflow: 99 },
    ],
  },
  openModal: (id: string, payload: ModalPayload = null) =>
    set({ activeModal: { id, payload } }),
  closeModal: () => set({ activeModal: null }),
  setSelectedLine: (line: string) => set({ selectedLine: line }),
  setSelectedService: (service: string) => set({ selectedService: service }),
  setCurrentPage: (page: string) => set({ currentPage: page }),
  updateTelemetry: (data: Partial<Telemetry>) =>
    set((state) => ({
      telemetry: { ...state.telemetry, ...data },
    })),
  addAdvisory: (advisory: Advisory) =>
    set((state) => ({
      advisories: [advisory, ...state.advisories],
    })),
  setDigitalTwinState: (twinState: Partial<AppState['digitalTwin']>) =>
    set((state) => ({
      digitalTwin: { ...state.digitalTwin, ...twinState },
    })),
}));
