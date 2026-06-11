export interface KPI {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: number;
  target?: number;
}

export interface Advisory {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: Date;
  priority?: 'high' | 'medium' | 'low';
  source?: string;
  confidence?: number;
  kpiDelta?: Record<string, any>;
  contributors?: Contributor[];
}

export interface Contributor {
  tag: string;
  contribution: number;
}

export interface Truck {
  id: string;
  plateNumber: string;
  status: 'in-transit' | 'loading' | 'idle';
  location: { lat: number; lng: number };
}

export interface Batch {
  id: string;
  productName: string;
  quantity: number;
  status: 'pending' | 'in-progress' | 'complete';
}

export interface WorkOrder {
  id: string;
  equipment: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'closed';
  description: string;
}

export interface Permit {
  id: string;
  type: string;
  expiryDate: Date;
  status: 'active' | 'expired' | 'pending';
}

export type ModalPayload = Record<string, unknown> | null;

export interface Telemetry {
  oee: number;
  fpy: number;
  sec: number;
  goldenWindow: number;
  zones: Zone[];
}

export interface Zone {
  id: string;
  temp: number;
  airflow: number;
}

export interface SimulationStep {
  phase: string;
  step: number;
  name: string;
  weight: number;
  loss: number;
  time: number;
  desc: string;
}
