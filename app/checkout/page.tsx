"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/commerce/CartContext";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

const NIGERIAN_STATES = [
  "Lagos", "Abuja (FCT)", "Rivers", "Oyo", "Kano", "Ogun", "Delta", "Kaduna", "Enugu", "Anambra", "Other",
];

export default function CheckoutPage() {
  const { cartProducts, subtotal, placeOrder } = useCart();
  const router = useRouter();

  const [billing, setBilling] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    state: "",
    city: "",
  });
  const [deliveryOption, setDeliveryOption] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"paystack" | "bank_transfer" | "pay_on_delivery">("paystack");
  const [orderNotes, setOrderNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const shipping = deliveryOption === "express" ? 5000 : 0;
  const vat = Math.round(subtotal * 0.075);
  const total = subtotal + shipping + vat;

  if (cartProducts.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark mb-3">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some products before checking out.</p>
        <Link href="/products">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setBilling((b) => ({ ...b, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!billing.fullName || !billing.email || !billing.phone || !billing.address || !billing.state || !billing.city) {
      setError("Please fill in all required billing fields.");
      return;
    }
    setSubmitting(true);

    const order = placeOrder({ billing, deliveryOption, paymentMethod });

    // Best-effort notification to Eljards via the existing contact channel.
    // Real payment capture (Paystack) and order persistence land once
    // live API keys and the orders DB table (Build 04) are in place.
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: billing.fullName,
          email: billing.email,
          phone: billing.phone,
          service: `New Order ${order.orderNumber}`,
          message: `Order ${order.orderNumber} placed for ${formatNaira(order.total)}. Payment method: ${paymentMethod}. Notes: ${orderNotes || "none"}`,
        }),
      });
    } catch {
      // notification is best-effort; don't block the order confirmation
    }

    router.push(`/checkout/confirmation?order=${order.orderNumber}`);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-brand-dark mb-6">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {error && <p className="bg-red-50 text-red-700 text-sm rounded-md px-3 py-2">{error}</p>}

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-brand-dark mb-4">Billing Details</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <Input name="fullName" value={billing.fullName} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <Input type="email" name="email" value={billing.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <Input name="phone" value={billing.phone} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company (Optional)</label>
                <Input name="company" value={billing.company} onChange={handleChange} />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
              <Input name="address" value={billing.address} onChange={handleChange} placeholder="House no, Street name" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                <select
                  name="state"
                  value={billing.state}
                  onChange={(e) => setBilling((b) => ({ ...b, state: e.target.value }))}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <Input name="city" value={billing.city} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-brand-dark mb-4">Delivery Option</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  checked={deliveryOption === "standard"}
                  onChange={() => setDeliveryOption("standard")}
                  className="accent-brand-primary"
                />
                Standard Delivery (3-5 working days) — <span className="text-green-600">Free</span>
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  checked={deliveryOption === "express"}
                  onChange={() => setDeliveryOption("express")}
                  className="accent-brand-primary"
                />
                Express Delivery (1-2 working days) — {formatNaira(5000)}
              </label>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-brand-dark mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  checked={paymentMethod === "paystack"}
                  onChange={() => setPaymentMethod("paystack")}
                  className="accent-brand-primary"
                />
                Paystack (Cards, Transfer, USSD)
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  checked={paymentMethod === "bank_transfer"}
                  onChange={() => setPaymentMethod("bank_transfer")}
                  className="accent-brand-primary"
                />
                Bank Transfer
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  checked={paymentMethod === "pay_on_delivery"}
                  onChange={() => setPaymentMethod("pay_on_delivery")}
                  className="accent-brand-primary"
                />
                Pay on Delivery (Available in select areas)
              </label>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-brand-dark mb-4">Order Notes (Optional)</h2>
            <Textarea
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              rows={3}
              placeholder="Add any notes about your order"
            />
          </div>
        </div>

        {/* Order summary sidebar */}
        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h2 className="text-lg font-bold text-brand-dark mb-4">Your Order</h2>
          <ul className="space-y-3 mb-4">
            {cartProducts.map(({ product, quantity }) => (
              <li key={product.slug} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {product.name} <span className="text-gray-400">x{quantity}</span>
                </span>
                <span className="font-medium text-brand-dark">{formatNaira(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatNaira(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatNaira(shipping)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>VAT (7.5%)</span>
              <span>{formatNaira(vat)}</span>
            </div>
            <div className="flex justify-between font-bold text-brand-dark pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-4 mb-4">
            Your personal data will be used to process your order, support your
            experience throughout this website, and for other purposes described in
            our privacy policy.
          </p>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-60"
          >
            {submitting ? "Placing Order..." : "Place Order →"}
          </Button>
        </div>
      </form>
    </div>
  );
}
