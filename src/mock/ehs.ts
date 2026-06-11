import { Permit } from '../store/types';

export const mockPermits: Permit[] = [
  {
    id: 'p-001',
    type: 'Fire Safety Certificate',
    expiryDate: new Date('2025-08-15'),
    status: 'active',
  },
  {
    id: 'p-002',
    type: 'Environmental Clearance',
    expiryDate: new Date('2025-04-10'),
    status: 'active',
  },
];
