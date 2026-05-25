import { Router } from 'express';
import { uploadImage } from '../controllers/uploadController';
import { authorize, protect } from '../middlewares/auth';
import { upload } from '../middlewares/upload';

const router = Router();
router.post('/', protect, authorize('admin'), upload.single('image'), uploadImage);

export default router;
