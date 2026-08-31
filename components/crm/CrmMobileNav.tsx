"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard, UserPlus, Contact as ContactIcon, Building2, Target, FileText, FolderKanban, Wrench, Headphones, CalendarClock, Package, Wallet, BarChart3, Settings } from "lucide-react";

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

export default function CrmMobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden bg-brand-dark text-white sticky top-0 z-40">
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 px-4 py-3 text-sm font-medium w-full">
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        CRM Menu
      </button>
      {open && (
        <ul className="border-t border-white/10 px-4 pb-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
                    active ? "bg-brand-primary text-white" : "text-white/70"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
