import { Request, Response, NextFunction } from 'express';
import { createBooking, getBookings, getBookingsForUser, updateBookingStatus } from '../services/bookingService';

export const createBookingController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { vehicleId, appointmentDate, notes } = req.body;
    const booking = await createBooking(req.user._id, vehicleId, new Date(appointmentDate), notes);
    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
};

export const getUserBookingsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookings = await getBookingsForUser(req.user._id);
    res.json({ success: true, data: bookings });
  } catch (error) {
    next(error);
  }
};

export const getBookingsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookings = await getBookings();
    res.json({ success: true, data: bookings });
  } catch (error) {
    next(error);
  }
};

export const updateBookingController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking = await updateBookingStatus(req.params.id, req.body.status);
    res.json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
};
