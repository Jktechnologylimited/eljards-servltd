import type { ReactNode } from "react";
import CrmSidebar from "@/components/crm/CrmSidebar";
import CrmMobileNav from "@/components/crm/CrmMobileNav";

// Internal CRM & Sales tool (Batch 06). Runs in demo mode against fixed
// data — staff accounts/permissions (see lib/auth/permissions.ts from
// Build 01) and a real leads/opportunities database are needed before
// this can go live for the sales team.
export default function CrmLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-xs text-center py-2 px-4">
        Internal CRM demo — sample data only. Staff login and live data
        connect once Build 02 (Auth) and the CRM backend are in place.
      </div>
      <div className="flex">
        <CrmSidebar />
        <div className="flex-1 min-w-0">
          <CrmMobileNav />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
