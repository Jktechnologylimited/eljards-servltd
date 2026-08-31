import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SALES_PERFORMANCE, REVENUE_OVER_TIME, REVENUE_BY_SOURCE } from "@/lib/data/crm-demo";

function formatNaira(n: number) {
  return `₦${(n / 1000000).toFixed(1)}M`;
}

export default function ReportsPage() {
  const maxRevenue = Math.max(...REVENUE_OVER_TIME.map((r) => r.value));

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Sales Performance</h1>
        <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
          <Download className="w-4 h-4 mr-1" /> Export Report
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Track your sales performance and analytics.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Revenue", value: `₦${SALES_PERFORMANCE.totalRevenue.toLocaleString("en-NG")}`, change: SALES_PERFORMANCE.totalRevenueChange },
          { label: "Opportunities Won", value: SALES_PERFORMANCE.opportunitiesWon, change: SALES_PERFORMANCE.opportunitiesWonChange },
          { label: "Average Deal Size", value: `₦${SALES_PERFORMANCE.avgDealSize.toLocaleString("en-NG")}`, change: SALES_PERFORMANCE.avgDealSizeChange },
          { label: "Win Rate", value: `${SALES_PERFORMANCE.winRate}%`, change: SALES_PERFORMANCE.winRateChange },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className="text-lg font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-green-600">{s.change} vs last month</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-6">REVENUE OVER TIME</h2>
          <div className="flex items-end gap-3 h-40">
            {REVENUE_OVER_TIME.map((r) => (
              <div key={r.key} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-brand-primary rounded-t-md"
                  style={{ height: `${(r.value / maxRevenue) * 100}%` }}
                />
                <span className="text-[10px] text-gray-400">{r.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-6">REVENUE BY SOURCE</h2>
          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-28 h-28 -rotate-90">
                {(() => {
                  let cumulative = 0;
                  return REVENUE_BY_SOURCE.map((s) => {
                    const dash = `${s.percent} ${100 - s.percent}`;
                    const offset = -cumulative;
                    cumulative += s.percent;
                    return (
                      <path
                        key={s.key}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="4"
                        strokeDasharray={dash}
                        strokeDashoffset={offset}
                      />
                    );
                  });
                })()}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-brand-dark">{formatNaira(SALES_PERFORMANCE.totalRevenue)}</span>
                <span className="text-[9px] text-gray-400">Total</span>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs">
              {REVENUE_BY_SOURCE.map((s) => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-gray-600">{s.label}</span>
                  <span className="text-gray-400">{s.percent}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
