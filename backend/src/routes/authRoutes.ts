import { Router } from 'express';
import { body } from 'express-validator';
import { login, profile, register } from '../controllers/authController';
import { protect } from '../middlewares/auth';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();

router.post(
  '/register',
  [
    body('name').isString().trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  register
);

router.post(
  '/login',
  [body('email').isEmail().withMessage('Email is invalid'), body('password').exists().withMessage('Password required')],
  validateRequest,
  login
);

router.get('/me', protect, profile);

export default router;
