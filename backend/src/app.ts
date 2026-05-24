import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import authRoutes from './routes/authRoutes';
import creditRoutes from './routes/creditRoutes';
import deviceRoutes from './routes/deviceRoutes';
import gatewayRoutes from './routes/gatewayRoutes';
import adminRoutes from './routes/adminRoutes';
import paymentRoutes from './routes/paymentRoutes';
import updateRoutes from './routes/updateRoutes';
import { socketService } from './services/socketService';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 3000;

// Initialize Socket.io
socketService.init(httpServer);

// Security Middlewares
app.use(helmet());
app.use(cors());

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', express.json(), authRoutes);
app.use('/api/credits', express.json(), creditRoutes);
app.use('/api/devices', express.json(), deviceRoutes);
app.use('/api/gateway', express.json(), gatewayRoutes);
app.use('/api/admin', express.json(), adminRoutes);
app.use('/api/payments', paymentRoutes); 
app.use('/api/updates', express.json(), updateRoutes);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[Error]:', err.stack || err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

httpServer.listen(port, () => {
  console.log(`Server is running on port ${port} with WebSockets enabled`);
});

export default app;
