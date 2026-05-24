import { Request, Response } from 'express';
import { GatewayService } from '../services/gatewayService';
import { AuthRequest } from '../middleware/authMiddleware';

export class GatewayController {
  static async requestUnlock(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const { imei, serialNumber, operation } = req.body;

      if (!imei || !operation) {
        return res.status(400).json({ message: 'IMEI and operation are required' });
      }

      const result = await GatewayService.requestUnlockToken(userId, { imei, serialNumber, operation });
      res.json(result);
    } catch (error: any) {
      if (error.message === 'Insufficient credits') {
        return res.status(402).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async verifyToken(req: Request, res: Response) {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ message: 'Token is required' });
      }
      const result = await GatewayService.verifyUnlockToken(token);
      if (!result.valid) {
        return res.status(401).json(result);
      }
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }
}
