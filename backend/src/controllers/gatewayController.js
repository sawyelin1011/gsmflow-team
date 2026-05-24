"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayController = void 0;
const gatewayService_1 = require("../services/gatewayService");
class GatewayController {
    static async requestUnlock(req, res) {
        try {
            const userId = req.user.userId;
            const { imei, serialNumber, operation } = req.body;
            if (!imei || !operation) {
                return res.status(400).json({ message: 'IMEI and operation are required' });
            }
            const result = await gatewayService_1.GatewayService.requestUnlockToken(userId, { imei, serialNumber, operation });
            res.json(result);
        }
        catch (error) {
            if (error.message === 'Insufficient credits') {
                return res.status(402).json({ message: error.message });
            }
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async verifyToken(req, res) {
        try {
            const { token } = req.body;
            if (!token) {
                return res.status(400).json({ message: 'Token is required' });
            }
            const result = await gatewayService_1.GatewayService.verifyUnlockToken(token);
            if (!result.valid) {
                return res.status(401).json(result);
            }
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.GatewayController = GatewayController;
