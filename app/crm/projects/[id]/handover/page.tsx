import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle, FileText, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJECTS, getProjectRecord } from "@/lib/data/projects-demo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default async function HandoverPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProjectRecord(id);
  if (!project) notFound();

  const handover = project.handover;

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/projects" className="hover:text-brand-primary">Projects</Link> /{" "}
        <Link href={`/crm/projects/${project.id}`} className="hover:text-brand-primary">{project.id}</Link> / Handover
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-brand-dark">Handover — {project.id}</h1>
        {handover ? <Badge variant="success">Completed</Badge> : <Badge variant="neutral">Not Yet Handed Over</Badge>}
      </div>

      {!handover ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <p className="text-gray-500">
            This project hasn&apos;t reached the handover stage yet. Handover details
            will appear here once installation and testing are complete.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">HANDOVER DETAILS</p>
            <ul className="space-y-1.5 text-xs">
              <li className="flex justify-between"><span className="text-gray-500">Customer</span><span className="text-brand-dark font-medium">{project.customer}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Project</span><span className="text-brand-dark font-medium">{project.name}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Handover Date</span><span className="text-brand-dark font-medium">{handover.date}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Engineer</span><span className="text-brand-dark font-medium">{handover.engineer}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Warranty Start</span><span className="text-brand-dark font-medium">{handover.warrantyStart}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Warranty Period</span><span className="text-brand-dark font-medium">{handover.warrantyPeriod}</span></li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">HANDOVER CHECKLIST</p>
            <ul className="space-y-2.5">
              {handover.checklist.map((c) => (
                <li key={c.key} className="flex items-center gap-2 text-sm">
                  {c.done ? (
                    <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  )}
                  <span className={c.done ? "text-brand-dark" : "text-gray-400"}>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 mb-3">DOCUMENTS PROVIDED</p>
            <ul className="space-y-2 mb-4">
              {handover.documents.map((doc) => (
                <li key={doc} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-brand-dark">
                    <FileText className="w-4 h-4 text-gray-400" /> {doc}
                  </span>
                  <button className="text-brand-primary hover:text-brand-primary-dark" aria-label="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
            <Button className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
              View Handover Certificate
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
