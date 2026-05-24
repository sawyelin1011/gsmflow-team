"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceService = void 0;
const database_1 = require("../config/database");
const socketService_1 = require("./socketService");
class DeviceService {
    static async logOperation(userId, data) {
        const { imei, serialNumber, operation, status } = data;
        const res = await (0, database_1.query)('INSERT INTO device_logs (user_id, imei, serial_number, operation, status) VALUES ($1, $2, $3, $4, $5) RETURNING *', [userId, imei, serialNumber, operation, status]);
        const logEntry = res.rows[0];
        // Broadcast the operation in real-time
        socketService_1.socketService.broadcastOperation(userId, logEntry);
        return logEntry;
    }
    static async getLogs(userId) {
        const res = await (0, database_1.query)('SELECT * FROM device_logs WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        return res.rows;
    }
}
exports.DeviceService = DeviceService;
