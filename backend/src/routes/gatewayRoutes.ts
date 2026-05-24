import { Router } from 'express';
import { GatewayController } from '../controllers/gatewayController';
import { authMiddleware } from '../middleware/authMiddleware';
import { hmacMiddleware } from '../middleware/hmacMiddleware';

const router = Router();

router.post('/unlock', authMiddleware, hmacMiddleware, GatewayController.requestUnlock);
router.post('/verify', authMiddleware, GatewayController.verifyToken);

export default router;
