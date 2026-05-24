"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hmacMiddleware = void 0;
const hmac_1 = require("../utils/hmac");
const HMAC_SECRET = process.env.HMAC_SECRET || 'your-hmac-secret-key';
const hmacMiddleware = (req, res, next) => {
    const hmacHeader = req.headers['x-gsmflow-hmac'];
    const timestampHeader = req.headers['x-gsmflow-timestamp'];
    if (!hmacHeader || !timestampHeader) {
        return res.status(401).json({ message: 'HMAC signature or timestamp missing' });
    }
    // Check if timestamp is within a reasonable range (e.g., 5 minutes) to prevent replay attacks
    const now = Math.floor(Date.now() / 1000);
    const requestTimestamp = parseInt(timestampHeader);
    if (isNaN(requestTimestamp) || Math.abs(now - requestTimestamp) > 300) {
        return res.status(401).json({ message: 'Request timestamp expired or invalid' });
    }
    const isValid = (0, hmac_1.verifyHMAC)(HMAC_SECRET, req.body, timestampHeader, hmacHeader);
    if (!isValid) {
        return res.status(401).json({ message: 'Invalid HMAC signature' });
    }
    next();
};
exports.hmacMiddleware = hmacMiddleware;
