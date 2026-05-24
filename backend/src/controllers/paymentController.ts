import { Request, Response } from 'express';
import { PaymentService } from '../services/paymentService';
import { AuthRequest } from '../middleware/authMiddleware';

export class PaymentController {
  static async createCheckoutSession(req: AuthRequest, res: Response) {
    try {
      const { packageId } = req.body;
      const userId = req.user.userId;

      if (!packageId) {
        return res.status(400).json({ message: 'PackageId is required' });
      }

      const session = await PaymentService.createCheckoutSession(userId, packageId);
      res.json({ id: session.id, url: session.url });
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async webhook(req: Request, res: Response) {
    const sig = req.headers['stripe-signature'] as string;

    try {
      await PaymentService.handleWebhook(sig, req.body);
      res.json({ received: true });
    } catch (error: any) {
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  }
}
