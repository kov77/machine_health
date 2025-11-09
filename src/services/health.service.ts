import * as healthRepository from '../repositories/health.repository';
import { HealthStatus } from '../types';

export const getHealthStatus = (): HealthStatus => {
  return healthRepository.getHealthStatus();
};
