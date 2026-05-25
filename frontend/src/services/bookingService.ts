import api from './api';

export const bookingService = {
  async createBooking(data: any) {
    const response = await api.post('/bookings', data);
    return response.data;
  },

  async getMyBookings() {
    const response = await api.get('/bookings/my-bookings');
    return response.data;
  },

  async getBookingById(id: string) {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  async updateBookingStatus(id: string, status: string) {
    const response = await api.put(`/bookings/${id}/status`, { status });
    return response.data;
  },

  async getAllBookings(page: number = 1, limit: number = 20) {
    const response = await api.get(`/bookings?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getBookingStats() {
    const response = await api.get('/bookings/stats/overview');
    return response.data;
  },
};
