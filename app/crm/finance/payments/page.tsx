import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FINANCE_PAYMENTS } from "@/lib/data/finance-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "Failed") return "destructive" as const;
  return "warning" as const;
}

export default function FinancePaymentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Payments</h1>
      <p className="text-gray-500 mb-6">Track customer payments and transactions.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Payment #</TableHead>
            <TableHead>Invoice #</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Payment Date</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {FINANCE_PAYMENTS.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium text-brand-dark">{p.id}</TableCell>
              <TableCell>{p.invoiceId}</TableCell>
              <TableCell>{p.customer}</TableCell>
              <TableCell>{p.paymentDate}</TableCell>
              <TableCell>{p.method}</TableCell>
              <TableCell>{formatNaira(p.amount)}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
