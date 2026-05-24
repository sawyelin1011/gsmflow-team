"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceController = void 0;
const deviceService_1 = require("../services/deviceService");
class DeviceController {
    static async getLogs(req, res) {
        try {
            const userId = req.user.userId;
            const logs = await deviceService_1.DeviceService.getLogs(userId);
            res.json(logs);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async logOperation(req, res) {
        try {
            const userId = req.user.userId;
            const { imei, serialNumber, operation, status } = req.body;
            if (!operation || !status) {
                return res.status(400).json({ message: 'Operation and status are required' });
            }
            const log = await deviceService_1.DeviceService.logOperation(userId, { imei, serialNumber, operation, status });
            res.status(201).json(log);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.DeviceController = DeviceController;
