import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LEAD_SOURCES } from "@/lib/data/crm-demo";

export default function LeadSourcesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Lead Sources</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Source
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your lead sources and track their performance.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Source</TableHead>
            <TableHead>Leads</TableHead>
            <TableHead>Converted</TableHead>
            <TableHead>Conversion Rate</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {LEAD_SOURCES.map((s) => (
            <TableRow key={s.key}>
              <TableCell className="font-medium text-brand-dark">{s.name}</TableCell>
              <TableCell>{s.leads}</TableCell>
              <TableCell>{s.converted}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary" style={{ width: `${s.conversionRate}%` }} />
                  </div>
                  <span className="text-xs text-gray-500">{s.conversionRate}%</span>
                </div>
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
