"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CONSULTING_SERVICES } from "@/lib/data/consulting-services";

export default function ConsultingService() {
  return (
    <section id="our-services" className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-center text-2xl sm:text-3xl font-bold text-brand-dark mb-10">
        Our Consulting Services
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {CONSULTING_SERVICES.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-brand-primary transition-all"
          >
            <s.icon className="w-7 h-7 text-brand-primary mb-3" />
            <h3 className="text-sm font-bold text-brand-dark mb-1">{s.title}</h3>
            <p className="text-xs text-gray-500 mb-3">{s.shortDescription}</p>
            <Link
              href={`/services/business-consulting/${s.slug}`}
              className="text-xs font-semibold text-brand-primary hover:underline"
            >
              Learn More →
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-brand-dark mb-1">
            Not sure which service is right for you?
          </h3>
          <p className="text-sm text-gray-600">
            Talk to our experts. We&apos;ll understand your needs and recommend the
            best approach.
          </p>
        </div>
        <Link href="/consultation">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Talk to an Expert
          </Button>
        </Link>
      </div>
    </section>
  );
}
