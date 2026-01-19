export interface Cuenta {
  accountId: number;
  // Modelo alineado a la tabla accounts
  accountNumber?: string;
  accountType: 'SAVINGS' | 'CHECKING';
  initialAmount: number;
  status: boolean;
  customerId: number;
}
