"use client";

import React from "react";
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
import SolarHero from "./ServiceComponents/SolarHero";

const RenewableEnergy = () => {
  return (
    <>
      <SolarHero />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 bg-gray-50">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            Power Your Future with Solar Energy
          </h1>
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            Tired of unreliable power and rising bills? Partnering with Wisolar, Eljards delivers affordable solar solutions with flexible financing, bringing energy independence to Nigerian homes and businesses.
          </p>
        </motion.div>

        

        {/* Why Solar Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">
            Why Choose Solar with Eljards?
          </h2>
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto text-center">
            Solar isn’t just about power—it’s about peace of mind. Save on bills, reduce your carbon footprint, and enjoy reliable energy without the noise of generators.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <li className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
              <Sun className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-lg font-bold text-blue-900">Free Energy Audit</h3>
                <p className="text-sm text-gray-700">Detailed site assessment to optimize your solar setup.</p>
              </div>
            </li>
            <li className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
              <Zap className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-lg font-bold text-blue-900">Seamless Installation</h3>
                <p className="text-sm text-gray-700">Expert setup with certified equipment and warranties.</p>
              </div>
            </li>
            <li className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
              <Leaf className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-lg font-bold text-blue-900">Flexible Financing</h3>
                <p className="text-sm text-gray-700">Affordable plans to make solar accessible.</p>
              </div>
            </li>
            <li className="bg-white p-4 rounded-lg shadow-sm flex items-start gap-3">
              <Sun className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="text-lg font-bold text-blue-900">Incentive Guidance</h3>
                <p className="text-sm text-gray-700">Navigate rebates and tax credits with our support.</p>
              </div>
            </li>
          </ul>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4">
            Join the Solar Movement
          </h2>
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            No noise, no stress—just reliable, sustainable energy. Partner with Eljards and Wisolar to light up your future.
          </p>
          <div className="flex justify-center gap-4 mb-6">
            <Image
              src="/logos/wisolar.png"
              alt="Wisolar Partner Logo"
              width={80}
              height={40}
              className="object-contain"
            />
            <Image
              src="/logos/eljardslogo.png"
              alt="Eljards Ltd Services Logo"
              width={80}
              height={40}
              className="object-contain"
            />
          </div>
          <Link href="/contact" passHref>
            <Button
              className="bg-blue-600 text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-blue-700 transition-colors"
              aria-label="Get Started with Eljards Solar Solutions"
            >
              Get Started
            </Button>
          </Link>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full bg-white rounded-lg shadow-md">
            <AccordionItem value="q1">
              <AccordionTrigger className="text-blue-900 font-bold px-4">
                How do solar panels work?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 px-4">
                Solar panels use photovoltaic cells to convert sunlight into electricity, powering your home or business efficiently.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger className="text-blue-900 font-bold px-4">
                What is the lifespan of a solar system?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 px-4">
                Solar panels typically come with a 25-year warranty and can produce electricity for over 30 years with minimal efficiency loss.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger className="text-blue-900 font-bold px-4">
                Do I need batteries for solar power?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 px-4">
                Batteries are optional. Grid-tied systems feed excess energy to the grid, while batteries provide backup during outages.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger className="text-blue-900 font-bold px-4">
                How much can I save on electricity bills?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 px-4">
                Savings vary, but most homeowners reduce bills by 50–90% depending on system size and sunlight exposure.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger className="text-blue-900 font-bold px-4">
                Are there incentives or rebates available?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 px-4">
                Yes, we guide you through tax credits, rebates, and net-metering programs to lower costs and maximize savings.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </>
  );
};

export default RenewableEnergy;