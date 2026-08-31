"use client";

import Link from "next/link";
import { useState } from "react";
import { Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

const columns = [
  {
    title: "SOLAR",
    links: [
      { label: "Solar Solutions", href: "/services/renewable-energy" },
      { label: "Solar Packages", href: "/products" },
      { label: "Solar Assessment", href: "/services/renewable-energy" },
      { label: "Installation", href: "/services/renewable-energy" },
      { label: "Maintenance", href: "/services/renewable-energy" },
    ],
  },
  {
    title: "PRODUCTS",
    links: [
      { label: "Solar Panels", href: "/products" },
      { label: "Inverters", href: "/products" },
      { label: "Batteries", href: "/products" },
      { label: "Machines", href: "/products" },
      { label: "Accessories", href: "/products" },
    ],
  },
  {
    title: "CONSULTING",
    links: [
      { label: "Business Strategy", href: "/services/business-consulting" },
      { label: "Operations", href: "/services/business-consulting" },
      { label: "Growth Advisory", href: "/services/business-consulting" },
      { label: "Management", href: "/services/business-consulting" },
      { label: "More Services", href: "/services" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Careers", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Help Center", href: "/faq" },
      { label: "Support Tickets", href: "/contact" },
      { label: "Warranty", href: "/faq" },
      { label: "Returns", href: "/faq" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-brand-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <img src="/logos/eljardslogo.png" alt="Eljards logo" className="h-10 w-auto" />
              <span className="text-white font-bold text-lg">
                Eljards <span className="block text-xs font-normal text-gray-400">Services Limited</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs">
              Powering homes. Empowering businesses. Building a sustainable future.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold tracking-wide text-gray-400 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h4 className="text-white font-semibold mb-1">Subscribe to our Newsletter</h4>
            <p className="text-sm text-gray-400">
              Get updates on news, products and offers.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 sm:w-64 px-4 py-2 rounded-md bg-white/5 border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-md px-5 whitespace-nowrap">
              {subscribed ? "Subscribed" : "Subscribe"}
            </Button>
          </form>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Eljards Services Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="YouTube" className="text-gray-400 hover:text-white">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
