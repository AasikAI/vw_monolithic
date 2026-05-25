import { Response, NextFunction } from 'express';
import { wishlistService } from '../services/wishlistService.js';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const wishlistController = {
  async addToWishlist(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const { vehicleId } = req.body;

      if (!vehicleId) {
        throw new HttpError('Vehicle ID required', 400);
      }

      const wishlist = await wishlistService.addToWishlist(req.user.id, vehicleId);

      res.status(201).json({
        success: true,
        message: 'Added to wishlist',
        wishlist,
      });
    } catch (error) {
      next(error);
    }
  },

  async removeFromWishlist(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const { vehicleId } = req.params;

      await wishlistService.removeFromWishlist(req.user.id, vehicleId);

      res.status(200).json({
        success: true,
        message: 'Removed from wishlist',
      });
    } catch (error) {
      next(error);
    }
  },

  async getWishlist(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const wishlist = await wishlistService.getUserWishlist(req.user.id);

      res.status(200).json({
        success: true,
        wishlist,
      });
    } catch (error) {
      next(error);
    }
  },

  async checkWishlist(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const { vehicleId } = req.params;
      const isInWishlist = await wishlistService.isInWishlist(req.user.id, vehicleId);

      res.status(200).json({
        success: true,
        isInWishlist,
      });
    } catch (error) {
      next(error);
    }
  },
};
