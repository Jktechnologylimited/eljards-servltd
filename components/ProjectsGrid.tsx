"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PROJECTS, PROJECT_FILTERS } from "@/lib/data/projects";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All Projects");

  const visible =
    filter === "All Projects" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-3">Our Projects</h1>
        <p className="text-gray-600 max-w-xl">
          Explore some of our completed solar installations and consulting
          projects.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f
                ? "bg-brand-primary text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-brand-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid sm:grid-cols-2 gap-6 mb-12"
        >
          {visible.map((p) => (
            <div
              key={p.slug}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <img src={p.image} alt={p.title} className="w-full h-52 object-cover" />
                <span className="absolute top-3 left-3 bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h2 className="text-lg font-bold text-brand-dark mb-1">{p.title}</h2>
                <p className="text-sm text-gray-500 mb-3">{p.location}</p>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-brand-primary hover:underline"
                >
                  View Project →
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="bg-brand-primary rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white text-lg font-bold mb-1">Have a project in mind?</h3>
          <p className="text-white/80 text-sm">Let&apos;s build something great together.</p>
        </div>
        <Link href="/contact" className="flex-shrink-0">
          <Button className="bg-white text-brand-primary-dark hover:bg-gray-100 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Start Your Project
          </Button>
        </Link>
      </div>
    </div>
  );
}
