"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const stripe_1 = __importDefault(require("stripe"));
const database_1 = require("../config/database");
const creditService_1 = require("./creditService");
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY || '', {
    apiVersion: '2024-04-10',
});
class PaymentService {
    static async createCheckoutSession(userId, packageId) {
        const pkgResult = await (0, database_1.query)('SELECT * FROM credit_packages WHERE id = $1', [packageId]);
        if (pkgResult.rows.length === 0) {
            throw new Error('Package not found');
        }
        const pkg = pkgResult.rows[0];
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: pkg.currency.toLowerCase(),
                        product_data: {
                            name: pkg.name,
                            description: `${pkg.credits} credits for GSMFlow`,
                        },
                        unit_amount: Math.round(pkg.price * 100),
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
            metadata: {
                userId,
                packageId,
                credits: pkg.credits.toString(),
                type: pkg.type,
                durationDays: pkg.duration_days?.toString() || '0',
            },
        });
        return session;
    }
    static async handleWebhook(sig, body) {
        let event;
        try {
            event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
        }
        catch (err) {
            throw new Error(`Webhook Error: ${err.message}`);
        }
        if (event.type === 'checkout.session.completed') {
            const session = event.data.object;
            const userId = session.metadata?.userId;
            const credits = parseFloat(session.metadata?.credits || '0');
            const type = session.metadata?.type;
            const durationDays = parseInt(session.metadata?.durationDays || '0');
            if (userId) {
                if (type === 'credits' && credits > 0) {
                    await creditService_1.CreditService.addCredits(userId, credits, `Stripe purchase: ${session.id}`);
                }
                else if (type === 'subscription' && durationDays > 0) {
                    // Find tier name from package or use a default
                    const pkgResult = await (0, database_1.query)('SELECT name FROM credit_packages WHERE id = $1', [session.metadata?.packageId]);
                    const tier = pkgResult.rows[0]?.name || 'Pro';
                    await creditService_1.CreditService.updateSubscription(userId, tier, durationDays);
                    // Also maybe give some credits if it's a bundle
                    if (credits > 0) {
                        await creditService_1.CreditService.addCredits(userId, credits, `Subscription bundle credits: ${session.id}`);
                    }
                }
                await (0, database_1.query)('UPDATE transactions SET stripe_session_id = $1 WHERE description LIKE $2', [session.id, `%${session.id}%`]);
            }
        }
    }
}
exports.PaymentService = PaymentService;
