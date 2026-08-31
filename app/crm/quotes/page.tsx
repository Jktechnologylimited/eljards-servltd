import Link from "next/link";
import { Plus, Filter, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { QUOTES } from "@/lib/data/projects-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Approved") return "success" as const;
  if (status === "Sent" || status === "Viewed") return "default" as const;
  if (status === "Expired") return "destructive" as const;
  return "neutral" as const;
}

export default function QuotesListPage() {
  const stats = {
    all: QUOTES.length,
    draft: QUOTES.filter((q) => q.status === "Draft").length,
    sent: QUOTES.filter((q) => q.status === "Sent").length,
    viewed: QUOTES.filter((q) => q.status === "Viewed").length,
    approved: QUOTES.filter((q) => q.status === "Approved").length,
    expired: QUOTES.filter((q) => q.status === "Expired").length,
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Quotes</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> New Quote
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Create, manage and track all your quotes.</p>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
        {[
          { label: "All Quotes", value: stats.all },
          { label: "Draft", value: stats.draft },
          { label: "Sent", value: stats.sent },
          { label: "Viewed", value: stats.viewed },
          { label: "Approved", value: stats.approved },
          { label: "Expired", value: stats.expired },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end mb-4">
        <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
          <Filter className="w-4 h-4 mr-1" /> Filter
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Quote #</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Project / System</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Valid Until</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {QUOTES.map((q) => (
            <TableRow key={q.id}>
              <TableCell className="font-medium text-brand-dark">{q.id}</TableCell>
              <TableCell>{q.customer}</TableCell>
              <TableCell>{q.project}</TableCell>
              <TableCell>{formatNaira(q.amount)}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(q.status)}>{q.status}</Badge>
              </TableCell>
              <TableCell>{q.created}</TableCell>
              <TableCell>{q.validUntil}</TableCell>
              <TableCell>
                <Link href={`/crm/quotes/${q.id}`} className="text-brand-primary hover:text-brand-primary-dark">
                  <Eye className="w-4 h-4" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
