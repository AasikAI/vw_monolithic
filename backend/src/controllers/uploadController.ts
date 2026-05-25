import { Request, Response } from 'express';

export const uploadImage = (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.status(201).json({ success: true, data: { filename: req.file.filename, path: `/uploads/${req.file.filename}` } });
};
