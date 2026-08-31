"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PURCHASE_ORDERS } from "@/lib/data/inventory-demo";

const FILTERS = ["All", "Draft", "Pending Approval", "Approved", "Ordered", "Partially Received", "Completed", "Cancelled"] as const;

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "Cancelled") return "destructive" as const;
  if (status === "Approved" || status === "Ordered") return "default" as const;
  if (status === "Partially Received") return "warning" as const;
  return "neutral" as const;
}

export default function PurchaseOrdersPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? PURCHASE_ORDERS : PURCHASE_ORDERS.filter((po) => po.status === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Purchase Orders</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> New Purchase Order
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Create and manage purchase orders.</p>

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
            <TableHead>PO Number</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Expected Date</TableHead>
            <TableHead>Total Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((po) => (
            <TableRow key={po.poNumber}>
              <TableCell className="font-medium text-brand-dark">{po.poNumber}</TableCell>
              <TableCell>{po.supplier}</TableCell>
              <TableCell>{po.orderDate}</TableCell>
              <TableCell>{po.expectedDate}</TableCell>
              <TableCell>{formatNaira(po.totalAmount)}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(po.status)}>{po.status}</Badge>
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
