export interface DayEndRecord {
  id: string;
  date: string;
  openingBalance: number;
  cashSales: number;
  totalExpenses: number;
  expenseDetails: ExpenseEntry[];
  expectedCash: number;
  currentCash: number;
  status: "BALANCED" | "EXCESS" | "SHORTAGE";
  difference: number;
  denominationDetails: DenominationEntry[];
  notes: string;
  createdAt: string;
}

export interface ExpenseEntry {
  reason: string;
  amount: number;
}

export interface DenominationEntry {
  denomination: number;
  count: number;
  total: number;
}
