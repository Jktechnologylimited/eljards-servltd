// lib/data/inventory-demo.ts
// Demo data for Inventory & Operations (Batch 09) — part of the internal
// /crm staff tool. Same "runs on fixed data until real backend + auth
// exist" scoping as the rest of the CRM demo modules.

export const INVENTORY_STATS = {
  totalValue: 215430000,
  totalValueChange: "+12.5% vs last month",
  totalProducts: 1248,
  totalProductsChange: "+8.2% vs last month",
  lowStockItems: 28,
  lowStockChange: "-15% vs last month",
  outOfStockItems: 12,
  outOfStockChange: "+5.3% vs last month",
  stockMovementsThisMonth: 356,
  stockMovementsChange: "+18.7% vs last month",
};

export const INVENTORY_VALUE_OVER_TIME = [
  { key: "may1", label: "May 1", value: 195 },
  { key: "may8", label: "May 8", value: 205 },
  { key: "may15", label: "May 15", value: 198 },
  { key: "may22", label: "May 22", value: 210 },
  { key: "may29", label: "May 29", value: 215 },
];

export const STOCK_STATUS = [
  { key: "in-stock", label: "In Stock", count: 893, percent: 72, color: "#0e7a3b" },
  { key: "low-stock", label: "Low Stock", count: 26, percent: 2, color: "#fbbf24" },
  { key: "out-of-stock", label: "Out of Stock", count: 12, percent: 1, color: "#ef4444" },
  { key: "discontinued", label: "Discontinued", count: 316, percent: 25, color: "#9ca3af" },
];

export interface InventoryProduct {
  sku: string;
  name: string;
  category: string;
  stock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  unitPrice: number;
}

export const INVENTORY_PRODUCTS: InventoryProduct[] = [
  { sku: "JKM50N-72HL4", name: "Jinko Solar Panel 550W", category: "Solar Panels", stock: 145, status: "In Stock", unitPrice: 150000 },
  { sku: "CS6M30-450", name: "Canadian Solar 450W", category: "Solar Panels", stock: 98, status: "In Stock", unitPrice: 120000 },
  { sku: "GROW-5KTL", name: "Growatt 5KW Inverter", category: "Inverters", stock: 34, status: "Low Stock", unitPrice: 850000 },
  { sku: "SMA-586.0", name: "Sunny Boy 5.0", category: "Inverters", stock: 12, status: "Low Stock", unitPrice: 950000 },
  { sku: "LFP-5120", name: "Lithium Battery 5.12kWh", category: "Batteries", stock: 26, status: "In Stock", unitPrice: 600000 },
  { sku: "GEL-200AH", name: "Solar Gel Battery 200Ah", category: "Batteries", stock: 8, status: "Low Stock", unitPrice: 280000 },
  { sku: "MSK-001", name: "Mounting Structure Kit", category: "Accessories", stock: 56, status: "In Stock", unitPrice: 45000 },
  { sku: "DC4-100", name: "DC Cable 4mm (100m)", category: "Cables", stock: 120, status: "In Stock", unitPrice: 32000 },
  { sku: "MC4-P", name: "MC4 Connector (Pair)", category: "Accessories", stock: 300, status: "In Stock", unitPrice: 1500 },
  { sku: "AC6-100", name: "AC Cable 6mm (100m)", category: "Cables", stock: 60, status: "In Stock", unitPrice: 45000 },
  { sku: "MPPT-100A", name: "MPPT Charge Controller 100A", category: "Charge Controllers", stock: 0, status: "Out of Stock", unitPrice: 120000 },
  { sku: "FUSE-63A", name: "DC Fuse 63A", category: "Protection Equipment", stock: 0, status: "Out of Stock", unitPrice: 8500 },
];

export const TOP_SELLING_PRODUCTS = [
  { name: "Jinko Solar Panel 550W", category: "Solar Panels", sold: 128, revenue: 19300000 },
  { name: "Growatt 5KW Inverter", category: "Inverters", sold: 96, revenue: 14400000 },
  { name: "Lithium Battery 5.12kWh", category: "Batteries", sold: 74, revenue: 11840000 },
  { name: "Mounting Structure Kit", category: "Accessories", sold: 62, revenue: 6200000 },
  { name: "DC Cable 4mm (100m)", category: "Cables", sold: 58, revenue: 1450000 },
];

export interface StockMovement {
  key: string;
  reference: string;
  product: string;
  type: "Inventory adjustment" | "Goods received" | "Goods issued" | "Stock transfer";
  date: string;
  change: number;
}

