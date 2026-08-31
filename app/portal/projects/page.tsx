import { PROJECTS } from "@/lib/data/portal-demo";
import { Badge } from "@/components/ui/badge";

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "In Progress") return "warning" as const;
  return "neutral" as const;
}

export default function PortalProjectsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">My Projects</h1>
      <p className="text-gray-500 mb-8">Track the progress of your solar projects.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-400">{p.id}</p>
              <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
            </div>
            <h2 className="text-sm font-bold text-brand-dark mb-1">{p.name}</h2>
            <p className="text-xs text-gray-500 mb-4">{p.location}</p>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-brand-primary rounded-full"
                style={{ width: `${p.progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-400">{p.progress}% complete</p>
          </div>
        ))}
      </div>
    </div>
  );
}
