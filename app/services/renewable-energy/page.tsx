// app/services/renewable-energy/page.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sun, Zap, Leaf } from "lucide-react";
import SolarHero from "@/components/ServiceComponents/SolarHero";

const solarData = {
  headerTitle: "Renewable Energy Solutions",
  headerDescription:
    "Reliable, sustainable solar power systems designed and installed for Nigerian homes and businesses.",
  whyTitle: "Why Choose Solar?",
  whySubtitle:
    "Cut your energy costs, reduce downtime, and shrink your carbon footprint with a system built for you.",
  whyItems: [
    {
      key: "cost",
      icon: "Sun" as const,
      title: "Lower Energy Costs",
      description: "Reduce reliance on the grid and generator fuel with clean solar power.",
    },
    {
      key: "reliability",
      icon: "Zap" as const,
      title: "Reliable Power Supply",
      description: "Consistent electricity for your home or business, even during outages.",
    },
    {
      key: "sustainability",
      icon: "Leaf" as const,
      title: "Sustainable & Clean",
      description: "Reduce your carbon footprint with a renewable energy source.",
    },
    {
      key: "support",
      icon: "Sun" as const,
      title: "Expert Installation & Support",
      description: "End-to-end installation, maintenance, and after-sales support.",
    },
  ],
  ctaTitle: "Ready to Go Solar?",
  ctaDescription:
    "Get a free consultation and quote tailored to your home or business energy needs.",
  partnerLogos: [
    { key: "wisolar", src: "/logos/wisolar.png", alt: "Wi Solar" },
    { key: "wisolarroof", src: "/logos/wisolarroof.png", alt: "Wi Solar Roof" },
  ],
  ctaButtonText: "Get a Free Quote",
  ctaButtonLink: "/contact",
  faqTitle: "Frequently Asked Questions",
  faqItems: [
    {
      key: "faq1",
      question: "How long does a solar installation take?",
      answer:
        "Most residential installations are completed within a few days, depending on system size and site conditions.",
    },
    {
      key: "faq2",
      question: "Do you offer maintenance after installation?",
      answer:
        "Yes, we provide ongoing maintenance and support plans to keep your system running efficiently.",
    },
    {
      key: "faq3",
      question: "Can solar power a whole business location?",
      answer:
        "Yes, we design systems scaled to commercial energy needs, from small offices to larger facilities.",
    },
  ],
};

const IconMap = { Sun, Zap, Leaf };

export default function SolarServicePage() {
  const data = solarData;

  return (
    <>
      <SolarHero />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-gray-50">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            {data.headerTitle}
          </h1>
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            {data.headerDescription}
          </p>
        </motion.div>

        {/* Why Solar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">
            {data.whyTitle}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto text-center">
            {data.whySubtitle}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {data.whyItems.map((item) => {
              const Icon = IconMap[item.icon];
              return (
                <li key={item.key} className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
                  {Icon && <Icon className="w-6 h-6 text-blue-600 flex-shrink-0" />}
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">{item.title}</h3>
                    <p className="text-sm text-gray-700">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4">
            {data.ctaTitle}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            {data.ctaDescription}
          </p>
          <div className="flex justify-center gap-6 mb-6">
            {data.partnerLogos.map((logo) => (
              <Image
                key={logo.key}
                src={logo.src}
                alt={logo.alt}
                width={80}
                height={40}
                className="object-contain"
              />
            ))}
          </div>
          <Link href={data.ctaButtonLink} passHref>
            <Button className="bg-blue-600 text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-blue-700 transition-colors">
              {data.ctaButtonText}
            </Button>
          </Link>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6 text-center">
            {data.faqTitle}
          </h2>
          <Accordion type="single" collapsible className="w-full bg-white rounded-lg shadow-md">
            {data.faqItems.map((faq, i) => (
              <AccordionItem key={faq.key} value={`q${i + 1}`}>
                <AccordionTrigger className="text-blue-900 font-bold px-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 px-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </>
  );
}
