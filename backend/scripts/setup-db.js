"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const database_1 = __importDefault(require("../src/config/database"));
async function setup() {
    const client = await database_1.default.connect();
    try {
        console.log('Starting database setup...');
        // 1. Run Schema
        const schemaPath = path_1.default.join(__dirname, '../database/schema.sql');
        const schema = fs_1.default.readFileSync(schemaPath, 'utf8');
        console.log('Applying schema...');
        await client.query(schema);
        // 2. Run Seed
        console.log('Seeding initial data...');
        await client.query('BEGIN');
        const res = await client.query('SELECT count(*) FROM credit_packages');
        if (parseInt(res.rows[0].count) === 0) {
            await client.query(`
        INSERT INTO credit_packages (name, type, credits, price, currency, duration_days) VALUES 
        ('Basic Credits', 'credits', 50, 10, 'USD', NULL), 
        ('Pro Credits', 'credits', 150, 25, 'USD', NULL), 
        ('Unlimited Monthly', 'subscription', 0, 99, 'USD', 30)
      `);
        }
        const adminEmail = 'admin@gsmflow.com';
        const adminCheck = await client.query('SELECT * FROM users WHERE email = ', [adminEmail]);
        if (adminCheck.rows.length === 0) {
            const passwordHash = '$2b$10$7v59A1H7b.f1I/p0F2u4OeGvK9t6tZ1oG7V8W9X0Y1Z2a3b4c5d6e'; // admin123
            await client.query("INSERT INTO users (email, password_hash, role, credit_balance) VALUES ($1, $2, 'admin', 1000)", [adminEmail, passwordHash]);
        }
        await client.query('COMMIT');
        console.log('Database setup completed successfully');
    }
    catch (error) {
        await client.query('ROLLBACK');
        console.error('Database setup failed:', error);
    }
    finally {
        client.release();
        process.exit();
    }
}
setup();
