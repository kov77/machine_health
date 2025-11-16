import pool from '../db/index';
import { Device } from '../types';

export const getAllDevices = async (): Promise<Device[]> => {
  const result = await pool.query(
    `SELECT id, name, location, type, status, created_at FROM machines ORDER BY created_at DESC`
  );

  return result.rows.map(({ id, name, location, type, status, created_at }) => ({
    id: String(id),
    name,
    location,
    type,
    status,
    createdAt: created_at instanceof Date ? created_at.toISOString() : String(created_at),
  }));
};

export const getDeviceById = async (id: string): Promise<Device | undefined> => {
  const result = await pool.query(
    `SELECT id, name, location, type, status, created_at FROM machines WHERE id = $1`,
    [id]
  );

  if (!result.rows[0]) return undefined;

  const { id: deviceId, name, location, type, status, created_at } = result.rows[0];
  return {
    id: String(deviceId),
    name,
    location,
    type,
    status,
    createdAt: created_at instanceof Date ? created_at.toISOString() : String(created_at),
  };
};

export const createDevice = async (device: Omit<Device, 'id' | 'createdAt'>): Promise<Device> => {
  const result = await pool.query(
    `INSERT INTO machines (name, location, type, status) 
     VALUES ($1, $2, $3, $4) 
     RETURNING id, name, location, type, status, created_at`,
    [device.name, device.location, device.type, device.status]
  );

  const { id, name, location, type, status, created_at } = result.rows[0];
  return {
    id: String(id),
    name,
    location,
    type,
    status,
    createdAt: created_at instanceof Date ? created_at.toISOString() : String(created_at),
  };
};

export const updateDevice = async (
  id: string,
  updates: Partial<Omit<Device, 'id' | 'createdAt'>>
): Promise<Device | undefined> => {
  const fieldMap: Record<string, string> = {
    name: 'name',
    location: 'location',
    type: 'type',
    status: 'status',
  };

  const allowedUpdates = Object.keys(updates).filter(key => key in fieldMap);

  if (allowedUpdates.length === 0) {
    return getDeviceById(id);
  }

  const setClause = allowedUpdates
    .map((field, index) => `${fieldMap[field]} = $${index + 2}`)
    .join(', ');

  const values = allowedUpdates.map(field => updates[field as keyof typeof updates]);

  const result = await pool.query(
    `UPDATE machines 
     SET ${setClause} 
     WHERE id = $1 
     RETURNING id, name, location, type, status, created_at`,
    [id, ...values]
  );

  if (!result.rows[0]) return undefined;

  const { id: deviceId, name, location, type, status, created_at } = result.rows[0];
  return {
    id: String(deviceId),
    name,
    location,
    type,
    status,
    createdAt: created_at instanceof Date ? created_at.toISOString() : String(created_at),
  };
};

export const deleteDevice = async (id: string): Promise<boolean> => {
  const result = await pool.query(`DELETE FROM machines WHERE id = $1`, [id]);
  return result.rowCount !== null && result.rowCount > 0;
};
