import { Request, Response } from 'express';
import { DeviceService } from '../services/deviceService';
import { AuthRequest } from '../middleware/authMiddleware';

export class DeviceController {
  static async getLogs(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const logs = await DeviceService.getLogs(userId);
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async logOperation(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const { imei, serialNumber, operation, status } = req.body;
      
      if (!operation || !status) {
        return res.status(400).json({ message: 'Operation and status are required' });
      }

      const log = await DeviceService.logOperation(userId, { imei, serialNumber, operation, status });
      res.status(201).json(log);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }
}
