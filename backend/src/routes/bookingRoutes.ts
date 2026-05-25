import { Router } from 'express';
import { body } from 'express-validator';
import { bookingController } from '../controllers/bookingController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.post(
  '/',
  authMiddleware,
  [
    body('vehicleId').notEmpty().withMessage('Vehicle ID is required'),
    body('bookingDate').isISO8601().withMessage('Valid booking date is required'),
    body('preferredTime').notEmpty().withMessage('Preferred time is required'),
    body('userDetails.name').notEmpty().withMessage('Name is required'),
    body('userDetails.email').isEmail().withMessage('Valid email is required'),
    body('userDetails.phone').isMobilePhone('any').withMessage('Valid phone is required'),
  ],
  validateRequest,
  bookingController.createBooking
);

router.get('/my-bookings', authMiddleware, bookingController.getMyBookings);
router.get('/:id', authMiddleware, bookingController.getBookingById);

router.put(
  '/:id/status',
  authMiddleware,
  adminMiddleware,
  body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']).withMessage('Invalid status'),
  validateRequest,
  bookingController.updateBookingStatus
);

router.get(
  '/',
  authMiddleware,
  adminMiddleware,
  bookingController.getAllBookings
);

router.get(
  '/stats/overview',
  authMiddleware,
  adminMiddleware,
  bookingController.getBookingStats
);

export default router;
