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

export const getMetricById = (id: string) => {
  return metrics.find(el => el.id === id)
}

export const createMetric = (metric: Metric) => {
  const newMetric = {
    ...metric,
    id: Date.now().toString(),
  }
  metrics.push(newMetric);

  return newMetric
}

export const deleteMetric = (id: string): boolean => {
  const index = metrics.findIndex(el => el.id === id);

  if (index === -1) {
    return false;
  }

  metrics.splice(index, 1);
  return true;
}
