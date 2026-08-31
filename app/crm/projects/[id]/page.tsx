import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJECTS, getProjectRecord } from "@/lib/data/projects-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "In Progress" || status === "Installation") return "warning" as const;
  if (status === "Handover") return "default" as const;
  return "neutral" as const;
}

const TOTAL_WEEKS = 7;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProjectRecord(id);
  if (!project) notFound();

  const balanceDue = project.value - project.amountPaid;

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/projects" className="hover:text-brand-primary">Projects</Link> / {project.id}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-brand-dark">
            {project.id} — {project.name}
          </h1>
          <Badge variant={statusVariant(project.status)}>{project.status}</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">Edit Project</Button>
          <Link href={`/crm/projects/${project.id}/installation`}>
            <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">Installation</Button>
          </Link>
          <Link href={`/crm/projects/${project.id}/handover`}>
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">Handover</Button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">PROJECT OVERVIEW</p>
          <ul className="space-y-1.5 text-xs">
            <li className="flex justify-between"><span className="text-gray-500">Customer</span><span className="text-brand-dark font-medium">{project.customer}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Project Manager</span><span className="text-brand-dark font-medium">{project.manager}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Start Date</span><span className="text-brand-dark font-medium">{project.startDate}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">End Date</span><span className="text-brand-dark font-medium">{project.endDate}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Location</span><span className="text-brand-dark font-medium">{project.location}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">System Size</span><span className="text-brand-dark font-medium">{project.systemSize}</span></li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col items-center justify-center text-center">
          <p className="text-xs font-semibold text-gray-400 mb-3">OVERALL PROGRESS</p>
          <div className="relative w-24 h-24 mb-2">
            <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3" />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#0e7a3b"
                strokeWidth="3"
                strokeDasharray={`${project.progress}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-brand-dark">
              {project.progress}%
            </div>
          </div>
          <p className="text-xs text-gray-400">On Track</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">FINANCIAL SUMMARY</p>
          <ul className="space-y-1.5 text-xs">
            <li className="flex justify-between"><span className="text-gray-500">Project Value</span><span className="text-brand-dark font-medium">{formatNaira(project.value)}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Amount Paid</span><span className="text-green-600 font-medium">{formatNaira(project.amountPaid)}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Balance Due</span><span className="text-red-500 font-medium">{formatNaira(balanceDue)}</span></li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5 overflow-x-auto">
        <p className="text-xs font-semibold text-gray-400 mb-4">TIMELINE</p>
        <div className="min-w-[640px]">
          <div className="grid mb-2" style={{ gridTemplateColumns: `160px repeat(${TOTAL_WEEKS}, 1fr)` }}>
            <span />
            {Array.from({ length: TOTAL_WEEKS }).map((_, i) => (
              <span key={i} className="text-[10px] text-gray-400 text-center">
                Wk {i + 1}
              </span>
            ))}
          </div>
          {project.milestones.map((m) => (
            <div key={m.key} className="grid items-center mb-2" style={{ gridTemplateColumns: `160px repeat(${TOTAL_WEEKS}, 1fr)` }}>
              <span className="text-xs text-brand-dark pr-2">{m.label}</span>
              {Array.from({ length: TOTAL_WEEKS }).map((_, i) => {
                const active = i >= m.weekStart && i < m.weekStart + m.weekSpan;
                return (
                  <div key={i} className="h-4 px-0.5">
                    {active && (
                      <div
                        className={`h-full rounded-sm ${
                          m.status === "done"
                            ? "bg-brand-primary"
                            : m.status === "in_progress"
                            ? "bg-amber-400"
                            : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="flex items-center gap-4 mt-3 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-brand-primary inline-block" /> Completed</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-amber-400 inline-block" /> In Progress</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-gray-200 inline-block" /> Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
}
