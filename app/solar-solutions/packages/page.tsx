import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Solar Packages | Eljards Services Limited",
  description: "Choose from our carefully designed solar packages.",
};

const packages = [
  {
    key: "starter",
    name: "Starter Home",
    size: "1.5KVA",
    tagline: "Ideal for small homes",
    price: "₦1,250,000",
    popular: false,
    specs: [
      { label: "System Size", value: "1.5KVA" },
    ],
    includes: [
      "4 x 450W Solar Panels",
      "1 x 1.5KVA Inverter",
      "2 x 100Ah Batteries",
      "Installation & Accessories",
      "1 Year Warranty",
    ],
  },
  {
    key: "standard",
    name: "Standard Home",
    size: "3KVA",
    tagline: "Perfect for medium homes",
    price: "₦2,450,000",
    popular: true,
    specs: [
      { label: "System Size", value: "3KVA" },
    ],
    includes: [
      "6 x 450W Solar Panels",
      "1 x 3KVA Hybrid Inverter",
      "4 x 100Ah Batteries",
      "Installation & Accessories",
      "2 Year Warranty",
    ],
  },
  {
    key: "premium",
    name: "Premium Home",
    size: "5KVA",
    tagline: "For larger energy needs",
    price: "₦4,250,000",
    popular: false,
    specs: [
      { label: "System Size", value: "5KVA" },
    ],
    includes: [
      "10 x 450W Solar Panels",
      "1 x 5KVA Hybrid Inverter",
      "4 x 200Ah Batteries",
      "Installation & Accessories",
      "2 Year Warranty",
    ],
  },
];

export default function SolarPackagesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-3">
          Solar Packages
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Choose from our carefully designed solar packages that suit your energy
          needs and budget.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {packages.map((pkg) => (
          <div
            key={pkg.key}
            className={`relative bg-white rounded-xl border p-6 flex flex-col ${
              pkg.popular
                ? "border-brand-primary shadow-lg ring-1 ring-brand-primary"
                : "border-gray-200"
            }`}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                MOST POPULAR
              </span>
            )}
            <h2 className="text-lg font-bold text-brand-dark mb-1">{pkg.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{pkg.tagline}</p>
            <p className="text-3xl font-bold text-brand-dark mb-1">{pkg.price}</p>
            <p className="text-xs text-gray-500 mb-6">
              System Size <span className="font-medium text-gray-700">{pkg.size}</span>
            </p>
            <ul className="space-y-2 mb-8 flex-1">
              {pkg.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/solar-assessment/talk-to-expert">
              <Button
                className={`w-full rounded-lg text-sm font-semibold ${
                  pkg.popular
                    ? "bg-brand-primary hover:bg-brand-primary-dark text-white"
                    : "bg-white border border-gray-300 text-brand-dark hover:bg-gray-50"
                }`}
              >
                View Details
              </Button>
            </Link>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-brand-dark mb-1">
            Need a custom solution?
          </h3>
          <p className="text-sm text-gray-600">
            We&apos;ll design a solar system that fits your exact needs.
          </p>
        </div>
        <Link href="/solar-assessment/talk-to-expert">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Request Custom Quote
          </Button>
        </Link>
      </div>
    </div>
  );
}
