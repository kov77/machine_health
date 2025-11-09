export interface HealthStatus {
  status: 'ok' | 'degraded' | 'error';
  timestamp: string;
  uptime: number;
}

export interface Device {
  id: string;
  name: string;
  location: string;
  type: string;
  status: 'online' | 'offline' | 'warning' | 'critical';
  createdAt: string;
}

export interface Metric {
  id: string;
  deviceId: string;
  timestamp: string;
  temperature?: number;
  vibration?: number;
  current?: number;
  status: "OK" | "WARNING" | "ALERT";
  source: "FAKE" | "MQTT" | "DEVICE";
}

