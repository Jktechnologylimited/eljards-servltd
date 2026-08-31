// lib/data/solar-solutions.ts
// Shared content for the Solar Solutions hub + category detail pages
// (Batch 02 — Solar Experience). Static for now; becomes DB-backed
// once products/packages get their own tables in Build 04.

import { Home, Building2, Factory, Zap, Cpu, BatteryCharging, LucideIcon } from "lucide-react";

export interface SolarCategory {
  slug: string;
  tab: string; // label shown in the tab pills
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  heroImage: string;
  intro: string;
  features: string[];
  whatsIncluded: { label: string; icon: LucideIcon }[];
}

export const SOLAR_CATEGORIES: SolarCategory[] = [
  {
    slug: "residential",
    tab: "Residential",
    icon: Home,
    title: "Residential Solar",
    shortDescription: "Power your home and enjoy uninterrupted electricity.",
    heroImage: "/areas/solarpanel.webp",
    intro:
      "Affordable, reliable and sustainable solar solutions designed for your home.",
    features: [
      "Lower electricity bills",
      "24/7 power for your home",
      "Increase property value",
      "Environmentally friendly",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Solar Panels", icon: Zap },
      { label: "Inverter", icon: Cpu },
      { label: "Batteries", icon: BatteryCharging },
      { label: "Installation", icon: Home },
    ],
  },
  {
    slug: "business",
    tab: "Business",
    icon: Building2,
    title: "Business Solar",
    shortDescription: "Reduce operational costs and keep your business running.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "Keep operations running and cut overheads with solar systems sized for your business.",
    features: [
      "Lower operating costs",
      "Uninterrupted business continuity",
      "Improve sustainability credentials",
      "Scalable as you grow",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Solar Panels", icon: Zap },
      { label: "Inverter", icon: Cpu },
      { label: "Batteries", icon: BatteryCharging },
      { label: "Installation", icon: Building2 },
    ],
  },
  {
    slug: "commercial",
    tab: "Commercial",
    icon: Factory,
    title: "Commercial Solar",
    shortDescription: "Scalable solar systems for large organizations.",
    heroImage: "/areas/businessdeals.jpeg",
    intro:
      "Large-scale solar systems engineered for factories, warehouses and institutions.",
    features: [
      "Significant energy cost reduction",
      "Engineered for high demand loads",
      "Dedicated project management",
      "Long-term maintenance plans",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Solar Panels", icon: Zap },
      { label: "Inverter", icon: Cpu },
      { label: "Batteries", icon: BatteryCharging },
      { label: "Installation", icon: Factory },
    ],
  },
  {
    slug: "off-grid",
    tab: "Off-Grid",
    icon: Zap,
    title: "Off-Grid Solar",
    shortDescription: "Energy independence for remote locations.",
    heroImage: "/areas/solarpanel.webp",
    intro: "Complete energy independence for locations without grid access.",
    features: [
      "No dependence on the national grid",
      "Ideal for remote sites",
      "Sized to your daily load",
      "Battery storage included",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Solar Panels", icon: Zap },
      { label: "Inverter", icon: Cpu },
      { label: "Batteries", icon: BatteryCharging },
      { label: "Installation", icon: Zap },
    ],
  },
  {
    slug: "hybrid",
    tab: "Hybrid",
    icon: Cpu,
    title: "Hybrid Solar",
    shortDescription: "Smart hybrid systems for maximum efficiency.",
    heroImage: "/areas/solarpanel.webp",
    intro:
      "Combine solar, battery and grid power intelligently for maximum efficiency.",
    features: [
      "Automatic source switching",
      "Maximizes solar self-consumption",
      "Reduces generator fuel costs",
      "Smart monitoring included",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Solar Panels", icon: Zap },
      { label: "Hybrid Inverter", icon: Cpu },
      { label: "Batteries", icon: BatteryCharging },
      { label: "Installation", icon: Cpu },
    ],
  },
  {
    slug: "backup-power",
    tab: "Backup Power",
    icon: BatteryCharging,
    title: "Backup Power",
    shortDescription: "Stay powered during outages with reliable backup.",
    heroImage: "/areas/solarpanel.webp",
    intro: "Stay powered through outages with a reliable backup power system.",
    features: [
      "Seamless power during outages",
      "Quiet, fuel-free operation",
      "Sized to your critical loads",
      "Expandable battery capacity",
      "Expert installation & support",
    ],
    whatsIncluded: [
      { label: "Batteries", icon: BatteryCharging },
      { label: "Inverter", icon: Cpu },
      { label: "Transfer Switch", icon: Zap },
      { label: "Installation", icon: BatteryCharging },
    ],
  },
];

export function getSolarCategory(slug: string): SolarCategory | undefined {
  return SOLAR_CATEGORIES.find((c) => c.slug === slug);
}
