// Interfaz para respuesta de reporte individual (usada en servicios y componentes)
export interface ReporteResponse {
  date: string;
  customerName: string;
  accountNumber: string;
  accountType: string;
  initialAmount: number;
  status: boolean;
  transactionType: string;
  amount: number;
  finalAmount: number;
}
export interface AccountStatement {
  customer: { customerId: string; name: string };
  dateRange: { start: string; end: string };
  accounts: AccountStatementAccount[];
  pdfBase64: string;
}

export interface AccountStatementAccount {
  accountNumber: string;
  accountType: string;
  initialBalance: number;
  transactions: TransactionEntry[];
  totals?: Totals;
}

export interface TransactionEntry {
  date: string;
  transactionType: 'CREDIT' | 'DEBIT' | string;
  amount: number;
  availableBalance: number;
}

export interface Totals {
  totalDebits: number;
  totalCredits: number;
}
