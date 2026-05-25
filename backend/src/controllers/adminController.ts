import { Response, NextFunction } from 'express';
import { adminService } from '../services/adminService.js';
import { vehicleService } from '../services/vehicleService.js';
import { bookingService } from '../services/bookingService.js';
import User from '../models/User.js';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const adminController = {
  async getDashboard(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const stats = await adminService.getDashboardStats();

      res.status(200).json({
        success: true,
        ...stats,
      });
    } catch (error) {
      next(error);
    }
  },

  async getActivityLogs(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 50 } = req.query;

      const result = await adminService.getActivityLogs(
        parseInt(page as string),
        parseInt(limit as string)
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },

  async getAllUsers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 20 } = req.query;
      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

      const [users, total] = await Promise.all([
        User.find().select('-password').skip(skip).limit(parseInt(limit as string)).sort({ createdAt: -1 }),
        User.countDocuments(),
      ]);

      res.status(200).json({
        success: true,
        users,
        pagination: {
          current: parseInt(page as string),
          total: Math.ceil(total / parseInt(limit as string)),
          count: total,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteUser(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      await User.findByIdAndDelete(id);

      await adminService.logAction(req.user?.id || '', 'delete_user', 'User', id);

      res.status(200).json({
        success: true,
        message: 'User deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  },

  async getVehicleStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [total, bySUV, bySedan, byElectric, byStock] = await Promise.all([
        User.countDocuments(),
        vehicleService.getAllVehicles({ type: 'SUV', limit: 1 }),
        vehicleService.getAllVehicles({ type: 'Sedan', limit: 1 }),
        vehicleService.getAllVehicles({ type: 'Electric', limit: 1 }),
        User.countDocuments({ inStock: true }),
      ]);

      res.status(200).json({
        success: true,
        stats: {
          total,
        },
      });
    } catch (error) {
      next(error);
    }
  },
};
