"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const creditService_1 = require("./creditService");
const deviceService_1 = require("./deviceService");
class GatewayService {
    static GATEWAY_SECRET = process.env.GATEWAY_SECRET || 'default-gateway-secret';
    static async requestUnlockToken(userId, data) {
        const cost = 10; // In a real app, this would be fetched from a DB based on operation
        // 1. Deduct credits
        await creditService_1.CreditService.deductCredits(userId, cost, `Unlock operation: ${data.operation} for IMEI: ${data.imei}`);
        // 2. Log operation
        await deviceService_1.DeviceService.logOperation(userId, { ...data, status: 'token_issued' });
        // 3. Generate a verifiable token
        // In production, this might be a signed payload that the phone's bootloader or a native tool can verify.
        const payload = JSON.stringify({
            imei: data.imei,
            serialNumber: data.serialNumber,
            operation: data.operation,
            timestamp: Date.now(),
            userId: userId
        });
        const signature = crypto_1.default
            .createHmac('sha256', this.GATEWAY_SECRET)
            .update(payload)
            .digest('hex');
        const token = Buffer.from(JSON.stringify({ payload, signature })).toString('base64');
        return { token, cost };
    }
    static async verifyUnlockToken(token) {
        try {
            const { payload, signature } = JSON.parse(Buffer.from(token, 'base64').toString());
            const expectedSignature = crypto_1.default
                .createHmac('sha256', this.GATEWAY_SECRET)
                .update(payload)
                .digest('hex');
            if (signature !== expectedSignature) {
                return { valid: false, message: 'Invalid signature' };
            }
            return { valid: true, data: JSON.parse(payload) };
        }
        catch (error) {
            return { valid: false, message: 'Malformed token' };
        }
    }
}
exports.GatewayService = GatewayService;
