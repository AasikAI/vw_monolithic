import { useState, useEffect } from 'react';
import { bookingService } from '../services/bookingService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export const BookingsPage = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    vehicleId: '',
    bookingDate: '',
    preferredTime: '',
    userDetails: {
      name: '',
      email: '',
      phone: '',
    },
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingService.getMyBookings();
      setBookings(response.bookings);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await bookingService.createBooking(formData);
      toast.success('Booking created successfully!');
      setShowForm(false);
      setFormData({
        vehicleId: '',
        bookingDate: '',
        preferredTime: '',
        userDetails: { name: '', email: '', phone: '' },
      });
      fetchBookings();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Test Drive Bookings</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {showForm ? 'Cancel' : 'New Booking'}
          </button>
        </div>

        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6">Book a Test Drive</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Vehicle ID</label>
                  <input
                    type="text"
                    required
                    value={formData.vehicleId}
                    onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="Vehicle ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={formData.bookingDate}
                    onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Time</label>
                  <input
                    type="time"
                    required
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.userDetails.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      userDetails: { ...formData.userDetails, name: e.target.value }
                    })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.userDetails.email}
                    onChange={(e) => setFormData({
                      ...formData,
                      userDetails: { ...formData.userDetails, email: e.target.value }
                    })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    required
                    value={formData.userDetails.phone}
                    onChange={(e) => setFormData({
                      ...formData,
                      userDetails: { ...formData.userDetails, phone: e.target.value }
                    })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Submit Booking
              </button>
            </form>
          </motion.div>
        )}

        {isLoading ? (
          <LoadingSpinner />
        ) : bookings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No bookings yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{booking.vehicleId?.name}</h3>
                    <p className="text-gray-600 mb-2">
                      Date: {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                    <p className="text-gray-600 mb-2">Time: {booking.preferredTime}</p>
                    <p className="text-gray-600">Status: <span className="font-bold capitalize">{booking.status}</span></p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-white font-bold ${
                    booking.status === 'confirmed' ? 'bg-green-600' :
                    booking.status === 'completed' ? 'bg-blue-600' :
                    booking.status === 'cancelled' ? 'bg-red-600' :
                    'bg-yellow-600'
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
