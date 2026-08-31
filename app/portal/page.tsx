import Link from "next/link";
import {
  Sun,
  Zap,
  ShoppingBag,
  LifeBuoy,
  Plus,
  FileText,
  Store,
  Wrench,
  CreditCard,
  FolderKanban,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DEMO_CUSTOMER,
  DASHBOARD_STATS,
  SOLAR_JOURNEY,
  RECENT_ACTIVITY,
} from "@/lib/data/portal-demo";

const quickLinks = [
  { key: "assessment", label: "Start New Assessment", href: "/solar-assessment", icon: Plus },
  { key: "quote", label: "Request a Quote", href: "/solar-assessment/talk-to-expert", icon: FileText },
  { key: "shop", label: "Shop Solar Products", href: "/products", icon: Store },
  { key: "maintenance", label: "Schedule Maintenance", href: "/portal/support", icon: Wrench },
  { key: "payment", label: "Make a Payment", href: "/portal/invoices", icon: CreditCard },
  { key: "projects", label: "Browse Projects", href: "/portal/projects", icon: FolderKanban },
];

export default function PortalDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">
        Welcome back, {DEMO_CUSTOMER.fullName.split(" ")[0]}! 👋
      </h1>
      <p className="text-gray-500 mb-8">Here&apos;s what&apos;s happening with your account today.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { key: "systems", label: "Active Systems", value: DASHBOARD_STATS.activeSystems, icon: Sun, href: "/portal/my-solar" },
          { key: "quotes", label: "Pending Quotes", value: DASHBOARD_STATS.pendingQuotes, icon: FileText, href: "/portal/quotes" },
          { key: "orders", label: "Orders", value: DASHBOARD_STATS.orders, icon: ShoppingBag, href: "/portal/orders" },
          { key: "tickets", label: "Open Tickets", value: DASHBOARD_STATS.openTickets, icon: LifeBuoy, href: "/portal/support" },
        ].map((stat) => (
          <Link
            key={stat.key}
            href={stat.href}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-primary hover:shadow-sm transition-all"
          >
            <stat.icon className="w-5 h-5 text-brand-primary mb-2" />
            <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">RECENT ACTIVITY</h2>
          <ul className="space-y-4">
            {RECENT_ACTIVITY.map((a) => (
              <li key={a.key} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-brand-dark">{a.text}</p>
                  <p className="text-xs text-gray-400">{a.time}</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">YOUR SOLAR JOURNEY</h2>
          <div className="relative w-24 h-24 mx-auto mb-4">
            <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#0e7a3b"
                strokeWidth="3"
                strokeDasharray={`${SOLAR_JOURNEY.percentComplete}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-brand-dark">
              {SOLAR_JOURNEY.percentComplete}%
            </div>
          </div>
          <ul className="text-left space-y-2">
            {SOLAR_JOURNEY.steps.map((s) => (
              <li key={s.key} className="flex items-center gap-2 text-xs">
                <span
                  className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${
                    s.done ? "bg-brand-primary" : "border border-gray-300"
                  }`}
                />
                <span className={s.done ? "text-brand-dark" : "text-gray-400"}>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-gray-500 mb-4">QUICK LINKS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center gap-2 hover:border-brand-primary hover:shadow-sm transition-all"
            >
              <link.icon className="w-5 h-5 text-brand-primary" />
              <span className="text-xs font-medium text-brand-dark">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
