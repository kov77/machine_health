import { Device } from '../types';

const devices: Device[] = [
  {
    id: '1',
    name: 'Machine A',
    type: 'CNC',
    status: 'online',
    location: 'Factory 1',
    createdAt:  new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Machine B',
    type: '3D Printer',
    status: 'offline',
    location: 'Factory 1',
    createdAt:  new Date().toISOString(),
  }
];

export const getAllDevices = (): Device[] => {
  return devices;
};

export const getDeviceById = (id: string): Device | undefined => {
  return devices.find((device) => device.id === id);
};

export const createDevice = (device: Omit<Device, 'id'>): Device => {
  const newDevice: Device = {
    ...device,
    id: String(devices.length + 1),
  };
  devices.push(newDevice);
  return newDevice;
};

export const updateDevice = (id: string, updates: Partial<Device>): Device | undefined => {
  const index = devices.findIndex((device) => device.id === id);
  if (index === -1) return undefined;

  devices[index] = { ...devices[index], ...updates };
  return devices[index];
};

export const deleteDevice = (id: string): boolean => {
  const index = devices.findIndex((device) => device.id === id);
  if (index === -1) return false;

  devices.splice(index, 1);
  return true;
};
