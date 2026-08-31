// lib/data/projects.ts
// Static project showcase data for Batch 01 (Projects page). Becomes
// DB-backed alongside the real Projects module in Build 07/08.

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: "Residential" | "Commercial" | "Industrial" | "Consulting";
  image: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "5kva-home-solar-system",
    title: "5kVA Home Solar System",
    location: "Lekki, Lagos",
    category: "Residential",
    image: "/areas/solarpanel.webp",
  },
  {
    slug: "100kw-solar-installation",
    title: "100kW Solar Installation",
    location: "Victoria Island, Lagos",
    category: "Commercial",
    image: "/areas/solarpanel.webp",
  },
  {
    slug: "250kw-solar-project",
    title: "250kW Solar Project",
    location: "Ibadan, Oyo State",
    category: "Industrial",
    image: "/areas/solarpanel.webp",
  },
  {
    slug: "business-strategy-project",
    title: "Business Strategy Project",
    location: "Lagos, Nigeria",
    category: "Consulting",
    image: "/areas/businessdeals.jpeg",
  },
];

export const PROJECT_FILTERS = ["All Projects", "Residential", "Commercial", "Industrial", "Consulting"] as const;
