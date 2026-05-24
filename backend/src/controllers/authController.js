"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const authService_1 = require("../services/authService");
class AuthController {
    static async register(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: 'Email and password are required' });
            }
            const user = await authService_1.AuthService.register(email, password);
            const { password_hash, ...userWithoutPassword } = user;
            res.status(201).json(userWithoutPassword);
        }
        catch (error) {
            if (error.code === '23505') {
                return res.status(400).json({ message: 'Email already exists' });
            }
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: 'Email and password are required' });
            }
            const result = await authService_1.AuthService.login(email, password);
            if (!result) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
            const { password_hash, ...userWithoutPassword } = result.user;
            res.json({ user: userWithoutPassword, token: result.token });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.AuthController = AuthController;
