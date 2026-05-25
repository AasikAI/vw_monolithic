import { Router } from 'express';
import { body } from 'express-validator';
import { addToWishlistController, getWishlistController, removeFromWishlistController } from '../controllers/wishlistController';
import { protect } from '../middlewares/auth';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();
router.use(protect);

router.get('/', getWishlistController);
router.post('/', [body('vehicleId').isString().notEmpty()], validateRequest, addToWishlistController);
router.delete('/:vehicleId', removeFromWishlistController);

export default router;
