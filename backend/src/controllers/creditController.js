"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditController = void 0;
const creditService_1 = require("../services/creditService");
const database_1 = require("../config/database");
class CreditController {
    static async listPackages(req, res) {
        try {
            const result = await (0, database_1.query)('SELECT * FROM credit_packages WHERE is_active = true ORDER BY price ASC');
            res.json(result.rows);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async getBalance(req, res) {
        try {
            const userId = req.user.userId;
            const balance = await creditService_1.CreditService.getBalance(userId);
            res.json({ balance });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async deduct(req, res) {
        try {
            const userId = req.user.userId;
            const { amount, description } = req.body;
            if (!amount || amount <= 0) {
                return res.status(400).json({ message: 'Invalid amount' });
            }
            const newBalance = await creditService_1.CreditService.deductCredits(userId, amount, description || 'Service deduction');
            res.json({ balance: newBalance });
        }
        catch (error) {
            if (error.message === 'Insufficient credits') {
                return res.status(400).json({ message: error.message });
            }
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async topup(req, res) {
        try {
            const userId = req.user.userId;
            const { amount, description } = req.body;
            if (!amount || amount <= 0) {
                return res.status(400).json({ message: 'Invalid amount' });
            }
            const newBalance = await creditService_1.CreditService.addCredits(userId, amount, description || 'Manual top-up');
            res.json({ balance: newBalance });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.CreditController = CreditController;
