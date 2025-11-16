import { Request, Response } from 'express';
import * as metricService from '../services/metric.service';
import { validateMetricData, validateId } from '../utils/validators';

export const getAllMetrics = async (req: Request, res: Response): Promise<void> => {
  const { deviceId } = req.query;
  const metrics = metricService.getAllMetrics(typeof deviceId === 'string' ? deviceId : undefined);
  res.status(200).json(metrics);
};

export const getMetricById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const validation = validateId(id);
  if (!validation.valid) {
    res.status(400).json({ error: 'validation failed', details: validation.errors });
    return;
  }

  const metric = metricService.getMetricById(id);

  if (!metric) {
    res.status(404).json({ error: 'metric not found' });
    return;
  }

  res.status(200).json(metric);
};

export const createMetric = async (req: Request, res: Response): Promise<void> => {
  const validation = validateMetricData(req.body);
  if (!validation.valid) {
    res.status(400).json({
      error: 'validation failed',
      details: validation.errors
    });
    return;
  }

  const newMetric = metricService.createMetric(req.body);
  res.status(201).json(newMetric);
};

export const deleteMetric = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const validation = validateId(id);
  if (!validation.valid) {
    res.status(400).json({ error: 'validation failed', details: validation.errors });
    return;
  }

  const deleted = metricService.deleteMetric(id);

  if (!deleted) {
    res.status(404).json({ error: 'metric not found' });
    return;
  }

  res.status(204).send();
};
