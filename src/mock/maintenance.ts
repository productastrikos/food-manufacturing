import { WorkOrder } from '../store/types';

export const mockWorkOrders: WorkOrder[] = [
  {
    id: 'wo-001',
    equipment: 'Cooling System - Line 2',
    priority: 'high',
    status: 'open',
    description: 'Cooling System Failure',
  },
  {
    id: 'wo-002',
    equipment: 'Motor - Packing Area',
    priority: 'medium',
    status: 'in-progress',
    description: 'Motor Vibration Alert',
  },
];
