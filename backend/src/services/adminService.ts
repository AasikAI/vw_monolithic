import AdminLog from '../models/AdminLog.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';

export const adminService = {
  async logAction(adminId: string, action: string, target: string, targetId?: string, details?: any) {
    const log = new AdminLog({ adminId, action, target, targetId, details });
    await log.save();
    return log;
  },

  async getDashboardStats() {
    const [totalUsers, totalVehicles, totalBookings, recentBookings] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Vehicle.countDocuments(),
      Booking.countDocuments(),
      Booking.find().sort({ createdAt: -1 }).limit(10).populate(['userId', 'vehicleId']),
    ]);

    const bookingsByStatus = await Booking.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    return {
      totalUsers,
      totalVehicles,
      totalBookings,
      recentBookings,
      bookingsByStatus: Object.fromEntries(bookingsByStatus.map((item) => [item._id, item.count])),
    };
  },

  async getActivityLogs(page: number = 1, limit: number = 50) {
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      AdminLog.find().populate('adminId', 'name email').skip(skip).limit(limit).sort({ createdAt: -1 }),
      AdminLog.countDocuments(),
    ]);

    return {
      logs,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        count: total,
      },
    };
  },
};
