import { Request, Response } from 'express';
import * as healthService from '../services/health.service';

export const getHealth = (req: Request, res: Response): void => {
  const healthStatus = healthService.getHealthStatus();
  res.status(200).json(healthStatus);
};
