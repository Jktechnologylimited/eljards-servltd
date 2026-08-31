"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import Link from "next/link";
import { Zap, Cpu, BatteryCharging, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAssessment } from "@/components/solar/AssessmentContext";

const RECOMMENDATIONS = {
  starter: {
    name: "Starter Home 1.5KVA",
    tagline: "Ideal for small homes",
    size: "1.5KVA",
    dailyProduction: "5 kWh",
    monthlySavings: "Up to ₦45,000",
    price: "₦1,250,000",
    includes: ["4 x 450W Solar Panels", "1 x 1.5KVA Inverter", "2 x 100Ah Batteries", "Installation & Accessories", "1 Year Warranty"],
  },
  standard: {
    name: "Standard Home 3KVA",
    tagline: "Perfect for medium homes",
    size: "3KVA",
    dailyProduction: "12 kWh",
    monthlySavings: "Up to ₦85,000",
    price: "₦2,450,000",
    includes: ["6 x 450W Solar Panels", "1 x 3KVA Hybrid Inverter", "4 x 100Ah Batteries", "Installation & Accessories", "2 Year Warranty"],
  },
  premium: {
    name: "Premium Home 5KVA",
    tagline: "For larger energy needs",
    size: "5KVA",
    dailyProduction: "20 kWh",
    monthlySavings: "Up to ₦140,000",
    price: "₦4,250,000",
    includes: ["10 x 450W Solar Panels", "1 x 5KVA Hybrid Inverter", "4 x 200Ah Batteries", "Installation & Accessories", "2 Year Warranty"],
  },
} as const;

function recommend(applianceCount: number, budgetRange: string): keyof typeof RECOMMENDATIONS {
  if (budgetRange === "Under ₦1,000,000" || applianceCount <= 4) return "starter";
  if (budgetRange === "₦6,000,000+" || applianceCount >= 8) return "premium";
  return "standard";
}

export default function ResultsPage() {
  const router = useRouter();
  const { state } = useAssessment();

  useEffect(() => {
    if (!state.customerType) router.replace("/solar-assessment");
  }, [state.customerType, router]);

  const recKey = useMemo(
    () => recommend(state.appliances.length, state.budgetRange),
    [state.appliances.length, state.budgetRange]
  );
  const rec = RECOMMENDATIONS[recKey];

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-8">
        Your Recommended Solar Solution
      </h1>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="grid sm:grid-cols-2">
          <img
            src="/areas/solarpanel.webp"
            alt={rec.name}
            className="w-full h-56 sm:h-full object-cover"
          />
          <div className="p-6">
            <p className="text-xs font-semibold text-brand-primary mb-1">RECOMMENDED SYSTEM</p>
            <h2 className="text-lg font-bold text-brand-dark mb-1">{rec.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{rec.tagline}</p>

            <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
              <div>
                <p className="text-gray-400">System Size</p>
                <p className="font-semibold text-brand-dark">{rec.size}</p>
              </div>
              <div>
                <p className="text-gray-400">Daily Production</p>
                <p className="font-semibold text-brand-dark">{rec.dailyProduction}</p>
              </div>
              <div>
                <p className="text-gray-400">Backup Duration</p>
                <p className="font-semibold text-brand-dark">{state.backupDuration || "—"}</p>
              </div>
              <div>
                <p className="text-gray-400">Est. Monthly Savings</p>
                <p className="font-semibold text-brand-dark">{rec.monthlySavings}</p>
              </div>
            </div>

            <p className="text-2xl font-bold text-brand-dark mb-4">{rec.price}</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/solar-assessment/talk-to-expert" className="flex-1">
                <Button className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-semibold">
                  Request Quote
                </Button>
              </Link>
              <Link href="/solar-assessment/talk-to-expert" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-gray-300 text-brand-dark rounded-lg text-sm font-semibold"
                >
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-5">
          <p className="text-xs font-semibold tracking-wide text-gray-400 mb-3">
            WHAT&apos;S INCLUDED
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            {rec.includes.map((item) => (
              <div key={item} className="text-xs text-gray-600">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center mb-8">
        This is an estimate based on the information provided. Our experts will
        confirm details during the site assessment.
      </p>

      <div className="flex justify-center">
        <Link href="/solar-assessment">
          <Button variant="outline" className="border-gray-300 text-brand-dark rounded-lg px-6">
            Start a New Assessment
          </Button>
        </Link>
      </div>
    </div>
  );
}
