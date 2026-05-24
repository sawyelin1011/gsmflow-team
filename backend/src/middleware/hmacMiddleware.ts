import { Request, Response, NextFunction } from 'express';
import { verifyHMAC } from '../utils/hmac';

const HMAC_SECRET = process.env.HMAC_SECRET || 'your-hmac-secret-key';

export const hmacMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const hmacHeader = req.headers['x-gsmflow-hmac'] as string;
  const timestampHeader = req.headers['x-gsmflow-timestamp'] as string;

  if (!hmacHeader || !timestampHeader) {
    return res.status(401).json({ message: 'HMAC signature or timestamp missing' });
  }

  // Check if timestamp is within a reasonable range (e.g., 5 minutes) to prevent replay attacks
  const now = Math.floor(Date.now() / 1000);
  const requestTimestamp = parseInt(timestampHeader);
  if (isNaN(requestTimestamp) || Math.abs(now - requestTimestamp) > 300) {
    return res.status(401).json({ message: 'Request timestamp expired or invalid' });
  }

  const isValid = verifyHMAC(HMAC_SECRET, req.body, timestampHeader, hmacHeader);

  if (!isValid) {
    return res.status(401).json({ message: 'Invalid HMAC signature' });
  }

  next();
};
