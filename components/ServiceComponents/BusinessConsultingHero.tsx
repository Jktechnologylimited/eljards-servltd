"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Lightbulb, BarChart3, Headphones } from "lucide-react";

const features = [
  { key: "experts", icon: Users, title: "Expert Consultants", subtitle: "Industry professionals with proven expertise" },
  { key: "tailored", icon: Lightbulb, title: "Tailored Solutions", subtitle: "Custom strategies aligned with your goals" },
  { key: "impact", icon: BarChart3, title: "Measurable Impact", subtitle: "Data-driven approach for real business results" },
  { key: "support", icon: Headphones, title: "End-to-End Support", subtitle: "From strategy to execution and beyond" },
];

export default function BusinessConsultingHero() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-12 pb-8">
      <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            Business Consulting <span className="text-brand-primary">That Drives Growth</span>
          </h1>
          <p className="text-gray-600 mb-6 max-w-md">
            Strategic insights. Practical solutions. Measurable results. We help
            businesses grow, optimize operations, and achieve long-term success.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/consultation">
              <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
                Request a Consultation
              </Button>
            </Link>
            <a href="#our-services">
              <Button variant="outline" className="border-gray-300 text-brand-dark rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
                View Our Services
              </Button>
            </a>
          </div>
        </motion.div>
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          src="/areas/businessdeals.jpeg"
          alt="Business consulting session"
          className="rounded-xl w-full h-72 object-cover"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.key} className="flex items-start gap-3">
            <f.icon className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-brand-dark leading-tight">{f.title}</p>
              <p className="text-xs text-gray-500">{f.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
