// components/Welcome.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const welcomeData = {
  logo: "/logos/eljardslogo.png",
  title: "Welcome to Eljards Ltd Services",
  description:
    "Your trusted partner for quality automobiles, sustainable solar energy, and expert business consulting — all under one roof.",
  dashColor: "#2563eb",
  partnerLogos: [
    { key: "wisolar", src: "/logos/wisolar.png", alt: "Wi Solar" },
    { key: "wisolarroof", src: "/logos/wisolarroof.png", alt: "Wi Solar Roof" },
  ],
  primaryButtonText: "Our Services",
  primaryButtonLink: "/services",
  secondaryButtonText: "Contact Us",
  secondaryButtonLink: "/contact",
};

export default function Welcome() {
  const data = welcomeData;

  return (
    <div className="flex flex-col items-center text-center p-6 sm:p-8 md:p-12 bg-gray-50">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <Image
          src={data.logo}
          alt="Eljards Ltd Services Logo"
          width={120}
          height={120}
          className="h-20 w-auto md:h-24"
        />
      </motion.div>

      {/* Header */}
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 mt-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {data.title}
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-base sm:text-lg md:text-xl text-gray-600 mt-4 max-w-2xl"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
      >
        {data.description}
      </motion.p>

      {/* Dash */}
      <motion.div
        className="w-20 h-1 my-6"
        style={{ backgroundColor: data.dashColor }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
      />

      {/* Partner Logos */}
      {data.partnerLogos.length > 0 && (
        <motion.div
          className="flex gap-6 mt-6 items-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          {data.partnerLogos.map((logo) => (
            <Image
              key={logo.key}
              src={logo.src}
              alt={logo.alt}
              width={80}
              height={80}
              className="h-10 w-auto"
            />
          ))}
        </motion.div>
      )}

      {/* CTAs */}
      <motion.div
        className="mt-8 flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <Link href={data.primaryButtonLink} passHref>
          <Button className="bg-blue-600 text-white rounded-lg px-6 py-3 text-sm md:text-base font-medium hover:bg-blue-700 transition-colors">
            {data.primaryButtonText}
          </Button>
        </Link>

        <Link href={data.secondaryButtonLink} passHref>
          <Button className="bg-white border border-blue-600 text-blue-900 rounded-lg px-6 py-3 text-sm md:text-base font-medium hover:bg-blue-50 transition-colors">
            {data.secondaryButtonText}
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
