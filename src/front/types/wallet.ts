export interface Wallet {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  amount: number;
  active: boolean;
  userId: string;
}
