// lib/data/products.ts
// Static WISOLARS/solar equipment catalogue for Batch 03 (Products &
// Commerce). Becomes DB-backed (with real inventory) in Build 04 once
// products have their own tables — this is enough to build and test the
// full browse → cart → checkout flow against today.

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number; // NGN
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockLevel: "In Stock" | "Low Stock" | "Out of Stock";
  images: string[];
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
  features: string[];
}

export const CATEGORIES = [
  "Solar Packages",
  "Solar Panels",
  "Inverters",
  "Batteries",
  "Solar Machines",
  "Charge Controllers",
  "Mounting Systems",
  "Cables & Accessories",
  "Protection Equipment",
  "Other Equipment",
] as const;

export const BRANDS = ["WISOLARS", "Growatt", "Deye", "Must", "Jinko"] as const;

const img = "/areas/solarpanel.webp";

export const PRODUCTS: Product[] = [
  {
    slug: "wisolars-5kva-hybrid-inverter",
    name: "WISOLARS 5KVA Hybrid Inverter",
    brand: "WISOLARS",
    category: "Inverters",
    price: 620000,
    rating: 4.8,
    reviewCount: 24,
    inStock: true,
    stockLevel: "In Stock",
    images: [img, img, img, img],
    shortDescription: "High performance 5KVA hybrid inverter with pure sine wave output and MPPT charge controller.",
    description:
      "The WISOLARS 5KVA Hybrid Inverter delivers reliable, efficient power for homes and businesses. It intelligently manages power flow from solar, battery and grid to deliver maximum uptime, with a built-in MPPT charge controller and smart LCD display for real-time monitoring.",
    specifications: [
      { label: "Rated Power", value: "5KVA / 48V" },
      { label: "Output Waveform", value: "Pure Sine Wave" },
      { label: "Charge Controller", value: "MPPT (100A)" },
      { label: "Monitoring", value: "Built-in WiFi Monitoring" },
      { label: "Warranty", value: "2 Years" },
    ],
    features: [
      "5KVA / 48V Hybrid Inverter",
      "MPPT Charge Controller (100A)",
      "Pure Sine Wave Output",
      "Built-in WiFi Monitoring",
      "Overload & Short Circuit Protection",
      "2 Years Warranty",
    ],
  },
  {
    slug: "wisolars-200ah-lithium-battery",
    name: "WISOLARS 200Ah Lithium Battery",
    brand: "WISOLARS",
    category: "Batteries",
    price: 950000,
    rating: 4.7,
    reviewCount: 18,
    inStock: true,
    stockLevel: "In Stock",
    images: [img, img, img],
    shortDescription: "Long-lasting 200Ah lithium battery with built-in battery management system.",
    description:
      "A deep-cycle 200Ah lithium iron phosphate (LiFePO4) battery engineered for solar storage, offering thousands of charge cycles, a built-in BMS for protection, and a compact footprint compared to lead-acid alternatives.",
    specifications: [
      { label: "Capacity", value: "200Ah / 12.8V" },
      { label: "Chemistry", value: "LiFePO4" },
      { label: "Cycle Life", value: "6,000+ cycles" },
      { label: "Protection", value: "Built-in BMS" },
      { label: "Warranty", value: "5 Years" },
    ],
    features: [
      "200Ah / 12.8V Lithium Battery",
      "Built-in Battery Management System",
      "6,000+ charge cycles",
      "Compact, lightweight design",
      "5 Years Warranty",
    ],
  },
  {
    slug: "wisolars-550w-solar-panel",
    name: "WISOLARS 550W Solar Panel",
    brand: "WISOLARS",
    category: "Solar Panels",
    price: 145000,
    rating: 4.6,
    reviewCount: 31,
    inStock: true,
    stockLevel: "In Stock",
    images: [img, img],
    shortDescription: "High-efficiency 550W monocrystalline solar panel built for Nigerian sun conditions.",
    description:
      "A 550W monocrystalline solar panel with high conversion efficiency, engineered to perform in high-temperature, high-irradiance conditions typical across Nigeria, with a durable aluminium frame and tempered glass front.",
    specifications: [
      { label: "Rated Power", value: "550W" },
      { label: "Cell Type", value: "Monocrystalline" },
      { label: "Efficiency", value: "21.3%" },
      { label: "Frame", value: "Anodized Aluminium" },
      { label: "Warranty", value: "25 Year Performance" },
    ],
    features: [
      "550W Monocrystalline Panel",
      "21.3% conversion efficiency",
      "Anodized aluminium frame",
      "Tempered glass, IP68 junction box",
      "25 Year performance warranty",
    ],
  },
  {
    slug: "wisolars-3kva-hybrid-inverter",
    name: "WISOLARS 3KVA Hybrid Inverter",
    brand: "WISOLARS",
    category: "Inverters",
    price: 405000,
    rating: 4.5,
    reviewCount: 15,
    inStock: true,
    stockLevel: "Low Stock",
    images: [img, img, img],
    shortDescription: "Compact 3KVA hybrid inverter ideal for small to medium homes.",
    description:
      "A compact and efficient 3KVA hybrid inverter suited to small and medium homes, combining solar, battery and grid power intelligently to keep essential appliances running with minimal downtime.",
    specifications: [
      { label: "Rated Power", value: "3KVA / 24V" },
      { label: "Output Waveform", value: "Pure Sine Wave" },
      { label: "Charge Controller", value: "MPPT (60A)" },
      { label: "Warranty", value: "2 Years" },
    ],
    features: [
      "3KVA / 24V Hybrid Inverter",
      "MPPT Charge Controller (60A)",
      "Pure Sine Wave Output",
      "2 Years Warranty",
    ],
  },
  {
    slug: "wisolars-solar-package-5kva",
    name: "WISOLARS Solar Package 5KVA",
    brand: "WISOLARS",
    category: "Solar Packages",
    price: 2150000,
    rating: 4.9,
    reviewCount: 42,
    inStock: true,
    stockLevel: "In Stock",
    images: [img, img, img, img],
    shortDescription: "Complete pre-designed 5KVA solar package — panels, inverter, batteries and installation.",
    description:
      "A complete, pre-configured solar package designed to take the guesswork out of going solar — 10 panels, a 5KVA hybrid inverter, 4 batteries, mounting hardware and cabling, sized for a standard 3–4 bedroom home.",
    specifications: [
      { label: "System Size", value: "5KVA" },
      { label: "Panels Included", value: "10 x 450W" },
      { label: "Batteries Included", value: "4 x 200Ah" },
      { label: "Warranty", value: "2 Years" },
    ],
    features: [
      "10 x 450W Solar Panels",
      "1 x 5KVA Hybrid Inverter",
      "4 x 200Ah Batteries",
      "Mounting & Cabling Included",
      "2 Years Warranty",
    ],
  },
  {
    slug: "wisolars-mppt-charge-controller-100a",
    name: "WISOLARS MPPT Charge Controller 100A",
    brand: "WISOLARS",
    category: "Charge Controllers",
    price: 120000,
    rating: 4.4,
    reviewCount: 9,
    inStock: true,
    stockLevel: "In Stock",
    images: [img],
    shortDescription: "100A MPPT charge controller for maximum solar harvest efficiency.",
    description:
      "A high-efficiency 100A MPPT charge controller that maximizes energy harvest from your solar array, with an LCD display for real-time voltage, current and battery status monitoring.",
    specifications: [
      { label: "Max Current", value: "100A" },
      { label: "Tracking", value: "MPPT" },
      { label: "Display", value: "LCD" },
    ],
    features: ["100A MPPT Charge Controller", "LCD real-time display", "Multiple battery type support"],
  },
  {
    slug: "wisolars-lithium-battery-100ah",
    name: "WISOLARS Lithium Battery 100Ah",
    brand: "WISOLARS",
    category: "Batteries",
    price: 620000,
    rating: 4.6,
    reviewCount: 12,
    inStock: false,
    stockLevel: "Out of Stock",
    images: [img, img],
    shortDescription: "Compact 100Ah lithium battery for smaller backup and solar systems.",
    description:
      "A 100Ah LiFePO4 battery suited to smaller backup power and solar systems, offering the same long cycle life and built-in protection as our larger capacity batteries in a more compact form factor.",
    specifications: [
      { label: "Capacity", value: "100Ah / 12.8V" },
      { label: "Chemistry", value: "LiFePO4" },
      { label: "Warranty", value: "5 Years" },
    ],
    features: ["100Ah / 12.8V Lithium Battery", "Built-in BMS", "5 Years Warranty"],
  },
  {
    slug: "wisolars-450w-solar-panel",
    name: "WISOLARS 450W Solar Panel",
    brand: "WISOLARS",
    category: "Solar Panels",
    price: 120000,
    rating: 4.5,
    reviewCount: 27,
    inStock: true,
    stockLevel: "In Stock",
    images: [img, img],
    shortDescription: "Reliable 450W monocrystalline solar panel for residential systems.",
    description:
      "A 450W monocrystalline solar panel offering a strong balance of efficiency and cost, ideal for standard residential solar packages.",
    specifications: [
      { label: "Rated Power", value: "450W" },
      { label: "Cell Type", value: "Monocrystalline" },
      { label: "Warranty", value: "25 Year Performance" },
    ],
    features: ["450W Monocrystalline Panel", "Tempered glass, IP68 junction box", "25 Year performance warranty"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
