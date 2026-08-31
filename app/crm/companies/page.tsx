import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { COMPANIES } from "@/lib/data/crm-demo";

export default function CompaniesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Companies</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Company
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your company accounts and organizations.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Industry</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Owner</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {COMPANIES.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium text-brand-dark">{c.name}</TableCell>
              <TableCell>{c.industry}</TableCell>
              <TableCell>{c.size}</TableCell>
              <TableCell>{c.phone}</TableCell>
              <TableCell>{c.owner}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
