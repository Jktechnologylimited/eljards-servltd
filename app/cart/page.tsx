"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/commerce/CartContext";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function CartPage() {
  const { cartProducts, updateQuantity, removeItem, subtotal } = useCart();
  const router = useRouter();

  if (cartProducts.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark mb-3">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Browse our products and find what you need.</p>
        <Link href="/products">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-brand-dark mb-6">
        Your Cart ({cartProducts.reduce((n, l) => n + l.quantity, 0)})
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-4 py-3">Product</th>
                  <th className="text-left px-4 py-3">Price</th>
                  <th className="text-left px-4 py-3">Quantity</th>
                  <th className="text-left px-4 py-3">Subtotal</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {cartProducts.map(({ product, quantity }) => (
                  <tr key={product.slug} className="border-t border-gray-100">
                    <td className="px-4 py-4">
                      <Link href={`/products/${product.slug}`} className="flex items-center gap-3">
                        <img src={product.images[0]} alt={product.name} className="w-14 h-14 rounded-md object-cover" />
                        <span className="font-medium text-brand-dark hover:text-brand-primary line-clamp-2">
                          {product.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{formatNaira(product.price)}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center border border-gray-300 rounded-md w-fit">
                        <button
                          onClick={() => updateQuantity(product.slug, quantity - 1)}
                          className="p-1.5 text-gray-500 hover:text-brand-primary"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.slug, quantity + 1)}
                          className="p-1.5 text-gray-500 hover:text-brand-primary"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-semibold text-brand-dark">
                      {formatNaira(product.price * quantity)}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => removeItem(product.slug)}
                        className="text-gray-400 hover:text-red-500"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <Link href="/products" className="text-sm font-semibold text-brand-primary hover:underline">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order summary sidebar */}
        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h2 className="text-lg font-bold text-brand-dark mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>{formatNaira(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-brand-dark mb-6">
            <span>Estimated Total</span>
            <span>{formatNaira(subtotal)}</span>
          </div>
          <Button
            onClick={() => router.push("/checkout")}
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold"
          >
            Proceed to Checkout
          </Button>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-400 mb-2">We Accept</p>
            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
              <span className="border border-gray-200 rounded px-2 py-1 bg-white">Visa</span>
              <span className="border border-gray-200 rounded px-2 py-1 bg-white">Mastercard</span>
              <span className="border border-gray-200 rounded px-2 py-1 bg-white">Verve</span>
              <span className="border border-gray-200 rounded px-2 py-1 bg-white">Paystack</span>
              <span className="border border-gray-200 rounded px-2 py-1 bg-white">Bank Transfer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
