import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SOLAR_CATEGORIES } from "@/lib/data/solar-solutions";

export const metadata: Metadata = {
  title: "Solar Solutions | Eljards Services Limited",
  description:
    "Reliable, efficient and affordable solar solutions for homes, businesses and industries.",
};

export default function SolarSolutionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-3">
          Solar Solutions
        </h1>
        <p className="text-gray-600 max-w-xl">
          Reliable, efficient and affordable solar solutions for homes, businesses
          and industries.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {SOLAR_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/solar-solutions/${cat.slug}`}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-brand-primary transition-all group"
          >
            <cat.icon className="w-8 h-8 text-brand-primary mb-4" />
            <h2 className="text-lg font-bold text-brand-dark mb-2 group-hover:text-brand-primary">
              {cat.title}
            </h2>
            <p className="text-sm text-gray-600 mb-3">{cat.shortDescription}</p>
            <span className="text-xs font-semibold text-brand-primary">Learn More →</span>
          </Link>
        ))}
      </div>

      <div className="bg-brand-primary rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white text-lg font-bold mb-1">
            Not sure which solution is right for you?
          </h3>
          <p className="text-white/80 text-sm">
            Take our Solar Assessment and get a personalized recommendation.
          </p>
        </div>
        <Link href="/solar-assessment" className="flex-shrink-0">
          <Button className="bg-white text-brand-primary-dark hover:bg-gray-100 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Start Assessment <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
