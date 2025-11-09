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
  try {
    const { id } = req.params;
    const metric = metricService.getMetricById(id);

    if (!metric) {
      res.status(404).json({ error: 'Metric not found' });
      return;
    }

    res.status(200).json(metric);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createMetric = (req: Request, res: Response) => {
  try {
    const metricData = req.body;
    const newMetric = metricService.createMetric(metricData);
    res.status(201).json(newMetric);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteMetric = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = metricService.deleteMetric(id);

    if (!deleted) {
      res.status(404).json({ error: 'Metric not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
