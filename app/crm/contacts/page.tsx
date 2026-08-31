import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CONTACTS } from "@/lib/data/crm-demo";

export default function ContactsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Contacts</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Contact
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Your contacts and relationships.</p>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Contact</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Owner</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {CONTACTS.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium text-brand-dark">{c.name}</TableCell>
              <TableCell>{c.company}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.phone}</TableCell>
              <TableCell>{c.owner}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
