"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FINANCE_INVOICES } from "@/lib/data/finance-demo";

const FILTERS = ["All", "Draft", "Unpaid", "Partially Paid", "Paid", "Overdue", "Cancelled"] as const;

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Paid") return "success" as const;
  if (status === "Overdue") return "destructive" as const;
  if (status === "Partially Paid") return "warning" as const;
  return "neutral" as const;
}

export default function FinanceInvoicesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? FINANCE_INVOICES : FINANCE_INVOICES.filter((i) => i.status === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Invoices</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> New Invoice
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Create customer invoices and track billing.</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === f
                ? "bg-brand-primary text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-brand-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice #</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Invoice Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((inv) => (
            <TableRow key={inv.id}>
              <TableCell className="font-medium text-brand-dark">{inv.id}</TableCell>
              <TableCell>{inv.customer}</TableCell>
              <TableCell>{inv.invoiceDate}</TableCell>
              <TableCell>{inv.dueDate}</TableCell>
              <TableCell>{formatNaira(inv.amount)}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
              </TableCell>
              <TableCell>
                <button className="text-brand-primary text-sm font-semibold hover:underline">View</button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
