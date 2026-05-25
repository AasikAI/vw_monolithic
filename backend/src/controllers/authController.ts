import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { authService } from '../services/authService.js';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { name, email, password } = req.body;
      const result = await authService.register(name, email, password);

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { email, password } = req.body;
      const result = await authService.login(email, password);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        ...result,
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

      const user = await authService.getUserById(req.user.id);

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      next(error);
    }
  },
};
