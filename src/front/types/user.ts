import { Wallet } from './wallet';

export interface User {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  displayName: string;
  email: string;
  emailConfirmed: boolean;
  emailConfirmedAt: Date | null;
  isMod: boolean;
  isAdmin: boolean;
  status: string;
  lastLogin: Date | null;
  bot: boolean;
  Wallet: Wallet[];
}
