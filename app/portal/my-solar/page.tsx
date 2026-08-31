import Link from "next/link";
import { BarChart3, Calendar, Download, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MY_SOLAR_SYSTEMS, SYSTEM_METRICS } from "@/lib/data/portal-demo";

export default function MySolarPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">My Solar</h1>
      <p className="text-gray-500 mb-8">Manage your solar solutions, systems and performance.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">System Status</p>
          <p className="text-sm font-bold text-green-600 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500" /> {SYSTEM_METRICS.status}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">System Capacity</p>
          <p className="text-sm font-bold text-brand-dark">{SYSTEM_METRICS.capacity}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">Energy This Month</p>
          <p className="text-sm font-bold text-brand-dark">{SYSTEM_METRICS.energyThisMonth}</p>
          <p className="text-[11px] text-red-500">{SYSTEM_METRICS.changeFromLastMonth} from last month</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">CO2 Offset</p>
          <p className="text-sm font-bold text-brand-dark">{SYSTEM_METRICS.co2Offset}</p>
        </div>
      </div>

      <h2 className="text-sm font-semibold text-gray-500 mb-4">MY INSTALLED SYSTEMS</h2>
      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        {MY_SOLAR_SYSTEMS.map((sys) => (
          <div key={sys.key} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <img src={sys.image} alt={sys.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold text-brand-dark">{sys.name}</h3>
                <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {sys.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{sys.location}</p>
              <p className="text-xs text-gray-400">
                {sys.capacity} · Installed {sys.installedDate}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-sm font-semibold text-gray-500 mb-4">QUICK ACTIONS</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { key: "performance", label: "View Performance", icon: BarChart3, href: "/portal/my-solar" },
          { key: "maintenance", label: "Schedule Maintenance", icon: Wrench, href: "/portal/support" },
          { key: "reports", label: "Download Reports", icon: Download, href: "/portal/documents" },
          { key: "service", label: "Submit Service Request", icon: Calendar, href: "/portal/support" },
        ].map((a) => (
          <Link
            key={a.key}
            href={a.href}
            className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center gap-2 hover:border-brand-primary transition-colors"
          >
            <a.icon className="w-5 h-5 text-brand-primary" />
            <span className="text-xs font-medium text-brand-dark">{a.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
