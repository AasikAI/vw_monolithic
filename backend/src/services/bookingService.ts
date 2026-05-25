import Booking from '../models/Booking';
import mongoose from 'mongoose';

export const createBooking = async (userId: string, vehicleId: string, appointmentDate: Date, notes?: string) => {
  const booking = await Booking.create({ user: userId, vehicle: vehicleId, appointmentDate, notes });
  return booking;
};

export const getBookingsForUser = async (userId: string) => {
  return await Booking.find({ user: userId }).populate('vehicle');
};

export const getBookings = async () => {
  return await Booking.find().populate('vehicle user');
};

export const updateBookingStatus = async (id: string, status: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid booking id');
  }
  const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
  if (!booking) {
    throw new Error('Booking not found');
  }
  return booking;
};
