import { KPI } from '../store/types';

export const mockKPIs: KPI[] = [
  {
    id: 'oee',
    label: 'OEE',
    value: 87.3,
    unit: '%',
    trend: 2.5,
    target: 90,
  },
  {
    id: 'yet',
    label: 'YET',
    value: 92.1,
    unit: '%',
    trend: 1.2,
    target: 95,
  },
  {
    id: 'wcm',
    label: 'WCM Score',
    value: 78,
    unit: '',
    trend: -0.5,
    target: 85,
  },
  {
    id: 'i50',
    label: 'Industry 5.0 Index',
    value: 64,
    unit: '',
    trend: 4.8,
    target: 75,
  },
];
