import { Request, Response } from 'express';
import { query } from '../config/database';
import { CreditService } from '../services/creditService';

export class AdminController {
  static async listUsers(req: Request, res: Response) {
    try {
      const result = await query('SELECT id, email, role, credit_balance, created_at FROM users ORDER BY created_at DESC');
      res.json(result.rows);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async updateUserBalance(req: Request, res: Response) {
    try {
      const { userId, amount, description } = req.body;
      if (!userId || amount === undefined) {
        return res.status(400).json({ message: 'UserId and amount are required' });
      }

      const newBalance = await CreditService.addCredits(userId, amount, description || 'Admin adjustment');
      res.json({ balance: newBalance });
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async getAllDeviceLogs(req: Request, res: Response) {
    try {
      const result = await query('SELECT dl.*, u.email as user_email FROM device_logs dl JOIN users u ON dl.user_id = u.id ORDER BY dl.created_at DESC');
      res.json(result.rows);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async getDashboardStats(req: Request, res: Response) {
    try {
      const totalUsers = await query('SELECT count(*) FROM users');
      const totalCredits = await query('SELECT sum(credit_balance) FROM users');
      const totalOperations = await query('SELECT count(*) FROM device_logs');
      
      res.json({
        totalUsers: parseInt(totalUsers.rows[0].count),
        totalCredits: parseFloat(totalCredits.rows[0].sum || '0'),
        totalOperations: parseInt(totalOperations.rows[0].count),
      });
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async createCreditPackage(req: Request, res: Response) {
    try {
      const { name, credits, price, currency } = req.body;
      const result = await query(
        'INSERT INTO credit_packages (name, credits, price, currency) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, credits, price, currency || 'USD']
      );
      res.status(201).json(result.rows[0]);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }

  static async updateCreditPackage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, credits, price, currency, is_active } = req.body;
      const result = await query(
        'UPDATE credit_packages SET name = $1, credits = $2, price = $3, currency = $4, is_active = $5 WHERE id = $6 RETURNING *',
        [name, credits, price, currency, is_active, id]
      );
      res.json(result.rows[0]);
    } catch (error: any) {
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }
}
