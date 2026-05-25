import Booking, { IBooking } from '../models/Booking.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const bookingService = {
  async createBooking(userId: string, vehicleId: string, data: any): Promise<IBooking> {
    const booking = new Booking({
      userId,
      vehicleId,
      bookingDate: data.bookingDate,
      preferredTime: data.preferredTime,
      notes: data.notes,
      userDetails: data.userDetails,
    });
    await booking.save();
    return booking.populate(['userId', 'vehicleId']);
  },

  async getBookingById(id: string): Promise<IBooking> {
    const booking = await Booking.findById(id).populate(['userId', 'vehicleId']);
    if (!booking) {
      throw new HttpError('Booking not found', 404);
    }
    return booking;
  },

  async getUserBookings(userId: string) {
    return Booking.find({ userId }).populate('vehicleId').sort({ createdAt: -1 });
  },

  async updateBookingStatus(id: string, status: string): Promise<IBooking> {
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate(['userId', 'vehicleId']);

    if (!booking) {
      throw new HttpError('Booking not found', 404);
    }
    return booking;
  },

  async getAllBookings(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [bookings, total] = await Promise.all([
      Booking.find().populate(['userId', 'vehicleId']).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Booking.countDocuments(),
    ]);

    return {
      bookings,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        count: total,
      },
    };
  },

  async getBookingStats() {
    const total = await Booking.countDocuments();
    const confirmed = await Booking.countDocuments({ status: 'confirmed' });
    const pending = await Booking.countDocuments({ status: 'pending' });
    const completed = await Booking.countDocuments({ status: 'completed' });

    return { total, confirmed, pending, completed };
  },
};
