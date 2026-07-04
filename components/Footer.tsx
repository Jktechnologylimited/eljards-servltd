"use client";

import React from "react";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SubFooter from "./SubFooter";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
    },
  }),
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 px-6 sm:px-8 md:px-12">
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-gray-700"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Logo & Quick Links */}
        <motion.div variants={fadeIn} custom={0}>
          <div className="mb-4">
            <Image
              src="/logos/eljardslogo.png"
              alt="Eljards Ltd Services Logo"
              width={140}
              height={40}
              className="h-10 w-auto"
            />
          </div>
          <h4 className="text-lg font-bold text-blue-100 mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Services */}
        <motion.div variants={fadeIn} custom={1}>
          <h4 className="text-lg font-bold text-blue-100 mb-3">Our Services</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services/business-consulting" className="hover:text-white transition-colors">
                Business Consulting
              </Link>
            </li>
            <li>
              <Link href="/services/renewable-energy" className="hover:text-white transition-colors">
                Solar Energy Solutions
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Customer Support */}
        <motion.div variants={fadeIn} custom={2}>
          <h4 className="text-lg font-bold text-blue-100 mb-3">Customer Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/faq" className="hover:text-white transition-colors">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Connect With Us */}
        <motion.div variants={fadeIn} custom={3}>
          <h4 className="text-lg font-bold text-blue-100 mb-3">Connect With Us</h4>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://facebook.com/eljardsltd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Follow Eljards on Facebook"
            >
              <Facebook width={20} height={20} />
            </a>
            <a
              href="https://instagram.com/eljardsltd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Follow Eljards on Instagram"
            >
              <Instagram width={20} height={20} />
            </a>
            <a
              href="https://x.com/eljardsltd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Follow Eljards on X"
            >
              <Twitter width={20} height={20} />
            </a>
            <a
              href="https://linkedin.com/company/eljardsltd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Follow Eljards on LinkedIn"
            >
              <Linkedin width={20} height={20} />
            </a>
          </div>
          <div className="mt-4">
            <Link href="/contact" passHref>
              <Button
                className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 transition-colors"
                aria-label="Contact Eljards"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Contact Info Section */}
      <motion.div
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 py-6 divide-y md:divide-y-0 md:divide-x divide-gray-700 gap-4 md:gap-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-2 px-4">
          <Phone size={18} />
          <a href="tel:+2349138688465" className="hover:text-white transition-colors">
            +234 913 868 8465
          </a>
        </div>
        <div className="flex items-center gap-2 px-4">
          <Mail size={18} />
          <a href="mailto:info@eljardsltdservices.com.ng" className="hover:text-white transition-colors">
            info@eljardsltdservices.com.ng
          </a>
        </div>
        <div className="flex items-center gap-2 px-4">
          <MapPin size={18} />
          <span>Port Harcourt 500102, Rivers, Nigeria</span>
        </div>
      </motion.div>

      {/* Copyright */}
      <motion.div
        className="text-center text-xs text-gray-500 pb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        &copy; {new Date().getFullYear()} Eljards Ltd Services. All rights reserved.
      </motion.div>

      <SubFooter />
    </footer>
  );
};

export default Footer;