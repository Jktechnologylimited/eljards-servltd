import {
  DASHBOARD_STATS,
  PIPELINE_STAGES,
  LEAD_SOURCE_BREAKDOWN,
  TOP_REPS,
  UPCOMING_TASKS,
  RECENT_ACTIVITIES_FEED,
} from "@/lib/data/crm-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function CrmDashboard() {
  const maxPipelineCount = Math.max(...PIPELINE_STAGES.map((s) => s.count));
  const totalPipeline = PIPELINE_STAGES.reduce((sum, s) => sum + s.count, 0);
  const totalPipelineValue = PIPELINE_STAGES.reduce((sum, s) => sum + s.value, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Dashboard</h1>
      </div>
      <p className="text-gray-500 mb-6">Welcome back, James. Here&apos;s what&apos;s happening with your sales today.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Leads", value: DASHBOARD_STATS.totalLeads, change: DASHBOARD_STATS.totalLeadsChange },
          { label: "Open Opportunities", value: DASHBOARD_STATS.openOpportunities, change: DASHBOARD_STATS.openOpportunitiesChange },
          { label: "Won Opportunities", value: DASHBOARD_STATS.wonOpportunities, change: DASHBOARD_STATS.wonOpportunitiesChange },
          { label: "Revenue (This Month)", value: formatNaira(DASHBOARD_STATS.revenueThisMonth), change: DASHBOARD_STATS.revenueChange },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className="text-xl font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-green-600">{s.change} vs last month</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">SALES PIPELINE OVERVIEW</h2>
          <div className="space-y-3">
            {PIPELINE_STAGES.map((stage) => (
              <div key={stage.key} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-24 flex-shrink-0">{stage.label}</span>
                <div className="flex-1 h-6 bg-gray-100 rounded-md overflow-hidden">
                  <div
                    className="h-full bg-brand-primary rounded-md flex items-center justify-end pr-2"
                    style={{ width: `${(stage.count / maxPipelineCount) * 100}%` }}
                  >
                    <span className="text-[10px] text-white font-semibold">{stage.count}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500 w-24 text-right flex-shrink-0">{formatNaira(stage.value)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-4 pt-4 border-t border-gray-100">
            <span>Total: {totalPipeline}</span>
            <span>{formatNaira(totalPipelineValue)}</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">RECENT ACTIVITIES</h2>
          <ul className="space-y-3">
            {RECENT_ACTIVITIES_FEED.map((a) => (
              <li key={a.key}>
                <p className="text-xs text-brand-dark">{a.text}</p>
                <p className="text-[11px] text-gray-400">{a.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">LEAD SOURCE BREAKDOWN</h2>
          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-28 h-28 -rotate-90">
                {(() => {
                  let cumulative = 0;
                  return LEAD_SOURCE_BREAKDOWN.map((s) => {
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
                <span className="text-sm font-bold text-brand-dark">{DASHBOARD_STATS.totalLeads}</span>
                <span className="text-[9px] text-gray-400">Total Leads</span>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs">
              {LEAD_SOURCE_BREAKDOWN.map((s) => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-gray-600">{s.label}</span>
                  <span className="text-gray-400">{s.percent}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">TOP PERFORMING REPS</h2>
          <ul className="space-y-3">
            {TOP_REPS.map((rep, i) => (
              <li key={rep.key} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-brand-primary">{i + 1}</span>
                  <span className="text-sm text-brand-dark">{rep.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-brand-dark">{formatNaira(rep.revenue)}</p>
                  <p className="text-[11px] text-gray-400">{rep.deals} deals</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">UPCOMING TASKS</h2>
          <ul className="space-y-3">
            {UPCOMING_TASKS.map((t) => (
              <li key={t.key}>
                <p className="text-xs text-brand-dark">{t.text}</p>
                <p className="text-[11px] text-gray-400">{t.time} · {t.owner}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
