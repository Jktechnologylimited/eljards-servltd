"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageSquare, Lightbulb, Rocket, Users, Package, ShieldCheck, TrendingUp } from "lucide-react";

const steps = [
  { key: "1", number: 1, icon: MessageSquare, title: "Tell Us Your Needs", description: "Share your requirements with our experts." },
  { key: "2", number: 2, icon: Lightbulb, title: "Get a Solution", description: "We provide the best solution for you." },
  { key: "3", number: 3, icon: Rocket, title: "Let's Get Started", description: "We'll handle the rest and deliver results." },
];

const whyItems = [
  { key: "team", icon: Users, label: "Expert Team" },
  { key: "quality", icon: Package, label: "Quality Solutions" },
  { key: "support", icon: ShieldCheck, label: "Reliable Support" },
  { key: "results", icon: TrendingUp, label: "Proven Results" },
];

export default function GetStartedCTA() {
  return (
    <section className="bg-brand-primary py-16">
      <div className="max-w-5xl mx-auto px-4 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-3"
        >
          Ready to Get Started?
        </motion.h2>
        <p className="text-white/80 max-w-xl mx-auto mb-12">
          Take the first step towards energy independence and business growth.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mb-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-white/60 mb-1">STEP {s.number}</p>
              <h3 className="font-bold mb-1">{s.title}</h3>
              <p className="text-sm text-white/70">{s.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
          <Link href="/solar-assessment">
            <Button className="bg-white text-brand-primary-dark hover:bg-gray-100 rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto">
              Get Solar Advice
            </Button>
          </Link>
          <Link href="/services/business-consulting">
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10 rounded-lg px-6 py-3 text-sm font-semibold w-full sm:w-auto bg-transparent"
            >
              Request Consultation
            </Button>
          </Link>
        </div>

        <p className="text-xs font-semibold tracking-wide text-white/60 mb-6">
          WHY START WITH ELJARDS?
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {whyItems.map((w) => (
            <div key={w.key} className="flex flex-col items-center gap-2">
              <w.icon className="w-5 h-5 text-white/90" />
              <span className="text-xs text-white/80">{w.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
