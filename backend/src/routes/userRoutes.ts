import { Router } from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/userController';
import { protect } from '../middlewares/auth';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();
router.use(protect);

router.get('/me', getProfile);
router.put(
  '/me',
  [body('name').optional().isString().trim(), body('email').optional().isEmail().withMessage('Email is invalid')],
  validateRequest,
  updateProfile
);

export default router;
