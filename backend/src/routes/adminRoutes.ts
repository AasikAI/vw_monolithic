import { Router } from 'express';
import { adminController } from '../controllers/adminController.js';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.js';

const router = Router();

router.get('/dashboard', authMiddleware, adminMiddleware, adminController.getDashboard);

router.get('/activity-logs', authMiddleware, adminMiddleware, adminController.getActivityLogs);

router.get('/users', authMiddleware, adminMiddleware, adminController.getAllUsers);

router.delete('/users/:id', authMiddleware, adminMiddleware, adminController.deleteUser);

router.get('/vehicles/stats', authMiddleware, adminMiddleware, adminController.getVehicleStats);

export default router;
