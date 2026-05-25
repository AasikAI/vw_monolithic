import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { vehicleService } from '../services/vehicleService.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const vehicleController = {
  async getVehicles(req: Request, res: Response, next: NextFunction) {
    try {
      const { type, fuel, minPrice, maxPrice, search, page, limit, sortBy } = req.query;

      const filters = {
        type: type as string,
        fuelType: fuel as string,
        minPrice: minPrice ? parseInt(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice as string) : undefined,
        search: search as string,
        page: page ? parseInt(page as string) : 1,
        limit: limit ? parseInt(limit as string) : 12,
        sortBy: sortBy as string,
      };

      const result = await vehicleService.getAllVehicles(filters);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },

  async getVehicleById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const vehicle = await vehicleService.getVehicleById(id);
      const related = await vehicleService.getRelatedVehicles(id);

      res.status(200).json({
        success: true,
        vehicle,
        related,
      });
    } catch (error) {
      next(error);
    }
  },

  async createVehicle(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const vehicle = await vehicleService.createVehicle(req.body);

      res.status(201).json({
        success: true,
        message: 'Vehicle created successfully',
        vehicle,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateVehicle(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const vehicle = await vehicleService.updateVehicle(id, req.body);

      res.status(200).json({
        success: true,
        message: 'Vehicle updated successfully',
        vehicle,
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteVehicle(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await vehicleService.deleteVehicle(id);

      res.status(200).json({
        success: true,
        message: 'Vehicle deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  },

  async searchVehicles(req: Request, res: Response, next: NextFunction) {
    try {
      const { q } = req.query;
      if (!q) {
        throw new HttpError('Search query required', 400);
      }

      const vehicles = await vehicleService.searchVehicles(q as string);

      res.status(200).json({
        success: true,
        vehicles,
      });
    } catch (error) {
      next(error);
    }
  },
};
