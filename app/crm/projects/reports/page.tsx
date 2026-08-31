import Link from "next/link";
import { PROJECTS_REPORT_STATS, PROJECT_STATUS_DISTRIBUTION, TOP_PROJECTS_BY_VALUE } from "@/lib/data/projects-demo";

function formatNaira(n: number) {
  return `₦${(n / 1000000).toFixed(1)}M`;
}

export default function ProjectsReportsPage() {
  const maxValue = Math.max(...TOP_PROJECTS_BY_VALUE.map((p) => p.value));

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/projects" className="hover:text-brand-primary">Projects</Link> / Reports
      </nav>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Projects Reports</h1>
      <p className="text-gray-500 mb-6">Insights and analytics for your projects.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[
          { label: "Total Projects", value: PROJECTS_REPORT_STATS.totalProjects },
          { label: "In Progress", value: PROJECTS_REPORT_STATS.inProgress },
          { label: "Completed", value: PROJECTS_REPORT_STATS.completed },
          { label: "On Hold", value: PROJECTS_REPORT_STATS.onHold },
          { label: "Total Value", value: formatNaira(PROJECTS_REPORT_STATS.totalValue) },
          { label: "Revenue This Month", value: formatNaira(PROJECTS_REPORT_STATS.revenueThisMonth) },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-lg font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center">
          <p className="text-xs font-semibold text-gray-500 self-start mb-6">PROJECT STATUS DISTRIBUTION</p>
          <div className="relative w-32 h-32 mb-4">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {(() => {
                let cumulative = 0;
                return PROJECT_STATUS_DISTRIBUTION.map((s) => {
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
              <span className="text-lg font-bold text-brand-dark">{PROJECTS_REPORT_STATS.totalProjects}</span>
              <span className="text-[9px] text-gray-400">Total Projects</span>
            </div>
          </div>
          <ul className="space-y-1.5 text-xs self-stretch">
            {PROJECT_STATUS_DISTRIBUTION.map((s) => (
              <li key={s.key} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-gray-600 flex-1">{s.label}</span>
                <span className="text-gray-400">{s.count} ({s.percent}%)</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-6">PROJECTS BY VALUE</p>
          <div className="flex items-end gap-3 h-40">
            {TOP_PROJECTS_BY_VALUE.map((p) => (
              <div key={p.rank} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-brand-primary rounded-t-md"
                  style={{ height: `${(p.value / maxValue) * 100}%` }}
                />
                <span className="text-[9px] text-gray-400">P{p.rank}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-4">TOP PROJECTS BY VALUE</p>
          <ul className="space-y-3">
            {TOP_PROJECTS_BY_VALUE.map((p) => (
              <li key={p.rank} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{p.rank}. {p.name}</span>
                <span className="font-semibold text-brand-dark">{formatNaira(p.value)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
