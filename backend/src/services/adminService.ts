import User from '../models/User';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';

export const getAnalytics = async () => {
  const totalUsers = await User.countDocuments();
  const totalVehicles = await Vehicle.countDocuments();
  const totalBookings = await Booking.countDocuments();
  const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
  return { totalUsers, totalVehicles, totalBookings, confirmedBookings };
};

export const listUsers = async () => {
  return await User.find().select('-password');
};

export const deleteUser = async (id: string) => {
  await User.findByIdAndDelete(id);
};
