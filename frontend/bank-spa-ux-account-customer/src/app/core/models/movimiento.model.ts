// Modelo alineado a la tabla movements
export interface Movimiento {
  movementId: number;
  accountId?: number;
  accountNumber?: string;
  date: string; // ISO string
  transactionType: 'CREDIT' | 'DEBIT';
  amount: number;
  finalAmount: number;
}
