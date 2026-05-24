"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = require("http");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const creditRoutes_1 = __importDefault(require("./routes/creditRoutes"));
const deviceRoutes_1 = __importDefault(require("./routes/deviceRoutes"));
const gatewayRoutes_1 = __importDefault(require("./routes/gatewayRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const paymentRoutes_1 = __importDefault(require("./routes/paymentRoutes"));
const updateRoutes_1 = __importDefault(require("./routes/updateRoutes"));
const socketService_1 = require("./services/socketService");
dotenv_1.default.config();
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
const port = process.env.PORT || 3000;
// Initialize Socket.io
socketService_1.socketService.init(httpServer);
// Security Middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Routes
app.use('/api/auth', express_1.default.json(), authRoutes_1.default);
app.use('/api/credits', express_1.default.json(), creditRoutes_1.default);
app.use('/api/devices', express_1.default.json(), deviceRoutes_1.default);
app.use('/api/gateway', express_1.default.json(), gatewayRoutes_1.default);
app.use('/api/admin', express_1.default.json(), adminRoutes_1.default);
app.use('/api/payments', paymentRoutes_1.default);
app.use('/api/updates', express_1.default.json(), updateRoutes_1.default);
// 404 Handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});
// Global Error Handler
app.use((err, req, res, next) => {
    console.error('[Error]:', err.stack || err);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});
httpServer.listen(port, () => {
    console.log(`Server is running on port ${port} with WebSockets enabled`);
});
exports.default = app;
