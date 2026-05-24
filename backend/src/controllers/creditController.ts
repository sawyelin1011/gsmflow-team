import { Request, Response } from 'express';
import { CreditService } from '../services/creditService';
import { AuthRequest } from '../middleware/authMiddleware';

import { query } from '../config/database';

export class CreditController {
  static async listPackages(req: Request, res: Response) {
    try {
      const result = await query('SELECT * FROM credit_packages WHERE is_active = true ORDER BY price ASC');
      res.json(result.rows);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async getBalance(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const balance = await CreditService.getBalance(userId);
      res.json({ balance });
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async deduct(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const { amount, description } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: 'Invalid amount' });
      }

      const newBalance = await CreditService.deductCredits(userId, amount, description || 'Service deduction');
      res.json({ balance: newBalance });
    } catch (error: any) {
      if (error.message === 'Insufficient credits') {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async topup(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.userId;
      const { amount, description } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: 'Invalid amount' });
      }

      const newBalance = await CreditService.addCredits(userId, amount, description || 'Manual top-up');
      res.json({ balance: newBalance });
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }
}
