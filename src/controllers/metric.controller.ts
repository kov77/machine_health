import { Request, Response } from 'express';
import * as metricService from '../services/metric.service';

export const getAllMetrics = (req: Request, res: Response) => {
  try {
    const { deviceId } = req.query;
    const metrics = metricService.getAllMetrics(deviceId as string | undefined);
    res.status(200).json(metrics);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMetricById = (req: Request, res: Response) => {
  const { id } = req.params;

  if(!id) {
    return res.status(400).json({ error: 'Metric ID is required' });
  }

  const metric = metricService.getMetricById(id);

  if(!metric) {
    return res.status(404).json({ error: 'Metric not found' });
  }

  res.json(metric);
}

export const createMetric = (req: Request, res: Response) => {
  const newMetric = metricService.createMetric(req.body)

  res.status(201).json(newMetric);
}

export const deleteMetric = (req: Request, res: Response) => {
  const { id } = req.params;

  if(!id) {
    return res.status(400).json({ error: 'Metric ID is required' });
  }

  const deleted = metricService.deleteMetric(id);

  if(!deleted) {
    return res.status(404).json({ error: 'Metric not found' });
  }

  res.sendStatus(204)
}

