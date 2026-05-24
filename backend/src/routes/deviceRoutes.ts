import { Router } from 'express';
import { DeviceController } from '../controllers/deviceController';
import { authMiddleware } from '../middleware/authMiddleware';
import { hmacMiddleware } from '../middleware/hmacMiddleware';

const router = Router();

router.get('/logs', authMiddleware, DeviceController.getLogs);
router.post('/log', authMiddleware, hmacMiddleware, DeviceController.logOperation);

export default router;
