import { Router } from 'express';
import { UpdateController } from '../controllers/updateController';
import { authMiddleware } from '../middleware/authMiddleware';
import { adminMiddleware } from '../middleware/adminMiddleware';

const router = Router();

router.get('/latest', UpdateController.getLatestVersion);
router.post('/releases', authMiddleware, adminMiddleware, UpdateController.addRelease);

export default router;
