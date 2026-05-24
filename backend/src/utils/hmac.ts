import crypto from 'crypto';

export const calculateHMAC = (secret: string, body: any, timestamp: string): string => {
  const message = `${timestamp}.${JSON.stringify(body)}`;
  return crypto.createHmac('sha256', secret).update(message).digest('hex');
};

export const verifyHMAC = (secret: string, body: any, timestamp: string, receivedHmac: string): boolean => {
  const calculated = calculateHMAC(secret, body, timestamp);
  try {
    return crypto.timingSafeEqual(Buffer.from(calculated), Buffer.from(receivedHmac));
  } catch (e) {
    return false;
  }
};
