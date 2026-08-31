import Link from "next/link";
import {
  INVENTORY_STATS,
  INVENTORY_VALUE_OVER_TIME,
  STOCK_STATUS,
  TOP_SELLING_PRODUCTS,
  RECENT_STOCK_MOVEMENTS,
} from "@/lib/data/inventory-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function InventoryDashboardPage() {
  const maxValue = Math.max(...INVENTORY_VALUE_OVER_TIME.map((v) => v.value));
  const totalStockStatus = STOCK_STATUS.reduce((sum, s) => sum + s.percent, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Inventory Dashboard</h1>
      <p className="text-gray-500 mb-6">Overview of your inventory and stock performance.</p>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Inventory Value", value: formatNaira(INVENTORY_STATS.totalValue), change: INVENTORY_STATS.totalValueChange },
          { label: "Total Products", value: INVENTORY_STATS.totalProducts, change: INVENTORY_STATS.totalProductsChange },
          { label: "Low Stock Items", value: INVENTORY_STATS.lowStockItems, change: INVENTORY_STATS.lowStockChange },
          { label: "Out of Stock Items", value: INVENTORY_STATS.outOfStockItems, change: INVENTORY_STATS.outOfStockChange },
          { label: "Stock Movements", value: INVENTORY_STATS.stockMovementsThisMonth, change: INVENTORY_STATS.stockMovementsChange },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-lg font-bold text-brand-dark">{s.value}</p>
            <p className="text-[11px] text-gray-400">{s.label}</p>
            <p className="text-[10px] text-green-600 mt-1">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-6">INVENTORY VALUE OVER TIME</p>
          <div className="flex items-end gap-4 h-32">
            {INVENTORY_VALUE_OVER_TIME.map((v) => (
              <div key={v.key} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-brand-primary rounded-t-md" style={{ height: `${(v.value / maxValue) * 100}%` }} />
                <span className="text-[10px] text-gray-400">{v.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-4">STOCK STATUS</p>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
                {(() => {
                  let cumulative = 0;
                  return STOCK_STATUS.map((s) => {
                    const pct = (s.percent / totalStockStatus) * 100;
                    const dash = `${pct} ${100 - pct}`;
                    const offset = -cumulative;
                    cumulative += pct;
                    return (
                      <path
                        key={s.key}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="4"
                        strokeDasharray={dash}
                        strokeDashoffset={offset}
                      />
                    );
                  });
                })()}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-bold text-brand-dark">{INVENTORY_STATS.totalProducts}</span>
                <span className="text-[8px] text-gray-400">Total Items</span>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs">
              {STOCK_STATUS.map((s) => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-gray-600">{s.label}</span>
                  <span className="text-gray-400">({s.percent}%)</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold text-gray-500 mb-4">TOP SELLING PRODUCTS</p>
          <ul className="space-y-3">
            {TOP_SELLING_PRODUCTS.map((p) => (
              <li key={p.name} className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-brand-dark font-medium">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-brand-dark font-semibold">{formatNaira(p.revenue)}</p>
                  <p className="text-xs text-gray-400">{p.sold} units</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold text-gray-500">RECENT STOCK MOVEMENTS</p>
            <Link href="/crm/inventory/products" className="text-xs font-semibold text-brand-primary hover:underline">
              View all movements
            </Link>
          </div>
          <ul className="space-y-3">
            {RECENT_STOCK_MOVEMENTS.map((m) => (
              <li key={m.key} className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-brand-dark font-medium">{m.product}</p>
                  <p className="text-xs text-gray-400">{m.reference} · {m.type}</p>
                </div>
                <span className={`font-semibold ${m.change > 0 ? "text-green-600" : "text-red-500"}`}>
                  {m.change > 0 ? "+" : ""}{m.change}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { label: "Products", href: "/crm/inventory/products" },
          { label: "Warehouses", href: "/crm/inventory/warehouses" },
          { label: "Suppliers", href: "/crm/inventory/suppliers" },
          { label: "Purchase Orders", href: "/crm/inventory/purchase-orders" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-brand-primary transition-colors text-center">
            <p className="text-sm font-bold text-brand-dark">{l.label} →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
