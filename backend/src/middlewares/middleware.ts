import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import express, { Request, Response, NextFunction } from 'express';

export const securityMiddleware = [
  helmet(),
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
  }),
  express.json({ limit: '10mb' }),
  express.urlencoded({ extended: true }),
];

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  res.status(404).json({ success: false, message: 'Route not found' });
};
