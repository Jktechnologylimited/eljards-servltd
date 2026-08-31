import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OPPORTUNITIES } from "@/lib/data/crm-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

const STAGES = ["New", "Qualified", "Proposal", "Negotiation", "Won"] as const;

export default function OpportunitiesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Opportunities</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Opportunity
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Track and manage your sales opportunities.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto">
        {STAGES.map((stage) => {
          const deals = OPPORTUNITIES.filter((o) => o.stage === stage);
          const total = deals.reduce((sum, d) => sum + d.value, 0);
          return (
            <div key={stage} className="min-w-[220px]">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-brand-dark">
                  {stage} <span className="text-gray-400">({deals.length})</span>
                </p>
              </div>
              <p className="text-xs text-gray-400 mb-3">{formatNaira(total)}</p>
              <div className="space-y-3">
                {deals.map((d) => (
                  <div key={d.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow">
                    <p className="text-xs font-semibold text-brand-dark mb-1 line-clamp-2">{d.title}</p>
                    <p className="text-[11px] text-gray-500 mb-2">{d.company}</p>
                    <p className="text-sm font-bold text-brand-primary mb-2">{formatNaira(d.value)}</p>
                    <div className="flex items-center justify-between text-[10px] text-gray-400">
                      <span>{d.owner}</span>
                      <span>{d.closeDate}</span>
                    </div>
                  </div>
                ))}
                {deals.length === 0 && (
                  <p className="text-xs text-gray-300 text-center py-6">No deals</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
