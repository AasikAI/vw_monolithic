import { Router } from 'express';
import { deleteUserController, getAnalyticsController, listUsersController } from '../controllers/adminController';
import { protect, authorize } from '../middlewares/auth';

const router = Router();
router.use(protect, authorize('admin'));

router.get('/analytics', getAnalyticsController);
router.get('/users', listUsersController);
router.delete('/users/:id', deleteUserController);

export default router;
