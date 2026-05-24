import crypto from 'crypto';
import { CreditService } from './creditService';
import { DeviceService } from './deviceService';

export class GatewayService {
  private static GATEWAY_SECRET = process.env.GATEWAY_SECRET || 'default-gateway-secret';

  static async requestUnlockToken(userId: string, data: { imei: string; serialNumber: string; operation: string }) {
    const cost = 10; // In a real app, this would be fetched from a DB based on operation

    // 1. Deduct credits
    await CreditService.deductCredits(userId, cost, `Unlock operation: ${data.operation} for IMEI: ${data.imei}`);

    // 2. Log operation
    await DeviceService.logOperation(userId, { ...data, status: 'token_issued' });

    // 3. Generate a verifiable token
    // In production, this might be a signed payload that the phone's bootloader or a native tool can verify.
    const payload = JSON.stringify({
      imei: data.imei,
      serialNumber: data.serialNumber,
      operation: data.operation,
      timestamp: Date.now(),
      userId: userId
    });

    const signature = crypto
      .createHmac('sha256', this.GATEWAY_SECRET)
      .update(payload)
      .digest('hex');

    const token = Buffer.from(JSON.stringify({ payload, signature })).toString('base64');

    return { token, cost };
  }

  static async verifyUnlockToken(token: string) {
    try {
      const { payload, signature } = JSON.parse(Buffer.from(token, 'base64').toString());
      const expectedSignature = crypto
        .createHmac('sha256', this.GATEWAY_SECRET)
        .update(payload)
        .digest('hex');

      if (signature !== expectedSignature) {
        return { valid: false, message: 'Invalid signature' };
      }

      return { valid: true, data: JSON.parse(payload) };
    } catch (error) {
      return { valid: false, message: 'Malformed token' };
    }
  }
}
