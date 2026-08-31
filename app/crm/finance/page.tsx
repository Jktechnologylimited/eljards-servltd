import Link from "next/link";
import { FINANCIAL_STATS, REVENUE_VS_EXPENSES, CASH_FLOW_SUMMARY } from "@/lib/data/finance-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function FinanceDashboardPage() {
  const maxBar = Math.max(...REVENUE_VS_EXPENSES.map((r) => r.revenue));
  const netTotal = CASH_FLOW_SUMMARY.cashInflow + CASH_FLOW_SUMMARY.cashOutflow;
  const inflowPercent = (CASH_FLOW_SUMMARY.cashInflow / netTotal) * 100;

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Financial Dashboard</h1>
      <p className="text-gray-500 mb-6">Overview of your financial performance.</p>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Revenue", value: formatNaira(FINANCIAL_STATS.totalRevenue), change: FINANCIAL_STATS.totalRevenueChange },
          { label: "Total Expenses", value: formatNaira(FINANCIAL_STATS.totalExpenses), change: FINANCIAL_STATS.totalExpensesChange },
          { label: "Net Profit", value: formatNaira(FINANCIAL_STATS.netProfit), change: "" },
          { label: "Outstanding Receivables", value: formatNaira(FINANCIAL_STATS.outstandingReceivables), change: FINANCIAL_STATS.outstandingReceivablesChange },
          { label: "Outstanding Payables", value: formatNaira(FINANCIAL_STATS.outstandingPayables), change: FINANCIAL_STATS.outstandingPayablesChange },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-lg font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-gray-400">{s.label}</p>
            {s.change && <p className="text-[10px] text-green-600 mt-1">{s.change}</p>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-6">REVENUE VS EXPENSES</p>
          <div className="flex items-end gap-4 h-40">
            {REVENUE_VS_EXPENSES.map((r) => (
              <div key={r.key} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-1 h-32">
                  <div className="flex-1 bg-brand-primary rounded-t-sm" style={{ height: `${(r.revenue / maxBar) * 100}%` }} />
                  <div className="flex-1 bg-gray-300 rounded-t-sm" style={{ height: `${(r.expenses / maxBar) * 100}%` }} />
                </div>
                <span className="text-[10px] text-gray-400">{r.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-brand-primary inline-block" /> Revenue</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-gray-300 inline-block" /> Expenses</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
          <p className="text-xs font-semibold text-gray-500 self-start mb-6">CASH FLOW SUMMARY</p>
          <div className="relative w-28 h-28 mb-4">
            <svg viewBox="0 0 36 36" className="w-28 h-28 -rotate-90">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="4" />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#0e7a3b"
                strokeWidth="4"
                strokeDasharray={`${inflowPercent}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-bold text-brand-dark">{formatNaira(CASH_FLOW_SUMMARY.netCashFlow)}</span>
              <span className="text-[8px] text-gray-400">Net Cash Flow</span>
            </div>
          </div>
          <ul className="space-y-1.5 text-xs self-stretch">
            <li className="flex justify-between"><span className="text-gray-500">Cash Inflow</span><span className="text-green-600 font-medium">{formatNaira(CASH_FLOW_SUMMARY.cashInflow)}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Cash Outflow</span><span className="text-red-500 font-medium">{formatNaira(CASH_FLOW_SUMMARY.cashOutflow)}</span></li>
          </ul>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Invoices", href: "/crm/finance/invoices" },
          { label: "Payments", href: "/crm/finance/payments" },
          { label: "Bank Accounts", href: "/crm/finance/bank-accounts" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-brand-primary transition-colors text-center">
            <p className="text-sm font-bold text-brand-dark">{l.label} →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
