"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, ShoppingBag, Briefcase, ArrowUpRight } from "lucide-react";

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
    <section className="max-w-7xl mx-auto px-5 py-16 sm:px-6 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-primary">MADE FOR YOUR NEXT STEP</p><h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">What can we help you with?</h2></div><p className="max-w-sm text-sm leading-6 text-slate-500">From a more reliable home to a stronger business, start with what matters to you.</p></div>
      <div className="grid sm:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative border border-gray-200 bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-brand-primary/5 hover:-translate-y-1 hover:border-brand-primary/40 transition-all"
          >
            <div className="mb-8 flex items-center justify-between"><span className="rounded-2xl bg-brand-primary-light/60 p-4"><c.icon className="w-7 h-7 text-brand-primary" /></span><span className="text-xs font-semibold text-slate-400">0{i + 1}</span></div>
            <h3 className="text-lg font-bold text-brand-dark mb-2">{c.title}</h3>
            <p className="text-sm text-gray-600 mb-5">{c.description}</p>
            <Link
              href={c.href}
              className="inline-flex items-center gap-3 text-sm font-semibold text-brand-primary hover:text-brand-primary-dark transition-colors"
            >
              {c.buttonText} <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
