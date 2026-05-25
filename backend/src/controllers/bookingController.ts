import { Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { bookingService } from '../services/bookingService.js';
import { adminService } from '../services/adminService.js';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const bookingController = {
  async createBooking(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const { vehicleId, bookingDate, preferredTime, notes, userDetails } = req.body;

      const booking = await bookingService.createBooking(req.user.id, vehicleId, {
        bookingDate,
        preferredTime,
        notes,
        userDetails,
      });

      await adminService.logAction(req.user.id, 'create_booking', 'Booking', booking._id.toString(), {
        vehicleId,
        bookingDate,
      });

      res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        booking,
      });
    } catch (error) {
      next(error);
    }
  },

  async getMyBookings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw new HttpError('User not authenticated', 401);
      }

      const bookings = await bookingService.getUserBookings(req.user.id);

      res.status(200).json({
        success: true,
        bookings,
      });
    } catch (error) {
      next(error);
    }
  },

  async getBookingById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const booking = await bookingService.getBookingById(id);

      if (req.user?.id !== booking.userId.toString() && req.user?.role !== 'admin') {
        throw new HttpError('Unauthorized access', 403);
      }

      res.status(200).json({
        success: true,
        booking,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateBookingStatus(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const booking = await bookingService.updateBookingStatus(id, status);

      await adminService.logAction(req.user?.id || '', 'update_booking_status', 'Booking', id, { status });

      res.status(200).json({
        success: true,
        message: 'Booking status updated successfully',
        booking,
      });
    } catch (error) {
      next(error);
    }
  },

  async getAllBookings(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 20 } = req.query;

      const result = await bookingService.getAllBookings(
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

  async getBookingStats(req: Response, res: Response, next: NextFunction) {
    try {
      const stats = await bookingService.getBookingStats();

      res.status(200).json({
        success: true,
        stats,
      });
    } catch (error) {
      next(error);
    }
  },
};
