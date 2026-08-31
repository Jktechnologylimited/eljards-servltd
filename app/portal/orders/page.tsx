"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { OrderRecord } from "@/components/commerce/CartContext";

const ORDERS_KEY = "eljards_orders_v1";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: OrderRecord["status"]) {
  if (status === "shipped") return "success" as const;
  if (status === "processing") return "warning" as const;
  return "neutral" as const;
}

export default function PortalOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      setOrders(raw ? JSON.parse(raw) : []);
    } catch {
      setOrders([]);
    }
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">My Orders</h1>
      <p className="text-gray-500 mb-8">Track and manage your product orders.</p>

      {orders === null ? (
        <p className="text-sm text-gray-400">Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <p className="text-gray-500 mb-4">You haven&apos;t placed any orders on this device yet.</p>
          <Link href="/products" className="text-brand-primary font-semibold hover:underline text-sm">
            Browse Products →
          </Link>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order #</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...orders].reverse().map((o) => (
              <TableRow key={o.orderNumber}>
                <TableCell className="font-medium">#{o.orderNumber}</TableCell>
                <TableCell>{new Date(o.createdAt).toLocaleDateString("en-GB")}</TableCell>
                <TableCell>{o.items.reduce((n, i) => n + i.quantity, 0)} items</TableCell>
                <TableCell>{formatNaira(o.total)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(o.status)} className="capitalize">
                    {o.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Link href={`/orders/${o.orderNumber}`} className="text-brand-primary text-sm font-semibold hover:underline">
                    View
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
