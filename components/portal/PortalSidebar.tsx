"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sun,
  FileText,
  ShoppingBag,
  FolderKanban,
  Receipt,
  FileStack,
  LifeBuoy,
  Bell,
  UserCog,
} from "lucide-react";
import { DEMO_CUSTOMER } from "@/lib/data/portal-demo";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", href: "/portal", icon: LayoutDashboard },
  { key: "solar", label: "My Solar", href: "/portal/my-solar", icon: Sun },
  { key: "quotes", label: "Quotes", href: "/portal/quotes", icon: FileText },
  { key: "orders", label: "Orders", href: "/portal/orders", icon: ShoppingBag },
  { key: "projects", label: "Projects", href: "/portal/projects", icon: FolderKanban },
  { key: "invoices", label: "Invoices & Payments", href: "/portal/invoices", icon: Receipt },
  { key: "documents", label: "Documents", href: "/portal/documents", icon: FileStack },
  { key: "support", label: "Support", href: "/portal/support", icon: LifeBuoy },
  { key: "notifications", label: "Notifications", href: "/portal/notifications", icon: Bell },
  { key: "profile", label: "Profile & Settings", href: "/portal/profile", icon: UserCog },
];

export default function PortalSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 hidden md:flex md:flex-col">
      <div className="p-5 border-b border-gray-100 flex items-center gap-3">
        <img src={DEMO_CUSTOMER.avatar} alt={DEMO_CUSTOMER.fullName} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-brand-dark">{DEMO_CUSTOMER.fullName}</p>
          <p className="text-xs text-gray-400">{DEMO_CUSTOMER.company}</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-primary-light text-brand-primary-dark"
                      : "text-gray-600 hover:bg-gray-50"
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

      <div className="p-4 border-t border-gray-100">
        <Link href="/contact" className="block text-center text-xs font-medium text-brand-primary hover:underline">
          Need Help? Get Support
        </Link>
      </div>
    </aside>
  );
}
