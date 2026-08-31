import { Phone, Users, CheckSquare, Mail as MailIcon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ACTIVITIES } from "@/lib/data/crm-demo";

const TYPE_ICON: Record<string, typeof Phone> = {
  Call: Phone,
  Meeting: Users,
  Task: CheckSquare,
  Email: MailIcon,
};

export default function ActivitiesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Activities</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> New Activity
        </Button>
      </div>
      <p className="text-gray-500 mb-6">View and manage your activities and follow-ups.</p>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {ACTIVITIES.map((a) => {
          const Icon = TYPE_ICON[a.type] ?? CheckSquare;
          return (
            <div key={a.id} className="flex items-center gap-4 px-5 py-4 border-b border-gray-100 last:border-0">
              <div className="w-9 h-9 rounded-full bg-brand-primary-light flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-brand-primary-dark" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-brand-dark">{a.title}</p>
                <p className="text-xs text-gray-400">{a.date} · {a.time} · {a.owner}</p>
              </div>
              <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                {a.type}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
