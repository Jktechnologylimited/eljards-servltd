"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sun, Package, MessageCircle, Wrench } from "lucide-react";

const features = [
  { key: "quality", icon: Sun, title: "Quality Solar Solutions", subtitle: "For Homes & Businesses" },
  { key: "wisolars", icon: Package, title: "WISOLARS Products", subtitle: "Premium & Reliable" },
  { key: "consult", icon: MessageCircle, title: "Expert Consultation", subtitle: "Business & Solar Experts" },
  { key: "install", icon: Wrench, title: "Installation & Support", subtitle: "Nationwide Service" },
];

export default function HomeHero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 pt-8 sm:pt-12">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="/areas/solarpanel.webp"
            alt="Solar panels on a home roof"
            className="w-full h-[420px] sm:h-[480px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex items-center px-6 sm:px-12"
          >
            <div className="max-w-lg">
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
                <span className="text-brand-dark">Power Your Home.</span>
                <br />
                <span className="text-brand-primary">Grow Your Business.</span>
              </h1>
              <p className="text-gray-600 text-base sm:text-lg mb-6 max-w-md">
                Solar solutions, quality equipment and expert consulting to power and
                grow your world.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/solutions">
                  <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
                    Explore Solutions
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto"
                  >
                    Talk to an Expert
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="absolute top-5 right-5 bg-brand-primary text-white text-xs font-semibold px-4 py-3 rounded-lg shadow-lg hidden sm:block">
            Clean Energy
            <br />
            Better Tomorrow
          </div>
        </div>

        {/* Feature strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 py-8">
          {features.map((f) => (
            <div key={f.key} className="flex items-start gap-3">
              <f.icon className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-brand-dark leading-tight">
                  {f.title}
                </p>
                <p className="text-xs text-gray-500">{f.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
