import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { WAREHOUSES } from "@/lib/data/inventory-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function WarehousesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Warehouses</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Warehouse
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your warehouses and locations.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {WAREHOUSES.map((w) => (
          <div key={w.key} className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm font-bold text-brand-dark">{w.name}</p>
            <p className="text-xs text-gray-500 mb-3">{w.location}</p>
            <p className="text-lg font-bold text-brand-primary">{formatNaira(w.totalStockValue)}</p>
            <p className="text-xs text-gray-400">{w.itemsInStock} items in stock</p>
          </div>
        ))}
      </div>

      <h2 className="text-xs font-semibold text-gray-500 mb-4">WAREHOUSE STOCK SUMMARY</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Warehouse</TableHead>
            <TableHead>Total Products</TableHead>
            <TableHead>Items in Stock</TableHead>
            <TableHead>Low Stock</TableHead>
            <TableHead>Out of Stock</TableHead>
            <TableHead>Stock Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {WAREHOUSES.map((w) => (
            <TableRow key={w.key}>
              <TableCell className="font-medium text-brand-dark">{w.name}</TableCell>
              <TableCell>{w.totalProducts}</TableCell>
              <TableCell>{w.itemsInStock}</TableCell>
              <TableCell>{w.lowStock}</TableCell>
              <TableCell>{w.outOfStock}</TableCell>
              <TableCell>{formatNaira(w.totalStockValue)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
