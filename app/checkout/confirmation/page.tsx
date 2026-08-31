"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, CreditCard, Package, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart, type OrderRecord } from "@/components/commerce/CartContext";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function ConfirmationContent() {
  const params = useSearchParams();
  const orderNumber = params.get("order");
  const { getOrder } = useCart();
  const [order, setOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (orderNumber) setOrder(getOrder(orderNumber));
  }, [orderNumber, getOrder]);

  if (!orderNumber) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark mb-3">No order found</h1>
        <Link href="/products">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  if (!order) {
    return <div className="max-w-xl mx-auto px-4 py-20 text-center text-gray-500">Loading order...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-14 h-14 rounded-full bg-brand-primary-light flex items-center justify-center mx-auto mb-5">
        <CheckCircle2 className="w-8 h-8 text-brand-primary" />
      </div>
      <h1 className="text-2xl font-bold text-brand-dark mb-2">
        Thank you, {order.billing.fullName.split(" ")[0]}!
      </h1>
      <p className="text-gray-600 mb-1">Your order has been placed successfully.</p>
      <p className="text-sm text-gray-400 mb-8">
        Order Number <span className="font-semibold text-brand-dark">#{order.orderNumber}</span>
        <br />
        We have sent the order confirmation to {order.billing.email}
      </p>

      <div className="bg-white border border-gray-200 rounded-xl p-6 text-left mb-6">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">ORDER SUMMARY</h2>
        <ul className="space-y-2 mb-4">
          {order.items.map((item) => (
            <li key={item.slug} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.name} <span className="text-gray-400">x{item.quantity}</span>
              </span>
              <span className="font-medium text-brand-dark">{formatNaira(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-100 pt-3 space-y-1 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{formatNaira(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : formatNaira(order.shipping)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>VAT (7.5%)</span>
            <span>{formatNaira(order.vat)}</span>
          </div>
          <div className="flex justify-between font-bold text-brand-dark pt-2 border-t border-gray-100">
            <span>Total</span>
            <span>{formatNaira(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
        <Link href={`/orders/${order.orderNumber}`}>
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
            View Order Details
          </Button>
        </Link>
        <Link href="/products">
          <Button variant="outline" className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
            Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="text-left">
        <h3 className="text-sm font-semibold text-gray-500 mb-4 text-center">WHAT HAPPENS NEXT?</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: ClipboardCheck, title: "Order Confirmed", desc: "We've received your order." },
            { icon: CreditCard, title: "Payment Processing", desc: "Your payment is being verified." },
            { icon: Package, title: "Order Processing", desc: "We are preparing your items." },
            { icon: Truck, title: "Out for Delivery", desc: "Your order is on the way." },
          ].map((step) => (
            <div key={step.title} className="text-center">
              <step.icon className="w-6 h-6 text-brand-primary mx-auto mb-2" />
              <p className="text-xs font-semibold text-brand-dark">{step.title}</p>
              <p className="text-xs text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="max-w-xl mx-auto px-4 py-20 text-center text-gray-500">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
