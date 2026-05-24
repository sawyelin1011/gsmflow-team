export interface User {
  id: string;
  email: string;
  password_hash: string;
  role: 'user' | 'admin';
  credit_balance: number;
  subscription_tier: string;
  subscription_expires_at: Date | null;
  created_at: Date;
  updated_at: Date;
}
