// components/About.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const aboutData = {
  image: "/team/eljardsboss.png",
  title: "About Eljards",
  description:
    "Born from the need to solve real challenges, Eljards empowers Nigerian homes and businesses with reliable solar energy, quality automobiles, and expert consulting. We provide tools to move you forward—smarter, sustainable, and built for progress.",
  highlights: [
    { key: "years", number: "4+", label: "Years of Excellence" },
    { key: "customers", number: "100+", label: "Satisfied Customers" },
    { key: "reach", number: "Nationwide", label: "Service Delivery" },
  ],
  primaryButtonText: "Contact Us",
  primaryButtonLink: "/contact",
  secondaryButtonText: "Learn More",
  secondaryButtonLink: "/about",
};

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-gray-50 p-6 sm:p-8 md:p-12 rounded-lg max-w-6xl mx-auto mt-10 md:mt-16"
    >
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <Image
            src={aboutData.image}
            alt="Eljards Team"
            width={400}
            height={400}
            className="rounded-lg shadow-md object-cover w-full h-auto"
          />
        </motion.div>

        {/* Right Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-roboto font-bold text-blue-900 mb-3">
            {aboutData.title}
          </h2>
          <p className="text-base sm:text-lg font-inter text-gray-600 mb-6 max-w-md mx-auto md:mx-0">
            {aboutData.description}
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left mt-6 mb-8">
            {aboutData.highlights.map((h) => (
              <div key={h.key} className="bg-white shadow-sm rounded-lg p-4">
                <h4 className="text-xl font-roboto font-semibold text-blue-900">
                  {h.number}
                </h4>
                <p className="text-sm font-inter text-gray-600">{h.label}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href={aboutData.primaryButtonLink} passHref>
              <Button className="bg-blue-600 text-white rounded-lg px-6 py-3 text-sm font-inter font-medium hover:bg-blue-700 transition-colors">
                {aboutData.primaryButtonText}
              </Button>
            </Link>
            <Link href={aboutData.secondaryButtonLink} passHref>
              <Button className="border bg-white border-blue-600 text-blue-900 rounded-lg px-6 py-3 text-sm font-inter font-medium hover:bg-blue-50 transition-colors">
                {aboutData.secondaryButtonText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
