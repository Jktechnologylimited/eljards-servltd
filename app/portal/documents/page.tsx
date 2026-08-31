"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DOCUMENTS } from "@/lib/data/portal-demo";

const FILTERS = ["All", "Contracts", "Invoices", "Reports", "Certificates", "Others"];

export default function DocumentsPage() {
  const [filter, setFilter] = useState("All");

  const typeMap: Record<string, string> = {
    Contracts: "Contract",
    Invoices: "Invoice",
    Reports: "Report",
    Certificates: "Certificate",
  };

  const visible =
    filter === "All"
      ? DOCUMENTS
      : filter === "Others"
      ? DOCUMENTS.filter((d) => !Object.values(typeMap).includes(d.type))
      : DOCUMENTS.filter((d) => d.type === typeMap[filter]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">My Documents</h1>
      <p className="text-gray-500 mb-6">View and manage your documents.</p>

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
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-10">No documents in this category.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Related To</TableHead>
              <TableHead>Date Uploaded</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" /> {d.name}
                </TableCell>
                <TableCell>{d.type}</TableCell>
                <TableCell>{d.relatedTo}</TableCell>
                <TableCell>{d.date}</TableCell>
                <TableCell>
                  <button className="text-brand-primary hover:text-brand-primary-dark" aria-label="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
