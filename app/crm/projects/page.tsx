"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PROJECTS } from "@/lib/data/projects-demo";

const FILTERS = ["All", "Planning", "In Progress", "Installation", "Handover", "Completed"] as const;

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "In Progress" || status === "Installation") return "warning" as const;
  if (status === "Handover") return "default" as const;
  return "neutral" as const;
}

export default function ProjectsListPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Projects</h1>
        <div className="flex gap-2">
          <Link href="/crm/projects/reports" className="text-sm font-medium text-brand-primary hover:underline self-center">
            View Reports
          </Link>
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
            <Plus className="w-4 h-4 mr-1" /> New Project
          </Button>
        </div>
      </div>
      <p className="text-gray-500 mb-6">Track and manage all your projects from planning to completion.</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f
                ? "bg-brand-primary text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-brand-primary"
            }`}
          >
            {f} {f !== "All" && `(${PROJECTS.filter((p) => p.status === f).length})`}
          </button>
        ))}
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Project ID</TableHead>
            <TableHead>Project Name</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>End Date</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium text-brand-dark">{p.id}</TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.customer}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary" style={{ width: `${p.progress}%` }} />
                  </div>
                  <span className="text-xs text-gray-500">{p.progress}%</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
              </TableCell>
              <TableCell>{p.endDate}</TableCell>
              <TableCell>
                <Link href={`/crm/projects/${p.id}`} className="text-brand-primary text-sm font-semibold hover:underline">
                  View
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
