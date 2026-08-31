"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, MessageCircle, Phone, Mail } from "lucide-react";
import { useCart, type OrderRecord } from "@/components/commerce/CartContext";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

const TRACKING_STEPS = [
  { key: "confirmed", label: "Order Confirmed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
];

export default function OrderDetailsPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = use(params);
  const { getOrder } = useCart();
  const [order, setOrder] = useState<OrderRecord | null | undefined>(undefined);

  useEffect(() => {
    setOrder(getOrder(orderNumber));
  }, [orderNumber, getOrder]);

  if (order === undefined) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center text-gray-500">Loading order...</div>;
  }

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark mb-3">Order not found</h1>
        <p className="text-gray-500 mb-8">
          This order isn&apos;t in this browser&apos;s local order history — orders are
          currently stored per-device until Build 04 wires up real order
          persistence.
        </p>
        <Link href="/products" className="text-brand-primary font-semibold hover:underline">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const currentStepIndex = TRACKING_STEPS.findIndex((s) => s.key === order.status);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <nav className="text-xs text-gray-500 mb-6">
        <Link href="/orders" className="hover:text-brand-primary">My Orders</Link> / {order.orderNumber}
      </nav>

      <h1 className="text-2xl font-bold text-brand-dark mb-6">Order Details</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <p className="text-xs text-gray-400">Order Number</p>
                <p className="font-semibold text-brand-dark">#{order.orderNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Order Date</p>
                <p className="font-semibold text-brand-dark">
                  {new Date(order.createdAt).toLocaleString("en-GB")}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Total</p>
                <p className="font-semibold text-brand-dark">{formatNaira(order.total)}</p>
              </div>
            </div>

            {/* Tracking timeline */}
            <div className="flex items-center justify-between mb-2">
              {TRACKING_STEPS.map((step, i) => (
                <div key={step.key} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center flex-shrink-0">
                    {i <= currentStepIndex ? (
                      <CheckCircle2 className="w-6 h-6 text-brand-primary" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                    <span
                      className={`text-xs mt-1 ${
                        i <= currentStepIndex ? "text-brand-dark font-medium" : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {i < TRACKING_STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 ${
                        i < currentStepIndex ? "bg-brand-primary" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <h2 className="text-sm font-semibold text-gray-500 px-6 pt-6 pb-3">
              ITEMS IN THIS ORDER
            </h2>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-6 py-2">Product</th>
                  <th className="text-left px-6 py-2">Price</th>
                  <th className="text-left px-6 py-2">Quantity</th>
                  <th className="text-left px-6 py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.slug} className="border-t border-gray-100">
                    <td className="px-6 py-3 font-medium text-brand-dark">{item.name}</td>
                    <td className="px-6 py-3 text-gray-600">{formatNaira(item.price)}</td>
                    <td className="px-6 py-3 text-gray-600">{item.quantity}</td>
                    <td className="px-6 py-3 font-medium text-brand-dark">
                      {formatNaira(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-500 mb-3">SHIPPING ADDRESS</h2>
            <p className="text-sm font-medium text-brand-dark">{order.billing.fullName}</p>
            <p className="text-sm text-gray-600">
              {order.billing.address}, {order.billing.city}, {order.billing.state}
            </p>
            <p className="text-sm text-gray-600 mt-1">{order.billing.phone}</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-500 mb-3">NEED HELP?</h2>
            <div className="space-y-3 mb-4">
              <a href="/solar-assessment/talk-to-expert" className="flex items-center gap-2 text-sm text-brand-dark hover:text-brand-primary">
                <MessageCircle className="w-4 h-4" /> Chat with us
              </a>
              <a href="tel:+2348000000000" className="flex items-center gap-2 text-sm text-brand-dark hover:text-brand-primary">
                <Phone className="w-4 h-4" /> Call Us
              </a>
              <a href="mailto:hello@eljards.com" className="flex items-center gap-2 text-sm text-brand-dark hover:text-brand-primary">
                <Mail className="w-4 h-4" /> Email Us
              </a>
            </div>
            <Link
              href="/contact"
              className="block text-center bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-2.5 text-sm font-semibold"
            >
              Return / Request Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
