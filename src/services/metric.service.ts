import * as metricRepository from '../repositories/metric.repository';
import { Metric } from '../types';

export const getAllMetrics = (deviceId?: string): Metric[] => {
  return metricRepository.getAllMetrics(deviceId);
};

export const getMetricById = (id: string)  => {
  return metricRepository.getMetricById(id)
}

export const createMetric = (metric: Metric)  => {
  return metricRepository.createMetric(metric)
}

export const deleteMetric = (id: string)  => {
  return metricRepository.deleteMetric(id)
}
