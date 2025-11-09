import { Request, Response } from 'express';
import * as deviceService from '../services/device.service';

export const getAllDevices = (req: Request, res: Response) => {
  try {
    const devices = deviceService.getAllDevices();
    res.status(200).json(devices);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getDeviceById = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const device = deviceService.getDeviceById(id);

    if (!device) {
      res.status(404).json({ error: 'Device not found' });
      return;
    }

    res.status(200).json(device);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createDevice = (req: Request, res: Response) => {
  try {
    const deviceData = req.body;
    const newDevice = deviceService.createDevice(deviceData);
    res.status(201).json(newDevice);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateDevice = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedDevice = deviceService.updateDevice(id, updates);

    if (!updatedDevice) {
      res.status(404).json({ error: 'Device not found' });
      return;
    }

    res.status(200).json(updatedDevice);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteDevice = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = deviceService.deleteDevice(id);

    if (!deleted) {
      res.status(404).json({ error: 'Device not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
