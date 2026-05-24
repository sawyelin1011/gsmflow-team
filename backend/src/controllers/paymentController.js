"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const paymentService_1 = require("../services/paymentService");
class PaymentController {
    static async createCheckoutSession(req, res) {
        try {
            const { packageId } = req.body;
            const userId = req.user.userId;
            if (!packageId) {
                return res.status(400).json({ message: 'PackageId is required' });
            }
            const session = await paymentService_1.PaymentService.createCheckoutSession(userId, packageId);
            res.json({ id: session.id, url: session.url });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async webhook(req, res) {
        const sig = req.headers['stripe-signature'];
        try {
            await paymentService_1.PaymentService.handleWebhook(sig, req.body);
            res.json({ received: true });
        }
        catch (error) {
            res.status(400).send(`Webhook Error: ${error.message}`);
        }
    }
}
exports.PaymentController = PaymentController;
