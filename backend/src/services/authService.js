"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("../config/database");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const SALT_ROUNDS = 10;
class AuthService {
    static async register(email, password) {
        const passwordHash = await bcrypt_1.default.hash(password, SALT_ROUNDS);
        const res = await (0, database_1.query)('INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING *', [email, passwordHash]);
        return res.rows[0];
    }
    static async login(email, password) {
        const res = await (0, database_1.query)('SELECT * FROM users WHERE email = $1', [email]);
        if (res.rows.length === 0)
            return null;
        const user = res.rows[0];
        const isPasswordValid = await bcrypt_1.default.compare(password, user.password_hash);
        if (!isPasswordValid)
            return null;
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '24h',
        });
        return { user, token };
    }
}
exports.AuthService = AuthService;
