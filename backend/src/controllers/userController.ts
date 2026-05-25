import { Request, Response, NextFunction } from 'express';
import User from '../models/User';

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: req.user });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updates = { name: req.body.name, email: req.body.email };
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true }).select('-password');
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
