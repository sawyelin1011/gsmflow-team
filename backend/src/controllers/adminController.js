"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const database_1 = require("../config/database");
const creditService_1 = require("../services/creditService");
class AdminController {
    static async listUsers(req, res) {
        try {
            const result = await (0, database_1.query)('SELECT id, email, role, credit_balance, created_at FROM users ORDER BY created_at DESC');
            res.json(result.rows);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async updateUserBalance(req, res) {
        try {
            const { userId, amount, description } = req.body;
            if (!userId || amount === undefined) {
                return res.status(400).json({ message: 'UserId and amount are required' });
            }
            const newBalance = await creditService_1.CreditService.addCredits(userId, amount, description || 'Admin adjustment');
            res.json({ balance: newBalance });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async getAllDeviceLogs(req, res) {
        try {
            const result = await (0, database_1.query)('SELECT dl.*, u.email as user_email FROM device_logs dl JOIN users u ON dl.user_id = u.id ORDER BY dl.created_at DESC');
            res.json(result.rows);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async getDashboardStats(req, res) {
        try {
            const totalUsers = await (0, database_1.query)('SELECT count(*) FROM users');
            const totalCredits = await (0, database_1.query)('SELECT sum(credit_balance) FROM users');
            const totalOperations = await (0, database_1.query)('SELECT count(*) FROM device_logs');
            res.json({
                totalUsers: parseInt(totalUsers.rows[0].count),
                totalCredits: parseFloat(totalCredits.rows[0].sum || '0'),
                totalOperations: parseInt(totalOperations.rows[0].count),
            });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async createCreditPackage(req, res) {
        try {
            const { name, credits, price, currency } = req.body;
            const result = await (0, database_1.query)('INSERT INTO credit_packages (name, credits, price, currency) VALUES ($1, $2, $3, $4) RETURNING *', [name, credits, price, currency || 'USD']);
            res.status(201).json(result.rows[0]);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async updateCreditPackage(req, res) {
        try {
            const { id } = req.params;
            const { name, credits, price, currency, is_active } = req.body;
            const result = await (0, database_1.query)('UPDATE credit_packages SET name = $1, credits = $2, price = $3, currency = $4, is_active = $5 WHERE id = $6 RETURNING *', [name, credits, price, currency, is_active, id]);
            res.json(result.rows[0]);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.AdminController = AdminController;
