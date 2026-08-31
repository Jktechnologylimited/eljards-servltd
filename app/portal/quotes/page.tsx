import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { QUOTES } from "@/lib/data/portal-demo";

function formatNaira(n: number | null) {
  return n === null ? "—" : `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Approved") return "success" as const;
  if (status === "Pending") return "warning" as const;
  if (status === "Rejected" || status === "Expired") return "destructive" as const;
  return "neutral" as const;
}

export default function QuotesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">My Quotes</h1>
        <Link href="/solar-assessment/talk-to-expert">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-semibold">
            Request New Quote
          </Button>
        </Link>
      </div>
      <p className="text-gray-500 mb-8">Track and manage your quotes.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Quote #</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Project / Description</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Expiry Date</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {QUOTES.map((q) => (
            <TableRow key={q.id}>
              <TableCell className="font-medium">{q.id}</TableCell>
              <TableCell>{q.date}</TableCell>
              <TableCell>{q.project}</TableCell>
              <TableCell>{formatNaira(q.amount)}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(q.status)}>{q.status}</Badge>
              </TableCell>
              <TableCell>{q.expiryDate}</TableCell>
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
