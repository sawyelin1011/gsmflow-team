"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketService = void 0;
const socket_io_1 = require("socket.io");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
class SocketService {
    io = null;
    init(server) {
        this.io = new socket_io_1.Server(server, {
            cors: {
                origin: '*', // In production, restrict this to your frontend URL
                methods: ['GET', 'POST'],
            },
        });
        this.io.use((socket, next) => {
            const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
            if (!token) {
                return next(new Error('Authentication error: No token provided'));
            }
            try {
                const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
                socket.user = decoded;
                next();
            }
            catch (err) {
                next(new Error('Authentication error: Invalid token'));
            }
        });
        this.io.on('connection', (socket) => {
            const user = socket.user;
            console.log(`User connected: ${user.email} (${socket.id})`);
            // Join a room specific to the user for private notifications
            socket.join(`user:${user.userId}`);
            // If user is admin, join admin room
            if (user.role === 'admin') {
                socket.join('admin-room');
                console.log(`Admin joined admin-room: ${user.email}`);
            }
            socket.on('disconnect', () => {
                console.log(`User disconnected: ${user.email}`);
            });
        });
        return this.io;
    }
    broadcastOperation(userId, data) {
        if (!this.io)
            return;
        // Send to the specific user
        this.io.to(`user:${userId}`).emit('operation_update', data);
        // Send to all admins
        this.io.to('admin-room').emit('admin_operation_update', {
            ...data,
            userId,
        });
    }
    broadcastBalance(userId, balance) {
        if (!this.io)
            return;
        this.io.to(`user:${userId}`).emit('balance_update', { balance });
    }
    getIO() {
        return this.io;
    }
}
exports.socketService = new SocketService();
