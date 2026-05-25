import { Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const userController = {
  async updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const { name, phone, address, city, state, zipCode } = req.body;

      const user = await User.findByIdAndUpdate(
        req.user.id,
        { name, phone, address, city, state, zipCode },
        { new: true }
      ).select('-password');

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  async uploadProfileImage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user || !req.file) {
        throw new HttpError('Invalid request', 400);
      }

      const user = await User.findByIdAndUpdate(
        req.user.id,
        { profileImage: `/uploads/${req.file.filename}` },
        { new: true }
      ).select('-password');

      res.status(200).json({
        success: true,
        message: 'Profile image updated successfully',
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  async getProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const user = await User.findById(req.user.id).select('-password');

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  async changePassword(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { currentPassword, newPassword } = req.body;

      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const user = await User.findById(req.user.id);
      if (!user) {
        throw new HttpError('User not found', 404);
      }

      const isPasswordValid = await user.comparePassword(currentPassword);
      if (!isPasswordValid) {
        throw new HttpError('Current password is incorrect', 401);
      }

      user.password = newPassword;
      await user.save();

      res.status(200).json({
        success: true,
        message: 'Password changed successfully',
      });
    } catch (error) {
      next(error);
    }
  },
};
