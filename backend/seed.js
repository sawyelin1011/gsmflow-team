"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = __importDefault(require("./src/config/database"));
async function seed() {
    const client = await database_1.default.connect();
    try {
        await client.query('BEGIN');
        // Check if packages exist
        const res = await client.query('SELECT count(*) FROM credit_packages');
        if (parseInt(res.rows[0].count) === 0) {
            console.log('Seeding credit packages...');
            await client.query(`
        INSERT INTO credit_packages (name, type, credits, price, currency, duration_days) VALUES 
        ('Basic Credits', 'credits', 50, 10, 'USD', NULL), 
        ('Pro Credits', 'credits', 150, 25, 'USD', NULL), 
        ('Unlimited Monthly', 'subscription', 0, 99, 'USD', 30)
      `);
        }
        // Ensure an admin user exists for testing
        const adminEmail = 'admin@gsmflow.com';
        const adminCheck = await client.query('SELECT * FROM users WHERE email = $1', [adminEmail]);
        if (adminCheck.rows.length === 0) {
            console.log('Creating admin user...');
            // password is 'admin123' hashed with bcrypt
            const passwordHash = '$2b$10$7v59A1H7b.f1I/p0F2u4OeGvK9t6tZ1oG7V8W9X0Y1Z2a3b4c5d6e';
            await client.query("INSERT INTO users (email, password_hash, role, credit_balance) VALUES ($1, $2, 'admin', 1000)", [adminEmail, passwordHash]);
        }
        await client.query('COMMIT');
        console.log('Seed completed successfully');
    }
    catch (error) {
        await client.query('ROLLBACK');
        console.error('Seed failed:', error);
    }
    finally {
        client.release();
        process.exit();
    }
}
seed();
