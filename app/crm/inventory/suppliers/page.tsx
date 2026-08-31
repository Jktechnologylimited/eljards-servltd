import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SUPPLIERS } from "@/lib/data/inventory-demo";

export default function SuppliersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Suppliers</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Supplier
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your suppliers and vendor relationships.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Supplier</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {SUPPLIERS.map((s) => (
            <TableRow key={s.key}>
              <TableCell className="font-medium text-brand-dark">{s.name}</TableCell>
              <TableCell>{s.category}</TableCell>
              <TableCell>{s.phone}</TableCell>
              <TableCell>{s.email}</TableCell>
              <TableCell>
                <Badge variant={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge>
              </TableCell>
              <TableCell>
                <button className="text-brand-primary text-sm font-semibold hover:underline">Edit</button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
