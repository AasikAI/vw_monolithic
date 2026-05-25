import api from './api';

export const wishlistService = {
  async addToWishlist(vehicleId: string) {
    const response = await api.post('/wishlist', { vehicleId });
    return response.data;
  },

  async removeFromWishlist(vehicleId: string) {
    const response = await api.delete(`/wishlist/${vehicleId}`);
    return response.data;
  },

  async getWishlist() {
    const response = await api.get('/wishlist');
    return response.data;
  },

  async checkWishlist(vehicleId: string) {
    const response = await api.get(`/wishlist/${vehicleId}/check`);
    return response.data;
  },
};
