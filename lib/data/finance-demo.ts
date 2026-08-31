// lib/data/finance-demo.ts
// Demo data for Finance & Operations (Batch 09) — part of the internal
// /crm staff tool. Same demo-data scoping as the rest of the CRM modules.

export const FINANCIAL_STATS = {
  totalRevenue: 88450000,
  totalRevenueChange: "+18.6% vs last month",
  totalExpenses: 32850000,
  totalExpensesChange: "+9.3% vs last month",
  netProfit: 55600000,
  outstandingReceivables: 23780000,
  outstandingReceivablesChange: "-4.2% vs last month",
  outstandingPayables: 14250000,
  outstandingPayablesChange: "+6.1% vs last month",
};

export const REVENUE_VS_EXPENSES = [
  { key: "jan", label: "Jan", revenue: 62, expenses: 28 },
  { key: "feb", label: "Feb", revenue: 68, expenses: 30 },
  { key: "mar", label: "Mar", revenue: 74, expenses: 32 },
  { key: "apr", label: "Apr", revenue: 80, expenses: 31 },
  { key: "may", label: "May", revenue: 88, expenses: 33 },
];

export const CASH_FLOW_SUMMARY = {
  cashInflow: 92600000,
  cashOutflow: 61300000,
  netCashFlow: 31300000,
};

export interface Invoice {
  id: string;
  customer: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  status: "Draft" | "Unpaid" | "Partially Paid" | "Paid" | "Overdue" | "Cancelled";
}

export const FINANCE_INVOICES: Invoice[] = [
  { id: "INV-2026-156", customer: "Sunray Energy", invoiceDate: "May 31, 2026", dueDate: "Jun 14, 2026", amount: 4250000, status: "Unpaid" },
  { id: "INV-2026-155", customer: "Greenfield Ltd", invoiceDate: "May 30, 2026", dueDate: "Jun 13, 2026", amount: 7860000, status: "Partially Paid" },
  { id: "INV-2026-154", customer: "ABC Corporation", invoiceDate: "May 29, 2026", dueDate: "Jun 12, 2026", amount: 2980000, status: "Paid" },
  { id: "INV-2026-153", customer: "Lagos State University", invoiceDate: "May 26, 2026", dueDate: "Jun 09, 2026", amount: 9450000, status: "Paid" },
  { id: "INV-2026-152", customer: "Dove Hotel", invoiceDate: "May 24, 2026", dueDate: "Jun 07, 2026", amount: 1250000, status: "Unpaid" },
];

export interface Payment {
  id: string;
  invoiceId: string;
  customer: string;
  paymentDate: string;
  method: "Bank Transfer" | "Card" | "Cash" | "Paystack";
  amount: number;
  status: "Completed" | "Pending" | "Failed";
}

export const FINANCE_PAYMENTS: Payment[] = [
  { id: "PAY-2026-098", invoiceId: "INV-2026-154", customer: "ABC Corporation", paymentDate: "May 31, 2026", method: "Bank Transfer", amount: 2980000, status: "Completed" },
  { id: "PAY-2026-097", invoiceId: "INV-2026-153", customer: "Lagos State University", paymentDate: "May 30, 2026", method: "Bank Transfer", amount: 9450000, status: "Completed" },
  { id: "PAY-2026-096", invoiceId: "INV-2026-155", customer: "Greenfield Ltd", paymentDate: "May 29, 2026", method: "Card", amount: 3000000, status: "Completed" },
  { id: "PAY-2026-095", invoiceId: "INV-2026-151", customer: "Solaris Homes", paymentDate: "May 28, 2026", method: "Bank Transfer", amount: 1800000, status: "Completed" },
  { id: "PAY-2026-094", invoiceId: "INV-2026-150", customer: "Femi Residence", paymentDate: "May 27, 2026", method: "Paystack", amount: 850000, status: "Completed" },
];

export interface BankAccount {
  key: string;
  bankName: string;
  accountType: string;
  accountNumber: string;
  balance: number;
}

export const BANK_ACCOUNTS: BankAccount[] = [
  { key: "gtb", bankName: "GTBank", accountType: "Main Account", accountNumber: "1234567890", balance: 48450000 },
  { key: "access", bankName: "Access Bank", accountType: "Operations", accountNumber: "0967954321", balance: 9760000 },
  { key: "uba", bankName: "UBA", accountType: "Projects Account", accountNumber: "1023334456", balance: 6230000 },
];
