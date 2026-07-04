// components/BusinessConsultingHero.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const slides = [
  {
    key: "slide1",
    image: "/areas/businessdeals.jpeg",
    title: "Strategic Business Consulting",
    description:
      "Practical advice and hands-on support to help your business plan, grow, and stay compliant.",
    buttonText: "Book a Consultation",
    buttonLink: "/contact",
  },
  {
    key: "slide2",
    image: "/areas/deals.jpeg",
    title: "Partners in Your Growth",
    description:
      "From strategy to execution, we work alongside you every step of the way.",
    buttonText: "Get Started",
    buttonLink: "/contact",
  },
];

const AUTO_ROTATE_SECONDS = 15;

export default function BusinessConsultingHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_ROTATE_SECONDS * 1000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentIndex];

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.key}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        </motion.div>
      </AnimatePresence>

      <motion.div
        key={`content-${slide.key}`}
        className="absolute inset-0 bg-black/50 flex items-center px-6 sm:px-10 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {slide.title}
          </h2>
          <p className="text-base sm:text-lg mb-6 max-w-md">{slide.description}</p>
          <Link href={slide.buttonLink} passHref>
            <Button className="bg-blue-700 text-gray-300 hover:bg-blue-600 px-6 py-3 text-sm font-medium">
              {slide.buttonText}
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Dots Indicator */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentIndex ? "bg-white w-8" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
