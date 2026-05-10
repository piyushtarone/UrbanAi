import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();

router.post('/google', AuthController.googleLogin);
router.post('/admin-login', AuthController.adminLogin);
router.get('/profile', authMiddleware, AuthController.getProfile);

export default router;
