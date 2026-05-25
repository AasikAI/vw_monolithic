import { Router } from 'express';
import { body } from 'express-validator';
import { wishlistController } from '../controllers/wishlistController.js';
import { authMiddleware } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.post(
  '/',
  authMiddleware,
  [body('vehicleId').notEmpty().withMessage('Vehicle ID is required')],
  validateRequest,
  wishlistController.addToWishlist
);

router.get('/', authMiddleware, wishlistController.getWishlist);

router.get('/:vehicleId/check', authMiddleware, wishlistController.checkWishlist);

router.delete('/:vehicleId', authMiddleware, wishlistController.removeFromWishlist);

export default router;
