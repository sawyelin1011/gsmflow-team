"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyHMAC = exports.calculateHMAC = void 0;
const crypto_1 = __importDefault(require("crypto"));
const calculateHMAC = (secret, body, timestamp) => {
    const message = `${timestamp}.${JSON.stringify(body)}`;
    return crypto_1.default.createHmac('sha256', secret).update(message).digest('hex');
};
exports.calculateHMAC = calculateHMAC;
const verifyHMAC = (secret, body, timestamp, receivedHmac) => {
    const calculated = (0, exports.calculateHMAC)(secret, body, timestamp);
    try {
        return crypto_1.default.timingSafeEqual(Buffer.from(calculated), Buffer.from(receivedHmac));
    }
    catch (e) {
        return false;
    }
};
exports.verifyHMAC = verifyHMAC;
