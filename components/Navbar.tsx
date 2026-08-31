"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/commerce/CartContext";

function CartIcon() {
  const { itemCount } = useCart();
  return (
    <Link href="/cart" className="relative p-2 text-brand-dark hover:text-brand-primary transition-colors" aria-label="Cart">
      <ShoppingCart className="w-5 h-5" />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
          {itemCount > 9 ? "9+" : itemCount}
        </span>
      )}
    </Link>
  );
}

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
          <span className="text-xl font-bold text-brand-dark hidden sm:inline">
            Eljards
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <CartIcon />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-gray-800 p-2"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Nav Items (centered) */}
        <div className="hidden md:flex flex-1 justify-center">
          <NavItems />
        </div>

        {/* Right-side CTAs (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <CartIcon />
          <Link
            href="/portal"
            className="px-4 py-2 text-sm font-medium text-brand-dark border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            My Account
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-primary-dark transition-colors"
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
              href="/portal"
              className="px-4 py-2 text-sm font-medium text-brand-dark border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-center"
            >
              My Account
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-brand-primary-dark transition-colors text-center"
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
        isMobile ? "flex-col gap-4 py-4" : "flex-row gap-7"
      } font-medium text-gray-800 text-sm items-center`}
    >
      <li>
        <Link href="/" className="hover:text-brand-primary transition-colors">
          Home
        </Link>
      </li>

      <Dropdown
        title="Solutions"
        items={[
          { label: "Solar Energy", href: "/solar-solutions" },
          { label: "Solar Packages", href: "/solar-solutions/packages" },
          { label: "Electric Vehicles", href: "/solutions/electric-vehicles" },
          { label: "EV Charging", href: "/solutions/ev-charging" },
          { label: "Solar + EV", href: "/solutions/solar-ev" },
        ]}
        isMobile={isMobile}
      />

      <li>
        <Link href="/products" className="hover:text-brand-primary transition-colors">
          Products
        </Link>
      </li>

      <Dropdown
        title="Services"
        items={[
          { label: "Solar Installation", href: "/services/renewable-energy" },
          { label: "Business Consulting", href: "/services/business-consulting" },
          { label: "Request Consultation", href: "/consultation" },
        ]}
        isMobile={isMobile}
      />

      <li>
        <Link href="/about" className="hover:text-brand-primary transition-colors">
          About
        </Link>
      </li>
      <li>
        <Link href="/projects" className="hover:text-brand-primary transition-colors">
          Projects
        </Link>
      </li>
      <li>
        <Link href="/testimonials" className="hover:text-brand-primary transition-colors">
          Testimonials
        </Link>
      </li>
      <li>
        <Link href="/blog" className="hover:text-brand-primary transition-colors">
          Blog
        </Link>
      </li>
      <li>
        <Link href="/contact" className="hover:text-brand-primary transition-colors">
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
        className="flex items-center gap-1 hover:text-brand-primary transition-colors"
        role="button"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {title} <ChevronDown className="w-3.5 h-3.5" />
      </span>

      <ul
        className={`${open ? "block" : "hidden"} ${
          isMobile
            ? "ml-4 mt-2 relative"
            : "absolute mt-2 bg-white border rounded-md shadow-md md:min-w-[200px] z-50"
        }`}
      >
        {items.map((item) => (
          <li key={item.href} className="hover:bg-brand-primary-light px-4 py-2 text-sm">
            <Link href={item.href} className="block text-gray-800 hover:text-brand-primary">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
