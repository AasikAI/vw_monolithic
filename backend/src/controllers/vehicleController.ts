import { Request, Response, NextFunction } from 'express';
import { createVehicle, deleteVehicle, getVehicleById, listVehicles, updateVehicle } from '../services/vehicleService';

export const getVehicles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, type, category, sortBy, page, limit } = req.query;
    const result = await listVehicles({ keyword: search as string, type: type as string, category: category as string, sortBy: sortBy as string, page: Number(page), limit: Number(limit) });
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const getVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicle = await getVehicleById(req.params.id);
    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

export const createVehicleController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicle = await createVehicle(req.body);
    res.status(201).json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

export const editVehicleController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicle = await updateVehicle(req.params.id, req.body);
    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

export const deleteVehicleController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteVehicle(req.params.id);
    res.json({ success: true, message: 'Vehicle deleted' });
  } catch (error) {
    next(error);
  }
};
