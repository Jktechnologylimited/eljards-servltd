"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, ShoppingBag, Briefcase } from "lucide-react";

const cards = [
  {
    key: "solar",
    icon: Sun,
    title: "I Need Solar",
    description: "Find the right solar solution for your home or business.",
    buttonText: "Get Solar Advice",
    href: "/solar-assessment",
  },
  {
    key: "buy",
    icon: ShoppingBag,
    title: "I Want To Buy",
    description: "Shop WISOLARS packages, equipment and machines.",
    buttonText: "Shop Now",
    href: "/products",
  },
  {
    key: "business",
    icon: Briefcase,
    title: "I Need Business Help",
    description: "Get expert advice to grow and manage your business.",
    buttonText: "Consult With Us",
    href: "/services/business-consulting",
  },
];

export default function WhatCanWeHelp() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <h2 className="text-center text-sm font-semibold tracking-wide text-gray-500 mb-8">
        WHAT CAN WE HELP YOU WITH?
      </h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-brand-primary transition-all"
          >
            <c.icon className="w-8 h-8 text-brand-primary mb-4" />
            <h3 className="text-lg font-bold text-brand-dark mb-2">{c.title}</h3>
            <p className="text-sm text-gray-600 mb-5">{c.description}</p>
            <Link
              href={c.href}
              className="inline-block text-sm font-semibold text-white bg-brand-dark rounded-md px-4 py-2 hover:bg-brand-primary transition-colors"
            >
              {c.buttonText}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
