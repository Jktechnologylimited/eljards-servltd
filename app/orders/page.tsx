"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart, type OrderRecord } from "@/components/commerce/CartContext";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

const ORDERS_KEY = "eljards_orders_v1";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      setOrders(raw ? JSON.parse(raw) : []);
    } catch {
      setOrders([]);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-brand-dark mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-6">You haven&apos;t placed any orders yet on this device.</p>
          <Link href="/products" className="text-brand-primary font-semibold hover:underline">
            Browse Products →
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Order #</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Items</th>
                <th className="text-left px-4 py-3">Total</th>
                <th className="text-left px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {[...orders].reverse().map((o) => (
                <tr key={o.orderNumber} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium text-brand-dark">#{o.orderNumber}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(o.createdAt).toLocaleDateString("en-GB")}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {o.items.reduce((n, i) => n + i.quantity, 0)} items
                  </td>
                  <td className="px-4 py-3 font-medium text-brand-dark">{formatNaira(o.total)}</td>
                  <td className="px-4 py-3">
                    <Link href={`/orders/${o.orderNumber}`} className="text-brand-primary font-semibold hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-6">
        Orders are currently stored on this device only. Sign in to see your orders
        anywhere — that lands with the Customer Portal (Build 06).
      </p>
    </div>
  );
}
