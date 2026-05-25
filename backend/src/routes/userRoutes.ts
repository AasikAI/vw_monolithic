import { Router } from 'express';
import { body } from 'express-validator';
import { userController } from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.get('/profile', authMiddleware, userController.getProfile);

router.put(
  '/profile',
  authMiddleware,
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('phone').optional().isMobilePhone('any'),
    body('email').optional().isEmail(),
  ],
  validateRequest,
  userController.updateProfile
);

router.post(
  '/upload-profile-image',
  authMiddleware,
  upload.single('profileImage'),
  userController.uploadProfileImage
);

router.post(
  '/change-password',
  authMiddleware,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  ],
  validateRequest,
  userController.changePassword
);

export default router;
