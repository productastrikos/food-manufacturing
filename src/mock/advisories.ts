import { Advisory } from '../store/types';

export const mockAdvisories: Advisory[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Oven 3 temperature deviation detected',
    timestamp: new Date(),
  },
  {
    id: '2',
    type: 'info',
    message: 'Scheduled maintenance due for Mixer 7',
    timestamp: new Date(),
  },
];
