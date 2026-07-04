// components/ConsultingService.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Briefcase } from "lucide-react";

const consultingData = {
  headerTitle: "Business Consulting Services",
  headerDescription:
    "Practical, results-driven consulting to help your business plan smarter, operate efficiently, and grow sustainably.",
  deliverTitle: "What We Deliver",
  deliverItems: [
    {
      key: "strategy",
      title: "Business Strategy",
      description: "Clear, actionable growth strategies tailored to your market and goals.",
    },
    {
      key: "compliance",
      title: "Regulatory Compliance",
      description: "Guidance to keep your business compliant with relevant regulations.",
    },
    {
      key: "operations",
      title: "Operational Efficiency",
      description: "Streamlined processes that cut costs and boost productivity.",
    },
  ],
  ctaTitle: "Ready to Grow Your Business?",
  ctaDescription:
    "Book a consultation with our team and get a tailored plan for your business.",
  ctaButtonText: "Book a Consultation",
  ctaButtonLink: "/contact",
  faqTitle: "Frequently Asked Questions",
  faqItems: [
    {
      key: "faq1",
      question: "What industries do you consult for?",
      answer:
        "We work across retail, logistics, energy, and general SME sectors across Nigeria.",
    },
    {
      key: "faq2",
      question: "How long does a typical engagement take?",
      answer:
        "Engagements range from a single strategy session to multi-month advisory support, depending on your needs.",
    },
    {
      key: "faq3",
      question: "Do you offer ongoing support after the initial consultation?",
      answer:
        "Yes, we offer retainer-based ongoing advisory support for businesses that need continued guidance.",
    },
  ],
};

export default function ConsultingService() {
  const data = consultingData;

  return (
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

      {/* What We Deliver */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">
          {data.deliverTitle}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {data.deliverItems.map((item) => (
            <li key={item.key} className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
              <Briefcase className="w-6 h-6 text-blue-600 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-blue-900">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            </li>
          ))}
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
          {data.faqItems.map((faq, index) => (
            <AccordionItem key={faq.key} value={`q${index + 1}`}>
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
  );
}
