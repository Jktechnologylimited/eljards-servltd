"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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

export default function PortalMobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden bg-white border-b border-gray-200 sticky top-[64px] z-40">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-brand-dark w-full"
      >
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        Portal Menu
      </button>
      {open && (
        <ul className="border-t border-gray-100 px-4 pb-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
                    active ? "bg-brand-primary-light text-brand-primary-dark" : "text-gray-600"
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
