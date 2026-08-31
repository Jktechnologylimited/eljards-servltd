"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Wrench, ClipboardCheck, Settings, Headphones, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    key: "installation",
    icon: Sun,
    title: "Solar Installation",
    description: "Professional installation of solar systems for homes and businesses.",
    href: "/services/renewable-energy",
  },
  {
    key: "maintenance",
    icon: Wrench,
    title: "Solar Maintenance",
    description: "Keep your solar system running at peak performance.",
    href: "/services/renewable-energy",
  },
  {
    key: "assessment",
    icon: ClipboardCheck,
    title: "Solar Assessment",
    description: "We assess your energy needs and recommend the best solution.",
    href: "/solar-assessment",
  },
  {
    key: "design",
    icon: Settings,
    title: "System Design",
    description: "Custom solar system design for maximum efficiency.",
    href: "/services/renewable-energy",
  },
  {
    key: "support",
    icon: Headphones,
    title: "Technical Support",
    description: "Expert technical support and after-sales assistance.",
    href: "/solar-assessment/talk-to-expert",
  },
  {
    key: "other",
    icon: MoreHorizontal,
    title: "Other Services",
    description: "Additional services tailored to your specific needs.",
    href: "/contact",
  },
];

export default function ServicesComponent() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="grid md:grid-cols-2 gap-10 items-center mb-14">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            Our Services
          </h1>
          <p className="text-gray-600">
            Comprehensive solar and business solutions delivered by experts you can
            trust.
          </p>
        </div>
        <img
          src="/team/download.jpeg"
          alt="Eljards technician at work"
          className="rounded-xl w-full h-64 object-cover"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((s, i) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-brand-primary transition-all"
          >
            <s.icon className="w-8 h-8 text-brand-primary mb-4" />
            <h2 className="text-lg font-bold text-brand-dark mb-2">{s.title}</h2>
            <p className="text-sm text-gray-600 mb-4">{s.description}</p>
            <Link href={s.href} className="text-sm font-semibold text-brand-primary hover:underline">
              Learn More →
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-brand-dark mb-1">
            Need a service not listed?
          </h3>
          <p className="text-sm text-gray-600">
            Talk to our team, we&apos;re here to help.
          </p>
        </div>
        <Link href="/contact">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Talk to Our Team →
          </Button>
        </Link>
      </div>
    </div>
  );
}
