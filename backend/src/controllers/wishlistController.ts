import { Request, Response, NextFunction } from 'express';
import { getWishlist, removeFromWishlist, updateWishlist } from '../services/wishlistService';

export const getWishlistController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await getWishlist(req.user._id);
    res.json({ success: true, data: wishlist });
  } catch (error) {
    next(error);
  }
};

export const addToWishlistController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await updateWishlist(req.user._id, req.body.vehicleId);
    res.status(201).json({ success: true, data: wishlist });
  } catch (error) {
    next(error);
  }
};

export const removeFromWishlistController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wishlist = await removeFromWishlist(req.user._id, req.params.vehicleId);
    res.json({ success: true, data: wishlist });
  } catch (error) {
    next(error);
  }
};
