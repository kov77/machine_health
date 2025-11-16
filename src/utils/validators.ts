import {DeviceStatus, MetricStatus, MetricSource} from '../types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export const DEVICE_STATUSES: readonly DeviceStatus[] = ['online', 'offline', 'warning', 'critical'] as const;

export const METRIC_STATUSES: readonly MetricStatus[] = ['OK', 'WARNING', 'ALERT'] as const;

export const METRIC_SOURCES: readonly MetricSource[] = ['FAKE', 'MQTT', 'DEVICE'] as const;

export const validateDeviceData = (data: unknown): ValidationResult => {
  const errors: string[] = [];

  if (typeof data !== 'object' || data === null) {
    errors.push('data must be an object');
    return { valid: false, errors };
  }

  const deviceData = data as Record<string, unknown>;

  if (deviceData.name === undefined || deviceData.name === null) {
    errors.push('name is required');
  } else if (typeof deviceData.name !== 'string') {
    errors.push('name must be a string');
  } else if (deviceData.name.trim() === '') {
    errors.push('name cannot be empty');
  }

  if (deviceData.location === undefined || deviceData.location === null) {
    errors.push('location is required');
  } else if (typeof deviceData.location !== 'string') {
    errors.push('location must be a string');
  }

  if (deviceData.type === undefined || deviceData.type === null) {
    errors.push('type is required');
  } else if (typeof deviceData.type !== 'string') {
    errors.push('type must be a string');
  }

  if (deviceData.status === undefined || deviceData.status === null) {
    errors.push('status is required');
  } else if (!DEVICE_STATUSES.includes(deviceData.status as DeviceStatus)) {
    errors.push(`status must be one of: ${DEVICE_STATUSES.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
};

export const validateDeviceUpdate = (updates: unknown): ValidationResult => {
  const errors: string[] = [];

  if (typeof updates !== 'object' || updates === null) {
    errors.push('updates must be an object');
    return { valid: false, errors };
  }

  const updateData = updates as Record<string, unknown>;
  const allowedFields = ['name', 'location', 'type', 'status'];

  const invalidFields = Object.keys(updateData).filter(key => !allowedFields.includes(key));

  if (invalidFields.length > 0) {
    errors.push(`invalid fields: ${invalidFields.join(', ')}`);
  }

  if (updateData.name !== undefined) {
    if (typeof updateData.name !== 'string') {
      errors.push('name must be a string');
    } else if (updateData.name.trim() === '') {
      errors.push('name cannot be empty');
    }
  }

  if (updateData.location !== undefined) {
    if (typeof updateData.location !== 'string') {
      errors.push('location must be a string');
    }
  }

  if (updateData.type !== undefined) {
    if (typeof updateData.type !== 'string') {
      errors.push('type must be a string');
    }
  }

  if (updateData.status !== undefined) {
    if (!DEVICE_STATUSES.includes(updateData.status as DeviceStatus)) {
      errors.push(`status must be one of: ${DEVICE_STATUSES.join(', ')}`);
    }
  }

  return { valid: errors.length === 0, errors };
};

export const validateMetricData = (data: unknown): ValidationResult => {
  const errors: string[] = [];

  if (typeof data !== 'object' || data === null) {
    errors.push('data must be an object');
    return { valid: false, errors };
  }

  const metricData = data as Record<string, unknown>;

  if (metricData.deviceId === undefined || metricData.deviceId === null) {
    errors.push('deviceId is required');
  } else if (typeof metricData.deviceId !== 'string') {
    errors.push('deviceId must be a string');
  }

  if (metricData.status === undefined || metricData.status === null) {
    errors.push('status is required');
  } else if (!METRIC_STATUSES.includes(metricData.status as MetricStatus)) {
    errors.push(`status must be one of: ${METRIC_STATUSES.join(', ')}`);
  }

  if (metricData.source === undefined || metricData.source === null) {
    errors.push('source is required');
  } else if (!METRIC_SOURCES.includes(metricData.source as MetricSource)) {
    errors.push(`source must be one of: ${METRIC_SOURCES.join(', ')}`);
  }

  if (metricData.temperature !== undefined && typeof metricData.temperature !== 'number') {
    errors.push('temperature must be a number');
  }

  if (metricData.vibration !== undefined && typeof metricData.vibration !== 'number') {
    errors.push('vibration must be a number');
  }

  if (metricData.current !== undefined && typeof metricData.current !== 'number') {
    errors.push('current must be a number');
  }

  return { valid: errors.length === 0, errors };
};

export const validateId = (id: unknown): ValidationResult => {
  const errors: string[] = [];

  if (id === undefined || id === null) {
    errors.push('id is required');
  } else if (typeof id !== 'string') {
    errors.push('id must be a string');
  } else if (id.trim() === '') {
    errors.push('id cannot be empty');
  }

  return { valid: errors.length === 0, errors };
};
