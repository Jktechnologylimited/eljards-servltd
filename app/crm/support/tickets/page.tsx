"use client";

import { useState } from "react";
import Link from "next/link";
import { Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TICKETS } from "@/lib/data/support-demo";

const FILTERS = ["All", "Open", "In Progress", "Resolved", "Closed"] as const;

function statusVariant(status: string) {
  if (status === "Resolved" || status === "Closed") return "success" as const;
  if (status === "In Progress") return "warning" as const;
  return "default" as const;
}

function priorityVariant(priority: string) {
  if (priority === "High") return "destructive" as const;
  if (priority === "Medium") return "warning" as const;
  return "neutral" as const;
}

export default function AllTicketsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? TICKETS : TICKETS.filter((t) => t.status === filter);

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">All Tickets</h1>
      <p className="text-gray-500 mb-6">Manage every support ticket across all customers.</p>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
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
              {f}
            </button>
          ))}
        </div>
        <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
          <Filter className="w-4 h-4 mr-1" /> Filter
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ticket #</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((t) => (
            <TableRow key={t.id}>
              <TableCell className="font-medium text-brand-dark">{t.id}</TableCell>
              <TableCell>{t.subject}</TableCell>
              <TableCell>{t.customer}</TableCell>
              <TableCell>
                <Badge variant={priorityVariant(t.priority)}>{t.priority}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant(t.status)}>{t.status}</Badge>
              </TableCell>
              <TableCell>{t.assignedTo ?? <span className="text-gray-400">Unassigned</span>}</TableCell>
              <TableCell>{t.updated}</TableCell>
              <TableCell>
                <Link href={`/crm/support/tickets/${t.id}`} className="text-brand-primary text-sm font-semibold hover:underline">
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
