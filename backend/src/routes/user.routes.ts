import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const userController = new UserController();

router.use(authenticateToken);

router.put('/profile', userController.updateProfile);
router.get('/profile/:userId', userController.getProfile);
router.get('/search', userController.searchUsers);

export default router;