export const RECENT_STOCK_MOVEMENTS: StockMovement[] = [
  { key: "s1", reference: "INV-ADJ-2026-056", product: "Jinko Solar Panel 550W", type: "Inventory adjustment", date: "May 31, 2026", change: 25 },
  { key: "s2", reference: "GRN-2026-078", product: "Growatt 5KW Inverter", type: "Goods received", date: "May 30, 2026", change: 150 },
  { key: "s3", reference: "GI-2026-061", product: "Lithium Battery 5.12kWh", type: "Goods issued", date: "May 29, 2026", change: -20 },
  { key: "s4", reference: "ST-2026-033", product: "Mounting Structure Kit", type: "Stock transfer", date: "May 28, 2026", change: 80 },
  { key: "s5", reference: "INV-ADJ-2026-055", product: "DC Cable 4mm (100m)", type: "Inventory adjustment", date: "May 27, 2026", change: 15 },
];

export interface Warehouse {
  key: string;
  name: string;
  location: string;
  totalStockValue: number;
  itemsInStock: number;
  lowStock: number;
  outOfStock: number;
  totalProducts: number;
}

export const WAREHOUSES: Warehouse[] = [
  { key: "lagos", name: "Main Warehouse", location: "Victoria Island, Lagos", totalStockValue: 128450000, itemsInStock: 842, lowStock: 18, outOfStock: 6, totalProducts: 842 },
  { key: "abuja", name: "Abuja Warehouse", location: "Jabi, Abuja", totalStockValue: 42780000, itemsInStock: 356, lowStock: 12, outOfStock: 4, totalProducts: 356 },
  { key: "ph", name: "Port Harcourt Warehouse", location: "Trans Amadi, Rivers", totalStockValue: 28320000, itemsInStock: 210, lowStock: 8, outOfStock: 2, totalProducts: 210 },
  { key: "kano", name: "Kano Warehouse", location: "Kano, Nigeria", totalStockValue: 15680000, itemsInStock: 156, lowStock: 6, outOfStock: 1, totalProducts: 156 },
];

export interface Supplier {
  key: string;
  name: string;
  category: string;
  phone: string;
  email: string;
  status: "Active" | "Inactive";
}

export const SUPPLIERS: Supplier[] = [
  { key: "sup1", name: "Wisolars Technologies Ltd", category: "Solar Equipment", phone: "+234 803 123 4567", email: "info@wisolars.com", status: "Active" },
  { key: "sup2", name: "GreenPower Solutions", category: "Inverters & Batteries", phone: "+234 809 234 5678", email: "sales@greenpower.com", status: "Active" },
  { key: "sup3", name: "SunTech Distributors", category: "Solar Panels", phone: "+234 807 345 6789", email: "orders@suntech.com", status: "Active" },
  { key: "sup4", name: "ElectroCable Nigeria Ltd", category: "Cables & Wires", phone: "+234 803 456 7890", email: "sales@electrocable.ng", status: "Active" },
  { key: "sup5", name: "Mounting Systems Africa", category: "Mounting Structures", phone: "+234 806 567 8901", email: "info@mountafrica.com", status: "Active" },
  { key: "sup6", name: "Battery World Nigeria", category: "Batteries", phone: "+234 804 678 9012", email: "hello@batteryworld.ng", status: "Inactive" },
];

export interface PurchaseOrder {
  poNumber: string;
  supplier: string;
  orderDate: string;
  expectedDate: string;
  totalAmount: number;
  status: "Draft" | "Pending Approval" | "Approved" | "Ordered" | "Partially Received" | "Completed" | "Cancelled";
}

export const PURCHASE_ORDERS: PurchaseOrder[] = [
  { poNumber: "PO-2026-087", supplier: "Wisolars Technologies Ltd", orderDate: "May 30, 2026", expectedDate: "Jun 6, 2026", totalAmount: 22450000, status: "Approved" },
  { poNumber: "PO-2026-086", supplier: "GreenPower Solutions", orderDate: "May 28, 2026", expectedDate: "Jun 4, 2026", totalAmount: 15680000, status: "Ordered" },
  { poNumber: "PO-2026-085", supplier: "SunTech Distributors", orderDate: "May 25, 2026", expectedDate: "Jun 1, 2026", totalAmount: 18750000, status: "Partially Received" },
  { poNumber: "PO-2026-084", supplier: "ElectroCable Nigeria Ltd", orderDate: "May 22, 2026", expectedDate: "May 30, 2026", totalAmount: 4250000, status: "Completed" },
  { poNumber: "PO-2026-083", supplier: "Mounting Systems Africa", orderDate: "May 20, 2026", expectedDate: "May 28, 2026", totalAmount: 8600000, status: "Completed" },
  { poNumber: "PO-2026-082", supplier: "Battery World Nigeria", orderDate: "May 18, 2026", expectedDate: "May 26, 2026", totalAmount: 6600000, status: "Approved" },
];
