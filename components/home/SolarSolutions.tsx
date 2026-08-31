"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const tabs = ["Residential", "Business", "Commercial", "Off-Grid", "Hybrid"] as const;
type Tab = (typeof tabs)[number];

const solutionsByTab: Record<Tab, { title: string; description: string; image: string; href: string }[]> = {
  Residential: [
    { title: "Home Solar Systems", description: "Reliable power for your home.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Solar Packages", description: "Pre-designed packages for every need.", image: "/areas/solarpanel.webp", href: "/products" },
    { title: "Backup Power", description: "Stay powered during outages.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Custom Solutions", description: "Tailored solar systems built for you.", image: "/areas/solarpanel.webp", href: "/contact" },
  ],
  Business: [
    { title: "Business Solar Systems", description: "Power your operations and reduce energy costs.", image: "/areas/businessdeals.jpeg", href: "/services/renewable-energy" },
    { title: "Solar Packages", description: "Pre-designed packages for every need.", image: "/areas/solarpanel.webp", href: "/products" },
    { title: "Backup Power", description: "Stay powered during outages.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Custom Solutions", description: "Tailored solar systems built for you.", image: "/areas/deals.jpeg", href: "/contact" },
  ],
  Commercial: [
    { title: "Commercial Solar Systems", description: "Scalable solar systems for large organizations.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Solar Packages", description: "Pre-designed packages for every need.", image: "/areas/solarpanel.webp", href: "/products" },
    { title: "Backup Power", description: "Stay powered during outages.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Custom Solutions", description: "Tailored solar systems built for you.", image: "/areas/businessdeals.jpeg", href: "/contact" },
  ],
  "Off-Grid": [
    { title: "Off-Grid Systems", description: "Energy independence for remote locations.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Solar Packages", description: "Pre-designed packages for every need.", image: "/areas/solarpanel.webp", href: "/products" },
    { title: "Backup Power", description: "Stay powered during outages.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Custom Solutions", description: "Tailored solar systems built for you.", image: "/areas/solarpanel.webp", href: "/contact" },
  ],
  Hybrid: [
    { title: "Hybrid Solar Systems", description: "Smart hybrid systems for maximum efficiency.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Solar Packages", description: "Pre-designed packages for every need.", image: "/areas/solarpanel.webp", href: "/products" },
    { title: "Backup Power", description: "Stay powered during outages.", image: "/areas/solarpanel.webp", href: "/services/renewable-energy" },
    { title: "Custom Solutions", description: "Tailored solar systems built for you.", image: "/areas/solarpanel.webp", href: "/contact" },
  ],
};

export default function SolarSolutions() {
  const [active, setActive] = useState<Tab>("Residential");

  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-sm font-semibold tracking-wide text-gray-500 mb-6">
          OUR SOLAR SOLUTIONS
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                active === tab
                  ? "bg-brand-primary text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-brand-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {solutionsByTab[active].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md hover:border-brand-primary transition-all group"
              >
                <img src={item.image} alt={item.title} className="w-full h-32 object-cover" />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-brand-dark mb-1 group-hover:text-brand-primary">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                  <span className="text-xs font-semibold text-brand-primary">Learn More →</span>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
