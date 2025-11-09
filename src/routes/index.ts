import { Express } from 'express';
import healthRoutes from './health.routes';
import deviceRoutes from './device.routes';
import metricRoutes from './metric.routes';

export const setupRoutes = (app: Express) => {
  app.use('/health', healthRoutes);
  app.use('/devices', deviceRoutes);
  app.use('/metrics', metricRoutes);
};
