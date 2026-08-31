import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECTS, getProjectRecord } from "@/lib/data/projects-demo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

function StatusIcon({ status }: { status: "done" | "in_progress" | "pending" }) {
  if (status === "done") return <CheckCircle2 className="w-4 h-4 text-brand-primary" />;
  if (status === "in_progress") return <Clock className="w-4 h-4 text-amber-500" />;
  return <Circle className="w-4 h-4 text-gray-300" />;
}

export default async function InstallationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProjectRecord(id);
  if (!project) notFound();

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/projects" className="hover:text-brand-primary">Projects</Link> /{" "}
        <Link href={`/crm/projects/${project.id}`} className="hover:text-brand-primary">{project.id}</Link> / Installation
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-brand-dark">Installation — {project.id}</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Installation Update
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">SITE INFORMATION</p>
          <ul className="space-y-1.5 text-xs">
            <li className="flex justify-between"><span className="text-gray-500">Address</span><span className="text-brand-dark font-medium text-right">{project.siteAddress}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Contact</span><span className="text-brand-dark font-medium">{project.siteContact}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Phone</span><span className="text-brand-dark font-medium">{project.siteContactPhone}</span></li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 lg:col-span-2">
          <p className="text-xs font-semibold text-gray-400 mb-4">INSTALLATION PROGRESS</p>
          <ul className="space-y-3">
            {project.installationChecklist.map((c) => (
              <li key={c.key} className="flex items-center justify-between">
                <span className="text-sm text-brand-dark">{c.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 capitalize">{c.status.replace("_", " ")}</span>
                  <StatusIcon status={c.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5 lg:col-span-2">
          <p className="text-xs font-semibold text-gray-400 mb-3">SITE PHOTOS</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src="/areas/solarpanel.webp"
                alt={`Site photo ${i}`}
                className="w-full h-20 object-cover rounded-md"
              />
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-2">TODAY&apos;S NOTES</p>
          <p className="text-sm text-gray-700">{project.installationNotes}</p>
        </div>
      </div>
    </div>
  );
}
