import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/auth.js';
import { HttpError } from '../middlewares/errorHandler.js';

export const uploadController = {
  async uploadImage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.file) {
        throw new HttpError('No file uploaded', 400);
      }

      res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
        url: `/uploads/${req.file.filename}`,
        filename: req.file.filename,
      });
    } catch (error) {
      next(error);
    }
  },

  async uploadMultiple(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.files || !Array.isArray(req.files)) {
        throw new HttpError('No files uploaded', 400);
      }

      const urls = (req.files as Express.Multer.File[]).map((file) => ({
        url: `/uploads/${file.filename}`,
        filename: file.filename,
      }));

      res.status(200).json({
        success: true,
        message: 'Files uploaded successfully',
        urls,
      });
    } catch (error) {
      next(error);
    }
  },
};
