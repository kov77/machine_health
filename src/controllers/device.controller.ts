import { Request, Response } from 'express';
import * as deviceService from '../services/device.service';
import { validateDeviceData, validateDeviceUpdate, validateId } from '../utils/validators';

export const getAllDevices = async (req: Request, res: Response): Promise<void> => {
  const devices = await deviceService.getAllDevices();
  res.status(200).json(devices);
};

export const getDeviceById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const validation = validateId(id);
  if (!validation.valid) {
    res.status(400).json({ error: 'validation failed', details: validation.errors });
    return;
  }

  const device = await deviceService.getDeviceById(id);

  if (!device) {
    res.status(404).json({ error: 'device not found' });
    return;
  }

  res.status(200).json(device);
};

export const createDevice = async (req: Request, res: Response): Promise<void> => {
  const validation = validateDeviceData(req.body);
  if (!validation.valid) {
    res.status(400).json({
      error: 'validation failed',
      details: validation.errors
    });
    return;
  }

  const newDevice = await deviceService.createDevice(req.body);
  res.status(201).json(newDevice);
};

export const updateDevice = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const updates = req.body;

  const idValidation = validateId(id);
  if (!idValidation.valid) {
    res.status(400).json({ error: 'validation failed', details: idValidation.errors });
    return;
  }

  if (!updates || Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'no update data provided' });
    return;
  }

  const validation = validateDeviceUpdate(updates);
  if (!validation.valid) {
    res.status(400).json({
      error: 'validation failed',
      details: validation.errors
    });
    return;
  }

  const updatedDevice = await deviceService.updateDevice(id, updates);

  if (!updatedDevice) {
    res.status(404).json({ error: 'device not found' });
    return;
  }

  res.status(200).json(updatedDevice);
};

export const deleteDevice = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const validation = validateId(id);
  if (!validation.valid) {
    res.status(400).json({ error: 'validation failed', details: validation.errors });
    return;
  }

  const deleted = await deviceService.deleteDevice(id);

  if (!deleted) {
    res.status(404).json({ error: 'device not found' });
    return;
  }

  res.status(204).send();
};
