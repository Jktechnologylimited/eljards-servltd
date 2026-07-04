"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Slide = {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  link: string;
  video?: string;
  image?: string;
};

const slides: Slide[] = [
  {
    id: "automobile",
    title: "Quality Automobiles, Trusted Service",
    description:
      "From sourcing to after-sales support, Eljards makes buying and maintaining your vehicle simple and stress-free.",
    buttonText: "Explore Automobile Services",
    link: "/services",
    video: "/videos/eljards-hero-cars.mp4",
  },
  {
    id: "solar",
    title: "Power Your Home & Business with Solar",
    description:
      "Reliable, sustainable solar energy solutions designed for Nigerian homes and businesses.",
    buttonText: "Explore Solar Solutions",
    link: "/services/renewable-energy",
    video: "/videos/eljards-hero-solar.mp4",
  },
  {
    id: "consulting",
    title: "Expert Business Consulting",
    description:
      "Strategic guidance to help your business grow smarter, stay compliant, and scale sustainably.",
    buttonText: "Explore Business Consulting",
    link: "/services/business-consulting",
    image: "/areas/businessdeals.jpeg",
  },
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!paused && slides.length > 1) {
      ref.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), 8000);
    }
    return () => {
      if (ref.current) clearInterval(ref.current);
    };
  }, [paused]);

  return (
    <div
      className="relative w-full h-[80vh] md:h-screen overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: i === idx ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {s.video ? (
            <video
              src={s.video}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : s.image ? (
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700" />
          )}

          <div className="absolute inset-0 bg-black/60 flex items-center justify-center px-4 sm:px-6 md:px-10 text-white">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {s.title}
              </h2>
              <p className="text-base sm:text-lg md:text-xl mb-6 max-w-md">
                {s.description}
              </p>
              <Link href={s.link}>
                <Button className="bg-blue-600 text-white rounded-lg px-6 py-3 text-sm md:text-base font-medium hover:bg-blue-700 transition-colors">
                  {s.buttonText}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === idx ? "bg-blue-600" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
