"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    key: "t1",
    quote:
      "Eljards delivered an amazing solar solution for our business. Professional team, quality equipment and excellent support!",
    name: "John Doe",
    role: "Managing Director, Example Ltd.",
  },
  {
    key: "t2",
    quote:
      "Our solar installation has cut our energy costs dramatically. The Eljards team was knowledgeable and efficient throughout.",
    name: "Chidinma Eze",
    role: "Facilities Manager, Greenview Estates",
  },
  {
    key: "t3",
    quote:
      "From consultation to installation, everything was seamless. Highly recommend Eljards for any home or business solar project.",
    name: "Tunde Bakare",
    role: "CEO, Nova Retail Group",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }
  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-14">
      <div className="flex items-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="flex-shrink-0 w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={t.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 text-center"
          >
            <div className="flex justify-center gap-1 mb-4 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-lg text-gray-700 italic mb-4">&quot;{t.quote}&quot;</p>
            <p className="text-sm font-semibold text-brand-dark">
              — {t.name}, {t.role}
            </p>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={next}
          aria-label="Next testimonial"
          className="flex-shrink-0 w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
