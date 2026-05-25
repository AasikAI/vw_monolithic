import { Router } from 'express';
import { body } from 'express-validator';
import { createBookingController, getBookingsController, getUserBookingsController, updateBookingController } from '../controllers/bookingController';
import { protect, authorize } from '../middlewares/auth';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();

router.use(protect);

router.post(
  '/',
  [body('vehicleId').isString().notEmpty(), body('appointmentDate').isISO8601().toDate()],
  validateRequest,
  createBookingController
);
router.get('/me', getUserBookingsController);
router.get('/', authorize('admin'), getBookingsController);
router.put('/:id', authorize('admin'), updateBookingController);

export default router;
