"use client";

import { useMemo, useState } from "react";
import { Search, Filter, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { INVENTORY_PRODUCTS } from "@/lib/data/inventory-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "In Stock") return "success" as const;
  if (status === "Low Stock") return "warning" as const;
  return "destructive" as const;
}

export default function InventoryProductsPage() {
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () => INVENTORY_PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Products</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Product
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your products and stock levels.</p>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
        <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
          <Filter className="w-4 h-4 mr-1" /> Filter
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Unit Price</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((p) => (
            <TableRow key={p.sku}>
              <TableCell className="font-medium text-brand-dark">{p.name}</TableCell>
              <TableCell>{p.sku}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>{p.stock}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
              </TableCell>
              <TableCell>{formatNaira(p.unitPrice)}</TableCell>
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
