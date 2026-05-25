import { Router } from 'express';
import { body } from 'express-validator';
import { createVehicleController, deleteVehicleController, editVehicleController, getVehicle, getVehicles } from '../controllers/vehicleController';
import { protect, authorize } from '../middlewares/auth';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();

router.get('/', getVehicles);
router.get('/:id', getVehicle);

router.post(
  '/',
  protect,
  authorize('admin'),
  [
    body('name').isString().notEmpty(),
    body('type').isIn(['SUV', 'Sedan', 'Hatchback', 'Electric', 'Performance']),
    body('category').isString().notEmpty(),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('images').isArray({ min: 1 }),
    body('shortDescription').isString().notEmpty(),
  ],
  validateRequest,
  createVehicleController
);

router.put('/:id', protect, authorize('admin'), editVehicleController);
router.delete('/:id', protect, authorize('admin'), deleteVehicleController);

export default router;
