import { Router } from 'express';
import { body } from 'express-validator';
import { vehicleController } from '../controllers/vehicleController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/', vehicleController.getVehicles);
router.get('/search', vehicleController.searchVehicles);
router.get('/:id', vehicleController.getVehicleById);

router.post(
  '/',
  authMiddleware,
  adminMiddleware,
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('model').notEmpty().withMessage('Model is required'),
    body('year').isNumeric().withMessage('Year must be numeric'),
    body('type').isIn(['SUV', 'Sedan', 'Hatchback', 'Electric', 'Performance']).withMessage('Invalid vehicle type'),
    body('price').isNumeric().withMessage('Price must be numeric'),
    body('engine').notEmpty().withMessage('Engine is required'),
    body('fuel').isIn(['Petrol', 'Diesel', 'Electric', 'Hybrid']).withMessage('Invalid fuel type'),
    body('transmission').isIn(['Manual', 'Automatic']).withMessage('Invalid transmission'),
  ],
  validateRequest,
  vehicleController.createVehicle
);

router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  vehicleController.updateVehicle
);

router.delete(
  '/:id',
  authMiddleware,
  adminMiddleware,
  vehicleController.deleteVehicle
);

export default router;
