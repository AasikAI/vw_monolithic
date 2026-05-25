import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { Express } from 'express';

export const setupMiddlewares = (app: Express): void => {
  // Security middlewares
  app.use(helmet());
  app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  }));

  // Logging
  app.use(morgan('combined'));

  // Body parsing
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests, please try again later',
  });
  app.use('/api/', limiter);

  // Static files
  app.use('/uploads', express.static('uploads'));
};

// Re-export express for setupMiddlewares to use
import express from 'express';
