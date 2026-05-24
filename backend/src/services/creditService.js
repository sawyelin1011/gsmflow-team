"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditService = void 0;
const database_1 = require("../config/database");
const socketService_1 = require("./socketService");
class CreditService {
    static async getBalance(userId) {
        const res = await (0, database_1.query)('SELECT credit_balance FROM users WHERE id = $1', [userId]);
        return res.rows[0]?.credit_balance || 0;
    }
    static async addCredits(userId, amount, description) {
        const client = await (0, database_1.getClient)();
        try {
            await client.query('BEGIN');
            const res = await client.query('UPDATE users SET credit_balance = credit_balance + $1 WHERE id = $2 RETURNING credit_balance', [amount, userId]);
            await client.query('INSERT INTO transactions (user_id, amount, type, description) VALUES ($1, $2, $3, $4)', [userId, amount, 'top-up', description]);
            await client.query('COMMIT');
            const newBalance = res.rows[0].credit_balance;
            socketService_1.socketService.broadcastBalance(userId, newBalance);
            return newBalance;
        }
        catch (error) {
            await client.query('ROLLBACK');
            throw error;
        }
        finally {
            client.release();
        }
    }
    static async deductCredits(userId, amount, description) {
        const client = await (0, database_1.getClient)();
        try {
            await client.query('BEGIN');
            const res = await client.query('SELECT credit_balance FROM users WHERE id = $1 FOR UPDATE', [userId]);
            const currentBalance = res.rows[0]?.credit_balance || 0;
            if (currentBalance < amount) {
                throw new Error('Insufficient credits');
            }
            const updateRes = await client.query('UPDATE users SET credit_balance = credit_balance - $1 WHERE id = $2 RETURNING credit_balance', [amount, userId]);
            await client.query('INSERT INTO transactions (user_id, amount, type, description) VALUES ($1, $2, $3, $4)', [userId, amount, 'deduction', description]);
            await client.query('COMMIT');
            const newBalance = updateRes.rows[0].credit_balance;
            socketService_1.socketService.broadcastBalance(userId, newBalance);
            return newBalance;
        }
        catch (error) {
            await client.query('ROLLBACK');
            throw error;
        }
        finally {
            client.release();
        }
    }
    static async updateSubscription(userId, tier, durationDays) {
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + durationDays);
        await (0, database_1.query)('UPDATE users SET subscription_tier = $1, subscription_expires_at = $2 WHERE id = $3', [tier, expiresAt, userId]);
        // Notify client about subscription update if needed
        socketService_1.socketService.getIO()?.to(`user:${userId}`).emit('subscription_update', { tier, expiresAt });
    }
}
exports.CreditService = CreditService;
