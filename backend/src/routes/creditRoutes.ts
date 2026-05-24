import { Router } from 'express';
import { CreditController } from '../controllers/creditController';
import { authMiddleware } from '../middleware/authMiddleware';
import { hmacMiddleware } from '../middleware/hmacMiddleware';

const router = Router();

router.get('/packages', CreditController.listPackages);
router.get('/balance', authMiddleware, CreditController.getBalance);
router.post('/deduct', authMiddleware, hmacMiddleware, CreditController.deduct);
router.post('/topup', authMiddleware, CreditController.topup); // Top-up might also need HMAC or admin check

export default router;
