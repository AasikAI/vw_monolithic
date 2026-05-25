import { Request, Response, NextFunction } from 'express';
import { deleteUser, getAnalytics, listUsers } from '../services/adminService';

export const getAnalyticsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const analytics = await getAnalytics();
    res.json({ success: true, data: analytics });
  } catch (error) {
    next(error);
  }
};

export const listUsersController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await listUsers();
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

export const deleteUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteUser(req.params.id);
    res.json({ success: true, message: 'User removed' });
  } catch (error) {
    next(error);
  }
};
