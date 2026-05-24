import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

class SocketService {
  private io: Server | null = null;

  init(server: HttpServer) {
    this.io = new Server(server, {
      cors: {
        origin: '*', // In production, restrict this to your frontend URL
        methods: ['GET', 'POST'],
      },
    });

    this.io.use((socket: Socket, next) => {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        (socket as any).user = decoded;
        next();
      } catch (err) {
        next(new Error('Authentication error: Invalid token'));
      }
    });

    this.io.on('connection', (socket: Socket) => {
      const user = (socket as any).user;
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

  broadcastOperation(userId: string, data: any) {
    if (!this.io) return;

    // Send to the specific user
    this.io.to(`user:${userId}`).emit('operation_update', data);

    // Send to all admins
    this.io.to('admin-room').emit('admin_operation_update', {
      ...data,
      userId,
    });
  }

  broadcastBalance(userId: string, balance: number) {
    if (!this.io) return;
    this.io.to(`user:${userId}`).emit('balance_update', { balance });
  }

  getIO() {
    return this.io;
  }
}

export const socketService = new SocketService();
