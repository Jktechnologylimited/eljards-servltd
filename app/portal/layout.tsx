import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/PortalSidebar";
import PortalMobileNav from "@/components/portal/PortalMobileNav";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-xs text-center py-2 px-4">
        You&apos;re viewing a demo of the Customer Portal with sample data.
        Real accounts and live data arrive with customer login (Build 02).
      </div>
      <div className="flex">
        <PortalSidebar />
        <div className="flex-1 min-w-0">
          <PortalMobileNav />
          <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
