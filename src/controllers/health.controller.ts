import { Request, Response } from 'express';
import * as healthService from '../services/health.service';

export const getHealth = (req: Request, res: Response) => {
  try {
    const healthStatus = healthService.getHealthStatus();
    res.status(200).json(healthStatus);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
