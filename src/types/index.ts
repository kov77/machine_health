export interface HealthStatus {
  status: 'ok' | 'degraded' | 'error';
  timestamp: string;
  uptime: number;
}

export type DeviceStatus = 'online' | 'offline' | 'warning' | 'critical';

export interface Device {
  id: string;
  name: string;
  location: string;
  type: string;
  status: DeviceStatus;
  createdAt: string;
}

export type MetricStatus = 'OK' | 'WARNING' | 'ALERT';
export type MetricSource = 'FAKE' | 'MQTT' | 'DEVICE';

export interface Metric {
  id: string;
  deviceId: string;
  timestamp: string;
  temperature?: number;
  vibration?: number;
  current?: number;
  status: MetricStatus;
  source: MetricSource;
}
