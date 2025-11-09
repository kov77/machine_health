import * as deviceRepository from '../repositories/device.repository';
import { Device } from '../types';

export const getAllDevices = (): Device[] => {
  return deviceRepository.getAllDevices();
};

export const getDeviceById = (id: string): Device | undefined => {
  return deviceRepository.getDeviceById(id);
};

export const createDevice = (device: Omit<Device, 'id'>): Device => {
  return deviceRepository.createDevice(device);
};

export const updateDevice = (id: string, updates: Partial<Device>): Device | undefined => {
  return deviceRepository.updateDevice(id, updates);
};

export const deleteDevice = (id: string): boolean => {
  return deviceRepository.deleteDevice(id);
};
