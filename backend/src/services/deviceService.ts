import { query } from '../config/database';
import { socketService } from './socketService';

export class DeviceService {
  static async logOperation(userId: string, data: { imei?: string; serialNumber?: string; operation: string; status: string }) {
    const { imei, serialNumber, operation, status } = data;
    const res = await query(
      'INSERT INTO device_logs (user_id, imei, serial_number, operation, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, imei, serialNumber, operation, status]
    );

    const logEntry = res.rows[0];

    // Broadcast the operation in real-time
    socketService.broadcastOperation(userId, logEntry);

    return logEntry;
  }

  static async getLogs(userId: string) {
    const res = await query('SELECT * FROM device_logs WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return res.rows;
  }
}
