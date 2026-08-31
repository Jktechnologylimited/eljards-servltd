import Link from "next/link";
import {
  SUPPORT_DASHBOARD_STATS,
  TICKETS_BY_STATUS,
  TICKETS_BY_PRIORITY,
  RECENT_SUPPORT_ACTIVITY,
} from "@/lib/data/support-demo";

export default function SupportDashboardPage() {
  const totalByStatus = TICKETS_BY_STATUS.reduce((sum, s) => sum + s.count, 0);
  const maxPriority = Math.max(...TICKETS_BY_PRIORITY.map((p) => p.count));

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Support Dashboard</h1>
      <p className="text-gray-500 mb-6">Overview of support operations.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Open Tickets", value: SUPPORT_DASHBOARD_STATS.openTickets, change: SUPPORT_DASHBOARD_STATS.openChange },
          { label: "In Progress", value: SUPPORT_DASHBOARD_STATS.inProgress, change: SUPPORT_DASHBOARD_STATS.inProgressChange },
          { label: "Unassigned", value: SUPPORT_DASHBOARD_STATS.unassigned, change: SUPPORT_DASHBOARD_STATS.unassignedChange },
          { label: "Resolved (7 days)", value: SUPPORT_DASHBOARD_STATS.resolved7Days, change: SUPPORT_DASHBOARD_STATS.resolvedChange },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xl font-bold text-brand-dark">{s.value}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
            <p className="text-[11px] text-green-600 mt-1">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-6">TICKETS BY STATUS</p>
          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-28 h-28 -rotate-90">
                {(() => {
                  let cumulative = 0;
                  return TICKETS_BY_STATUS.map((s) => {
                    const pct = (s.count / totalByStatus) * 100;
                    const dash = `${pct} ${100 - pct}`;
                    const offset = -cumulative;
                    cumulative += pct;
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
                <span className="text-sm font-bold text-brand-dark">{totalByStatus}</span>
                <span className="text-[9px] text-gray-400">Total</span>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs">
              {TICKETS_BY_STATUS.map((s) => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-gray-600">{s.label}</span>
                  <span className="text-gray-400">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-6">TICKETS BY PRIORITY</p>
          <div className="flex items-end gap-4 h-32">
            {TICKETS_BY_PRIORITY.map((p) => (
              <div key={p.key} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-md ${
                    p.key === "high" ? "bg-red-400" : p.key === "medium" ? "bg-amber-400" : "bg-gray-300"
                  }`}
                  style={{ height: `${(p.count / maxPriority) * 100}%` }}
                />
                <span className="text-[10px] text-gray-400">{p.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-4">RECENT ACTIVITY</p>
          <ul className="space-y-3">
            {RECENT_SUPPORT_ACTIVITY.map((a) => (
              <li key={a.key}>
                <p className="text-xs text-brand-dark">{a.text}</p>
                <p className="text-[11px] text-gray-400">{a.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <Link href="/crm/support/tickets" className="bg-white border border-gray-200 rounded-xl p-5 hover:border-brand-primary transition-colors">
          <p className="text-sm font-bold text-brand-dark">All Tickets →</p>
          <p className="text-xs text-gray-500">View and manage every support ticket.</p>
        </Link>
        <Link href="/crm/support/live-chats" className="bg-white border border-gray-200 rounded-xl p-5 hover:border-brand-primary transition-colors">
          <p className="text-sm font-bold text-brand-dark">Live Chats →</p>
          <p className="text-xs text-gray-500">Jump into an active customer conversation.</p>
        </Link>
        <Link href="/crm/support/settings" className="bg-white border border-gray-200 rounded-xl p-5 hover:border-brand-primary transition-colors">
          <p className="text-sm font-bold text-brand-dark">Channels →</p>
          <p className="text-xs text-gray-500">Manage email, phone, chat and WhatsApp.</p>
        </Link>
      </div>
    </div>
  );
}
