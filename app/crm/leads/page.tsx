"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Filter, Upload, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { LEADS } from "@/lib/data/crm-demo";

function statusVariant(status: string) {
  if (status === "Qualified") return "success" as const;
  if (status === "New") return "default" as const;
  if (status === "Contacted") return "warning" as const;
  return "neutral" as const;
}

export default function LeadsPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return LEADS;
    const q = query.toLowerCase();
    return LEADS.filter(
      (l) => l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q)
    );
  }, [query]);

  const stats = {
    total: LEADS.length,
    new: LEADS.filter((l) => l.status === "New").length,
    qualified: LEADS.filter((l) => l.status === "Qualified").length,
    converted: 0,
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Leads</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
            <Upload className="w-4 h-4 mr-1" /> Import
          </Button>
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
            <Plus className="w-4 h-4 mr-1" /> Add Lead
          </Button>
        </div>
      </div>
      <p className="text-gray-500 mb-6">Manage and track all your incoming leads.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Leads", value: stats.total },
          { label: "New Leads", value: stats.new },
          { label: "Qualified Leads", value: stats.qualified },
          { label: "Converted", value: stats.converted },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xl font-bold text-brand-dark">{s.value}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
        <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
          <Filter className="w-4 h-4 mr-1" /> Filter
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Lead</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Owner</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((lead) => (
            <TableRow key={lead.id}>
              <TableCell>
                <Link href={`/crm/leads/${lead.id}`} className="font-medium text-brand-dark hover:text-brand-primary">
                  {lead.name}
                </Link>
              </TableCell>
              <TableCell>{lead.company}</TableCell>
              <TableCell>{lead.source}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(lead.status)}>{lead.status}</Badge>
              </TableCell>
              <TableCell>{lead.created}</TableCell>
              <TableCell>{lead.owner}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
