"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { Pagination } from "@/components/ui/pagination";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/lib/data/products";

const PAGE_SIZE = 8;

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(2500000);
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.price <= maxPrice);
    if (category) list = list.filter((p) => p.category === category);
    if (brand) list = list.filter((p) => p.brand === brand);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, category, brand, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function resetPage() {
    setPage(1);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark">Products</h1>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPage();
            }}
            placeholder="Search products..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Sidebar filters */}
        <aside className="md:col-span-1 space-y-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-gray-500 mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" /> CATEGORIES
            </p>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => {
                    setCategory(null);
                    resetPage();
                  }}
                  className={`text-sm w-full text-left px-2 py-1.5 rounded-md ${
                    !category ? "bg-brand-primary-light text-brand-primary-dark font-medium" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  All Categories
                </button>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => {
                      setCategory(c);
                      resetPage();
                    }}
                    className={`text-sm w-full text-left px-2 py-1.5 rounded-md ${
                      category === c ? "bg-brand-primary-light text-brand-primary-dark font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-gray-500 mb-3">PRICE RANGE</p>
            <input
              type="range"
              min={100000}
              max={2500000}
              step={50000}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                resetPage();
              }}
              className="w-full accent-brand-primary"
            />
            <p className="text-xs text-gray-500 mt-1">Up to {formatNaira(maxPrice)}</p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-gray-500 mb-3">BRAND</p>
            <ul className="space-y-1">
              {BRANDS.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={brand === b}
                    onChange={() => {
                      setBrand(brand === b ? null : b);
                      resetPage();
                    }}
                    className="accent-brand-primary"
                  />
                  <span className="text-sm text-gray-600">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product grid */}
        <div className="md:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              Showing {pageItems.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} products
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="popular">Sort by: Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {pageItems.length === 0 ? (
            <p className="text-center text-gray-500 py-20">
              No products match your filters. Try widening your search.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {pageItems.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-brand-primary transition-all group"
                >
                  <img src={p.images[0]} alt={p.name} className="w-full h-36 object-cover" />
                  <div className="p-4">
                    <p className="text-[11px] text-gray-400 mb-1">{p.brand}</p>
                    <h3 className="text-sm font-bold text-brand-dark mb-1 line-clamp-2 group-hover:text-brand-primary">
                      {p.name}
                    </h3>
                    <p className="text-base font-bold text-brand-dark mb-1">{formatNaira(p.price)}</p>
                    <p
                      className={`text-[11px] font-medium ${
                        p.stockLevel === "In Stock"
                          ? "text-green-600"
                          : p.stockLevel === "Low Stock"
                          ? "text-amber-600"
                          : "text-red-500"
                      }`}
                    >
                      {p.stockLevel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} className="justify-center" />
        </div>
      </div>
    </div>
  );
}
