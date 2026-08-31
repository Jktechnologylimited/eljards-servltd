"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Minus, Plus, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/components/commerce/CartContext";
import type { Product } from "@/lib/data/products";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const router = useRouter();

  function handleAddToCart() {
    addItem(product.slug, quantity);
  }

  function handleBuyNow() {
    addItem(product.slug, quantity);
    router.push("/cart");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <nav className="text-xs text-gray-500 mb-6">
        <Link href="/products" className="hover:text-brand-primary">Products</Link>
        {" / "}
        <Link href={`/products?category=${product.category}`} className="hover:text-brand-primary">
          {product.category}
        </Link>
        {" / "}
        {product.name}
      </nav>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        {/* Gallery */}
        <div>
          <img
            src={product.images[activeImage]}
            alt={product.name}
            className="w-full h-80 object-cover rounded-xl mb-3"
          />
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 rounded-md overflow-hidden border-2 ${
                  activeImage === i ? "border-brand-primary" : "border-transparent"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs text-brand-primary font-semibold mb-1">{product.brand}</p>
          <h1 className="text-2xl font-bold text-brand-dark mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.round(product.rating) ? "fill-amber-400" : ""}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} ({product.reviewCount} reviews)
            </span>
            <span
              className={`text-xs font-medium ${
                product.stockLevel === "In Stock"
                  ? "text-green-600"
                  : product.stockLevel === "Low Stock"
                  ? "text-amber-600"
                  : "text-red-500"
              }`}
            >
              • {product.stockLevel}
            </span>
          </div>

          <p className="text-3xl font-bold text-brand-dark mb-4">{formatNaira(product.price)}</p>
          <p className="text-sm text-gray-600 mb-6">{product.shortDescription}</p>

          <ul className="space-y-2 mb-6">
            {product.features.map((f) => (
              <li key={f} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-brand-primary">•</span> {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-gray-500 hover:text-brand-primary"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-gray-500 hover:text-brand-primary"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-50"
            >
              Add to Cart
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              variant="outline"
              className="flex-1 border-gray-300 text-brand-dark rounded-lg py-3 text-sm font-semibold disabled:opacity-50"
            >
              Buy Now
            </Button>
            <Link href="/solar-assessment/talk-to-expert" className="flex-1">
              <Button
                variant="outline"
                className="w-full border-gray-300 text-brand-dark rounded-lg py-3 text-sm font-semibold"
              >
                Request Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specifications">Specifications</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
          <TabsTrigger value="downloads">Downloads</TabsTrigger>
        </TabsList>
        <TabsContent value="description">
          <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">{product.description}</p>
        </TabsContent>
        <TabsContent value="specifications">
          <table className="text-sm w-full max-w-xl">
            <tbody>
              {product.specifications.map((spec) => (
                <tr key={spec.label} className="border-b border-gray-100">
                  <td className="py-2 pr-6 text-gray-500">{spec.label}</td>
                  <td className="py-2 font-medium text-brand-dark">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TabsContent>
        <TabsContent value="reviews">
          <p className="text-sm text-gray-500">
            {product.reviewCount} customers have rated this product an average of {product.rating} / 5.
            Full review listings are coming with the CRM & Reviews build.
          </p>
        </TabsContent>
        <TabsContent value="downloads">
          <p className="text-sm text-gray-500">
            Datasheets and manuals for this product will be available here soon.
          </p>
        </TabsContent>
      </Tabs>

      {/* Trust badges */}
      <div className="grid sm:grid-cols-3 gap-6 border-t border-gray-100 pt-8">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-brand-primary" />
          <div>
            <p className="text-sm font-semibold text-brand-dark">Free Delivery</p>
            <p className="text-xs text-gray-500">For orders above ₦300,000</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <RotateCcw className="w-6 h-6 text-brand-primary" />
          <div>
            <p className="text-sm font-semibold text-brand-dark">7 Days Return</p>
            <p className="text-xs text-gray-500">Easy return policy</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-brand-primary" />
          <div>
            <p className="text-sm font-semibold text-brand-dark">Secure Payment</p>
            <p className="text-xs text-gray-500">Multiple payment options</p>
          </div>
        </div>
      </div>
    </div>
  );
}
