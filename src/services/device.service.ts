import * as deviceRepository from '../repositories/device.repository';
import { Device } from '../types';

export const getAllDevices = async (): Promise<Device[]> => {
  return deviceRepository.getAllDevices();
};

export const getDeviceById = async (id: string): Promise<Device | undefined> => {
  return deviceRepository.getDeviceById(id);
};

export const createDevice = async (device: Omit<Device, 'id' | 'createdAt' | 'status'>): Promise<Device> => {
  return deviceRepository.createDevice(device);
};

export const updateDevice = async (
  id: string,
  updates: Partial<Omit<Device, 'id' | 'createdAt' | 'status'>>
): Promise<Device | undefined> => {
  return deviceRepository.updateDevice(id, updates);
};

export const deleteDevice = async (id: string): Promise<boolean> => {
  return deviceRepository.deleteDevice(id);
};
