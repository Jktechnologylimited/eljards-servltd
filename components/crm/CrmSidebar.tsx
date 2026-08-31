"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserPlus,
  Contact as ContactIcon,
  Building2,
  Target,
  FileText,
  FolderKanban,
  Wrench,
  Headphones,
  CalendarClock,
  Package,
  Wallet,
  BarChart3,
  Settings,
} from "lucide-react";
import { CRM_USER } from "@/lib/data/crm-demo";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", href: "/crm", icon: LayoutDashboard },
  { key: "leads", label: "Leads", href: "/crm/leads", icon: UserPlus },
  { key: "contacts", label: "Contacts", href: "/crm/contacts", icon: ContactIcon },
  { key: "companies", label: "Companies", href: "/crm/companies", icon: Building2 },
  { key: "opportunities", label: "Opportunities", href: "/crm/opportunities", icon: Target },
  { key: "quotes", label: "Quotes", href: "/crm/quotes", icon: FileText },
  { key: "projects", label: "Projects", href: "/crm/projects", icon: FolderKanban },
  { key: "maintenance", label: "Maintenance", href: "/crm/maintenance", icon: Wrench },
  { key: "support", label: "Support Desk", href: "/crm/support", icon: Headphones },
  { key: "inventory", label: "Inventory", href: "/crm/inventory", icon: Package },
  { key: "finance", label: "Finance", href: "/crm/finance", icon: Wallet },
  { key: "activities", label: "Activities", href: "/crm/activities", icon: CalendarClock },
  { key: "reports", label: "Reports", href: "/crm/reports", icon: BarChart3 },
  { key: "settings", label: "Settings", href: "/crm/settings/lead-sources", icon: Settings },
];

export default function CrmSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 flex-shrink-0 bg-brand-dark text-white hidden md:flex md:flex-col min-h-[calc(100vh-33px)]">
      <div className="p-5 border-b border-white/10">
        <p className="text-sm font-bold">ELJARDS CRM</p>
        <p className="text-xs text-white/50">Sales &amp; Customer Management</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? "bg-brand-primary text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
          {CRM_USER.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <p className="text-xs font-medium">{CRM_USER.name}</p>
          <p className="text-[11px] text-white/50">{CRM_USER.role}</p>
        </div>
      </div>
    </aside>
  );
}
