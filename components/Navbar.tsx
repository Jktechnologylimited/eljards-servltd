"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logos/eljardslogo.png"
            alt="Eljards logo"
            className="h-12 w-auto object-contain"
          />
          <span className="text-xl font-bold text-blue-900 hidden sm:inline">
            Eljards
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-gray-800"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Desktop Nav Items (centered) */}
        <div className="hidden md:flex flex-1 justify-center">
          <NavItems />
        </div>

        {/* Right-side CTA and Admin Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/admin"
            className="px-4 py-2 text-sm font-medium text-blue-900 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
          >
            Admin
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-4 border-t">
          <NavItems isMobile />
          <div className="mt-4 flex flex-col gap-3">
            <Link
              href="/admin"
              className="px-4 py-2 text-sm font-medium text-blue-900 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors text-center"
            >
              Admin
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors text-center"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavItems({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <ul
      className={`flex ${
        isMobile ? "flex-col gap-4 py-4" : "flex-row gap-8"
      } font-medium text-gray-800 text-sm items-center`}
    >
      <li>
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
      </li>
      <li>
        <Link href="/about" className="hover:text-blue-600 transition-colors">
          About
        </Link>
      </li>
      <Dropdown
        title="Services"
        items={[
          {
            label: "Business Consulting",
            href: "/services/business-consulting",
          },
          { label: "Renewable Energy", href: "/services/renewable-energy" },
        ]}
        isMobile={isMobile}
      />
      <li>
        <Link href="/testimonials" className="hover:text-blue-600 transition-colors">
          Testimonials
        </Link>
      </li>
      <li>
        <Link href="/contact" className="hover:text-blue-600 transition-colors">
          Contact
        </Link>
      </li>
    </ul>
  );
}

function Dropdown({
  title,
  items,
  isMobile = false,
}: {
  title: string;
  items: { label: string; href: string }[];
  isMobile?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li
      className={`relative ${isMobile ? "" : "group"} cursor-pointer`}
      onMouseEnter={() => !isMobile && setOpen(true)}
      onMouseLeave={() => !isMobile && setOpen(false)}
    >
      <span
        onClick={() => isMobile && setOpen((prev) => !prev)}
        className="flex items-center gap-1 hover:text-blue-600 transition-colors"
        role="button"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {title} <span className="text-xs">▾</span>
      </span>

      <ul
        className={`${
          open ? "block" : "hidden"
        } ${isMobile ? "ml-4 mt-2 relative" : "absolute mt-2 bg-white border rounded-md shadow-md md:min-w-[200px] z-50"}`}
      >
        {items.map((item) => (
          <li key={item.href} className="hover:bg-blue-50 px-4 py-2 text-sm">
            <Link href={item.href} className="block text-gray-800 hover:text-blue-600">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}