// components/ComingSoon.tsx
// Shared placeholder for IA destinations that exist in the navigation
// (per the EV/UI Redesign) but whose full experience hasn't been built
// yet — that's later builds (04 Products & Commerce, 05 Solar/EV
// Assessment). Keeps every nav link real instead of 404ing, without
// pretending the feature is finished.

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Construction } from "lucide-react";

export default function ComingSoon({
  eyebrow,
  title,
  description,
  build,
}: {
  eyebrow: string;
  title: string;
  description: string;
  build?: string;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 sm:py-28 text-center">
      <div className="inline-flex items-center gap-2 bg-brand-primary-light text-brand-primary-dark text-xs font-semibold px-3 py-1 rounded-full mb-4">
        <Construction className="w-3.5 h-3.5" />
        {eyebrow}
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">{title}</h1>
      <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto">
        {description}
      </p>
      {build && (
        <p className="text-xs text-gray-400 mb-8">Planned for {build}.</p>
      )}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/contact">
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 py-3 text-sm font-medium">
            Talk to Our Team <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
        <Link href="/">
          <Button
            variant="outline"
            className="border-brand-primary text-brand-primary-dark rounded-lg px-6 py-3 text-sm font-medium"
          >
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
