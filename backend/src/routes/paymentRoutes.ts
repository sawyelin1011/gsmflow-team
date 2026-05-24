import express, { Router } from 'express';
import { PaymentController } from '../controllers/paymentController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.post('/create-checkout-session', authMiddleware, express.json(), PaymentController.createCheckoutSession);
// Webhook should NOT have authMiddleware as it's called by Stripe
router.post('/webhook', express.raw({ type: 'application/json' }), PaymentController.webhook);

export default router;
