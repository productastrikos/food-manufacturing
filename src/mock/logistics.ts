import { Truck } from '../store/types';

export const mockTrucks: Truck[] = [
  {
    id: 't-001',
    plateNumber: 'MH-12-AB-1234',
    status: 'in-transit',
    location: { lat: 19.076, lng: 72.8777 },
  },
  {
    id: 't-002',
    plateNumber: 'MH-12-CD-5678',
    status: 'loading',
    location: { lat: 19.0896, lng: 72.8656 },
  },
];
