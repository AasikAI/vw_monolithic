import Wishlist from '../models/Wishlist';
import mongoose from 'mongoose';

export const getWishlist = async (userId: string) => {
  let wishlist = await Wishlist.findOne({ user: userId }).populate('vehicles');
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: userId, vehicles: [] });
  }
  return wishlist;
};

export const updateWishlist = async (userId: string, vehicleId: string) => {
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: userId },
    { $addToSet: { vehicles: vehicleId } },
    { upsert: true, new: true }
  ).populate('vehicles');
  return wishlist;
};

export const removeFromWishlist = async (userId: string, vehicleId: string) => {
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: userId },
    { $pull: { vehicles: vehicleId } },
    { new: true }
  ).populate('vehicles');
  return wishlist;
};
