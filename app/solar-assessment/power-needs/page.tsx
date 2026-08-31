"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Lightbulb,
  Fan,
  Tv,
  Refrigerator,
  AirVent,
  WashingMachine,
  Microwave,
  Droplet,
  Laptop,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAssessment } from "@/components/solar/AssessmentContext";

const appliances = [
  { key: "lights", label: "Lights", icon: Lightbulb },
  { key: "fans", label: "Fans", icon: Fan },
  { key: "tv", label: "TV", icon: Tv },
  { key: "fridge", label: "Refrigerator", icon: Refrigerator },
  { key: "ac", label: "Air Conditioner", icon: AirVent },
  { key: "washer", label: "Washing Machine", icon: WashingMachine },
  { key: "microwave", label: "Microwave", icon: Microwave },
  { key: "waterpump", label: "Water Pump", icon: Droplet },
  { key: "laptop", label: "Laptop", icon: Laptop },
  { key: "other", label: "Other", icon: MoreHorizontal },
];

const backupDurations = ["4 hours", "8 hours", "12 hours", "24 hours", "48+ hours"];

export default function PowerNeedsPage() {
  const router = useRouter();
  const { state, update } = useAssessment();

  // Guard against landing here directly without picking a customer type.
  useEffect(() => {
    if (!state.customerType) router.replace("/solar-assessment");
  }, [state.customerType, router]);

  function toggleAppliance(key: string) {
    const has = state.appliances.includes(key);
    update({
      appliances: has
        ? state.appliances.filter((a) => a !== key)
        : [...state.appliances, key],
    });
  }

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-brand-dark text-center mb-1">
        Tell us about your power needs
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        What appliances or equipment do you want to power?
      </p>

      <p className="text-xs font-semibold tracking-wide text-gray-500 mb-3">
        COMMON APPLIANCES
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
        {appliances.map((a) => {
          const selected = state.appliances.includes(a.key);
          return (
            <button
              key={a.key}
              onClick={() => toggleAppliance(a.key)}
              className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-xs font-medium transition-colors ${
                selected
                  ? "border-brand-primary bg-brand-primary-light text-brand-primary-dark"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              <a.icon className="w-5 h-5" />
              {a.label}
            </button>
          );
        })}
      </div>

      <label className="block text-sm font-medium text-brand-dark mb-2">
        How long do you need backup power?
      </label>
      <select
        value={state.backupDuration}
        onChange={(e) => update({ backupDuration: e.target.value })}
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-10 focus:outline-none focus:ring-2 focus:ring-brand-primary"
      >
        <option value="">Select backup duration</option>
        {backupDurations.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/solar-assessment")}
          className="border-gray-300 text-brand-dark rounded-lg px-6"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/solar-assessment/preferences")}
          disabled={state.appliances.length === 0}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg px-6 disabled:opacity-50"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
}
