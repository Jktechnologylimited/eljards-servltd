"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { INVOICES } from "@/lib/data/portal-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Paid") return "success" as const;
  if (status === "Partially Paid") return "warning" as const;
  if (status === "Overdue") return "destructive" as const;
  return "neutral" as const;
}

export default function InvoicesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Invoices & Payments</h1>
      <p className="text-gray-500 mb-8">View your invoices and payment history.</p>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="refunds">Refunds</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVOICES.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.id}</TableCell>
                  <TableCell>{inv.date}</TableCell>
                  <TableCell>{inv.description}</TableCell>
                  <TableCell>{formatNaira(inv.amount)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
                  </TableCell>
                  <TableCell>{inv.dueDate}</TableCell>
                  <TableCell>
                    <button className="text-brand-primary hover:text-brand-primary-dark" aria-label="Download">
                      <Download className="w-4 h-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="invoices">
          <p className="text-sm text-gray-500">Filtered invoice view — same data, filtered by type.</p>
        </TabsContent>
        <TabsContent value="payments">
          <p className="text-sm text-gray-500">Payment history will appear here once transactions are recorded.</p>
        </TabsContent>
        <TabsContent value="refunds">
          <p className="text-sm text-gray-500">No refunds on record.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
