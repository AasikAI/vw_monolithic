import { NextFunction, Request, Response } from 'express';

export const errorHandler = (err: Error | any, req: Request, res: Response, next: NextFunction): void => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server Error',
    errors: err.errors || undefined,
  });
};
