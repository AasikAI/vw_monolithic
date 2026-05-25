import Wishlist from '../models/Wishlist.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const wishlistService = {
  async addToWishlist(userId: string, vehicleId: string) {
    const existing = await Wishlist.findOne({ userId, vehicleId });
    if (existing) {
      throw new HttpError('Vehicle already in wishlist', 400);
    }

    const wishlist = new Wishlist({ userId, vehicleId });
    await wishlist.save();
    return wishlist.populate('vehicleId');
  },

  async removeFromWishlist(userId: string, vehicleId: string): Promise<void> {
    const result = await Wishlist.findOneAndDelete({ userId, vehicleId });
    if (!result) {
      throw new HttpError('Wishlist item not found', 404);
    }
  },

  async getUserWishlist(userId: string) {
    return Wishlist.find({ userId }).populate('vehicleId').sort({ createdAt: -1 });
  },

  async isInWishlist(userId: string, vehicleId: string): Promise<boolean> {
    const exists = await Wishlist.findOne({ userId, vehicleId });
    return !!exists;
  },

  async getWishlistCount(userId: string): Promise<number> {
    return Wishlist.countDocuments({ userId });
  },
};
