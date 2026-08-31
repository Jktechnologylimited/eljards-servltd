import Link from "next/link";
import { Sun, Car, Zap, Layers } from "lucide-react";

export const metadata = { title: "Solutions | Eljards Services Limited" };

const solutions = [
  {
    key: "solar",
    icon: Sun,
    title: "Solar Energy",
    description: "Reliable, sustainable solar power for homes and businesses.",
    href: "/solar-solutions",
  },
  {
    key: "ev",
    icon: Car,
    title: "Electric Vehicles",
    description: "Premium EVs for personal and commercial use.",
    href: "/solutions/electric-vehicles",
  },
  {
    key: "charging",
    icon: Zap,
    title: "EV Charging",
    description: "Charging stations and installation for home and business.",
    href: "/solutions/ev-charging",
  },
  {
    key: "solar-ev",
    icon: Layers,
    title: "Solar + EV",
    description: "A combined energy and mobility solution, built around you.",
    href: "/solutions/solar-ev",
  },
];

export default function SolutionsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-dark mb-4">Our Solutions</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Powering homes. Businesses. And the future of mobility.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {solutions.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-brand-primary transition-all group"
          >
            <s.icon className="w-8 h-8 text-brand-primary mb-4" />
            <h2 className="text-lg font-bold text-brand-dark mb-2 group-hover:text-brand-primary">
              {s.title}
            </h2>
            <p className="text-sm text-gray-600">{s.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
