import { Router } from 'express';
import { uploadController } from '../controllers/uploadController.js';
import { authMiddleware } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.post('/image', authMiddleware, upload.single('image'), uploadController.uploadImage);

router.post(
  '/images',
  authMiddleware,
  upload.array('images', 10),
  uploadController.uploadMultiple
);

export default router;
