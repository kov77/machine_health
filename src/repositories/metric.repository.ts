import { Metric } from '../types';

const metrics: Metric[] = [
  {
    id: '1',
    deviceId: '1',
    timestamp: 'temperature',
    temperature: 72.5,
    vibration: 10,
    current: 12,
    status: "OK",
    source: "FAKE"
  },
  {
    id: '2',
    deviceId: '2',
    timestamp: 'temperature',
    temperature: 60,
    vibration: 16,
    current: 20,
    status: "OK",
    source: "FAKE"
  },
  {
    id: '3',
    deviceId: '3',
    timestamp: 'temperature',
    temperature: 30,
    vibration: 3,
    current: 7,
    status: "OK",
    source: "FAKE"
  },
];

export const getAllMetrics = (deviceId?: string): Metric[] => {
  if (deviceId) {
    return metrics.filter((metric) => metric.deviceId === deviceId);
  }
  return metrics;
};

export const getMetricById = (id: string): Metric | undefined => {
  return metrics.find((metric) => metric.id === id);
};

export const createMetric = (metric: Omit<Metric, 'id'>): Metric => {
  const newMetric: Metric = {
    ...metric,
    id: String(metrics.length + 1),
  };
  metrics.push(newMetric);
  return newMetric;
};

export const deleteMetric = (id: string): boolean => {
  const index = metrics.findIndex((metric) => metric.id === id);
  if (index === -1) return false;

  metrics.splice(index, 1);
  return true;
};
